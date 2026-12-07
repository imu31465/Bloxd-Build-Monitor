# Changed — Bundle Modifications Report (Part 152 / 165)

- **Updated at**: `2026-12-08T03:49 JST`
- **Part**: `152 / 165` (**413** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 151](part-151.md) · [Part 153 →](part-153.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (c6caxy.bad429cd → 0b7cto.2022fe5f · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (991 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3305` → after: `L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3264) · [Before (L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3305)

```diff
-         Lb && Qb !== this.rate && (0, Gb.Ef)(Lb, 0, this.key, 0, CQ, CQ, UQ(Qb)) && (this.rate = Qb, this.emitted ||= Qb > 0)
+         px && gx !== this.rate && (0, Nx.ff)(px, 0, this.key, 0, Vg, Vg, mg(gx)) && (this.rate = gx, this.emitted ||= gx > 0)
```

#### 301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3309-L3310` → after: `L3268-L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3268-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3268-L3269) · [Before (L3309-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3309-L3310)

```diff
-           Qb = Math.min(Math.floor(bb), Gb.Jd.MaxBurst);
-         Lb && Qb > 0 && (0, Gb.tf)(Lb, 0, this.key, Gb.Jd.PresetNone, 0, Qb, CQ, CQ, qQ) && (this.emitted = !0)
+           gx = Math.min(Math.floor(xx), Nx.jd.MaxBurst);
+         px && gx > 0 && (0, Nx.Ve)(px, 0, this.key, Nx.jd.PresetNone, 0, gx, Vg, Vg, Mg) && (this.emitted = !0)
```

#### 302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3314` → after: `L3273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3273) · [Before (L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3314)

```diff
-           Vb = Math.min(Math.floor(Qb), Gb.Jd.MaxPoints, Math.floor(Lb.length / 4));
+           Px = Math.min(Math.floor(gx), Nx.jd.MaxPoints, Math.floor(px.length / 4));
```

#### 303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3316-L3317` → after: `L3275-L3276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3275-L3276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3275-L3276) · [Before (L3316-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3316-L3317)

```diff
-         const Hb = new Uint8Array(Lb.buffer, Lb.byteOffset, Vb * Gb.Jd.PointBytes);
-         (0, Gb.uf)(Yb, 0, this.key, Vb, bb, Hb) && (this.emitted = !0)
+         const Ux = new Uint8Array(px.buffer, px.byteOffset, Px * Nx.jd.PointBytes);
+         (0, Nx.Xe)(Zx, 0, this.key, Px, xx, Ux) && (this.emitted = !0)
```

#### 304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3326` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3285) · [Before (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3326)

```diff
-         (0, Gb.Ef)(Qb, 0, this.key, 0, CQ, CQ, Yb)
+         (0, Nx.ff)(gx, 0, this.key, 0, Vg, Vg, Zx)
```

#### 305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3330` → after: `L3289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3289) · [Before (L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3330)

```diff
-         this.stopped = !0, bb && (this.emitted ? (this.rate > 0 && (0, Gb.Ef)(bb, 0, this.key, 0, CQ, CQ, UQ(0)), setTimeout((() => {
+         this.stopped = !0, xx && (this.emitted ? (this.rate > 0 && (0, Nx.ff)(xx, 0, this.key, 0, Vg, Vg, mg(0)), setTimeout((() => {
```

#### 306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3341` → after: `L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3300) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3341)

```diff
-     const QY = YQ.q,
+     const ZZ = Pg.o,
```

#### 307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3352` → after: `L3311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3311) · [Before (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3352)

```diff
-         if (bb !== Gb.kd && !sb(Yb[Hb])) {
+         if (xx !== Nx.Dc && !qx(Zx[Ux])) {
```

#### 308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3367` → after: `L3326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3326) · [Before (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3367)

```diff
-       return bb.length >= Lb ? bb : new Int32Array(Math.max(Lb, 2 * bb.length))
+       return xx.length >= px ? xx : new Int32Array(Math.max(px, 2 * xx.length))
```

#### 309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3379-L3381` → after: `L3338-L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3338-L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3338-L3340) · [Before (L3379-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3379-L3381)

```diff
-         for (let bb = 0; bb + Gb.Ub.BYTES <= rb;) {
-           const Lb = Gb.Ub.len(fb, bb);
-           Yb(Gb.Ub.serverId(fb, bb), rY(fb, bb, Lb)), bb += Gb.Ub.BYTES + (0, wb.Ie)(Lb)
+         for (let xx = 0; xx + Nx.Gb.BYTES <= Fx;) {
+           const px = Nx.Gb.len(fx, xx);
+           Zx(Nx.Gb.serverId(fx, xx), fZ(fx, xx, px)), xx += Nx.Gb.BYTES + (0, ax.Ee)(px)
```

#### 310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3389` → after: `L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3348) · [Before (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3389)

```diff
-       const Sb = Gb.Ub.kind(bb, Lb),
+       const bx = Nx.Gb.kind(xx, px),
```

#### 311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3392-L3396` → after: `L3351-L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3351-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3351-L3355) · [Before (L3392-L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3392-L3396)

```diff
-       const fb = Gb.Ub.variation(bb, Lb),
-         mb = Gb.Ub.pose(bb, Lb),
-         Ab = Gb.Ub.meta(bb, Lb),
-         Fb = Gb.Ub.mesh(bb, Lb),
-         wb = 0 !== (Gb.Ub.flags(bb, Lb) & Gb.Tb.HasOpts),
+       const fx = Nx.Gb.variation(xx, px),
+         zx = Nx.Gb.pose(xx, px),
+         kx = Nx.Gb.meta(xx, px),
+         sx = Nx.Gb.mesh(xx, px),
+         ax = 0 !== (Nx.Gb.flags(xx, px) & Nx.Fb.HasOpts),
```

#### 312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3400-L3404` → after: `L3359-L3363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3359-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3359-L3363) · [Before (L3400-L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3400-L3404)

```diff
-         variation: fb === Gb.qd ? void 0 : null !== (Yb = null !== (Vb = null === Xb || void 0 === Xb ? void 0 : Xb[fb]) && void 0 !== Vb ? Vb : null === Xb || void 0 === Xb ? void 0 : Xb[0]) && void 0 !== Yb ? Yb : "default",
-         pose: mb === Gb.qc ? void 0 : null !== (Hb = Gb.Ib[mb]) && void 0 !== Hb ? Hb : Gb.Ib[0],
-         metaInfo: Ab === Gb.qc ? void 0 : Gb.bd[Ab],
-         meshKind: Fb === Gb.qc ? void 0 : Gb._c[Fb],
-         meshOpts: wb ? YY.decode(new Uint8Array(bb.buffer, bb.byteOffset + Lb + Gb.Ub.BYTES, Qb)) : void 0
+         variation: fx === Nx.Ic ? void 0 : null !== (Zx = null !== (Px = null === wx || void 0 === wx ? void 0 : wx[fx]) && void 0 !== Px ? Px : null === wx || void 0 === wx ? void 0 : wx[0]) && void 0 !== Zx ? Zx : "default",
+         pose: zx === Nx.Zb ? void 0 : null !== (Ux = Nx.vb[zx]) && void 0 !== Ux ? Ux : Nx.vb[0],
+         metaInfo: kx === Nx.Zb ? void 0 : Nx.wc[kx],
+         meshKind: sx === Nx.Zb ? void 0 : Nx.tc[sx],
+         meshOpts: ax ? PZ.decode(new Uint8Array(xx.buffer, xx.byteOffset + px + Nx.Gb.BYTES, gx)) : void 0
```

#### 313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3411` → after: `L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3370) · [Before (L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3411)

```diff
-         this.deps = bb, this.wanted = 0, this.zA = !1, this.refused = !1
+         this.deps = xx, this.wanted = 0, this.vk = !1, this.refused = !1
```

#### 314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3414` → after: `L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3373) · [Before (L3414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3414)

```diff
-         return this.zA
+         return this.vk
```

#### 315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3417` → after: `L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3376) · [Before (L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3417)

```diff
-         this.wanted = Lb ? this.wanted | bb : this.wanted & ~bb;
+         this.wanted = px ? this.wanted | xx : this.wanted & ~xx;
```

#### 316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3419` → after: `L3378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3378) · [Before (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3419)

```diff
-         if (Qb === this.zA) return;
+         if (gx === this.vk) return;
```

#### 317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3421` → after: `L3380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3380) · [Before (L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3421)

```diff
-         null !== Yb ? (0, Gb.yg)(Yb, 0, Qb ? 1 : 0) ? (this.zA = Qb, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.zA = !1
+         null !== Zx ? (0, Nx.cg)(Zx, 0, gx ? 1 : 0) ? (this.vk = gx, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.vk = !1
```

#### 318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3430` → after: `L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3389) · [Before (L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3430)

```diff
-         return this.complete || this.fill(), null !== (Lb = this.entries.get("string" === typeof bb ? bb : String(bb))) && void 0 !== Lb ? Lb : null
+         return this.complete || this.fill(), null !== (px = this.entries.get("string" === typeof xx ? xx : String(xx))) && void 0 !== px ? px : null
```

#### 319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3489` → after: `L3448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3448) · [Before (L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3489)

```diff
-     var wY = Qb(6817);
+     var wZ = gx(6830);
```

#### 320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3492-L3493` → after: `L3451-L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3451-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3451-L3452) · [Before (L3492-L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3492-L3493)

```diff
-       if ("message" !== bb.type || bb.Nm !== wY.$b.NewClientOptions || bb.payloadKind !== wb.lc.Msgpack) return null;
-       const Lb = (0, Cb.b)(bb.payload);
+       if ("message" !== xx.type || xx.vz !== wZ.dc.NewClientOptions || xx.payloadKind !== ax.yc.Msgpack) return null;
+       const px = (0, Ox.c)(xx.payload);
```

#### 321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3497-L3498` → after: `L3456-L3457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3456-L3457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3456-L3457) · [Before (L3497-L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3497-L3498)

```diff
-     var GY = Qb(773),
-       TY = Qb(40217);
+     var lZ = gx(792),
+       IZ = gx(40234);
```

#### 322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3503-L3505` → after: `L3462-L3464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3462-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3462-L3464) · [Before (L3503-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3503-L3505)

```diff
-         case Gb.he.ToggleMenu: {
-           const bb = Gb.F[Lb];
-           Sb.i.YF("toggleMenu", void 0 === bb ? "inventory" : `inventory|${bb}`);
+         case Nx.Kd.ToggleMenu: {
+           const xx = Nx.H[px];
+           bx.m.Ak("toggleMenu", void 0 === xx ? "inventory" : `inventory|${xx}`);
```

#### 323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3508-L3509` → after: `L3467-L3468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3467-L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3467-L3468) · [Before (L3508-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3508-L3509)

```diff
-         case Gb.he.EditBoard:
-           Sb.i.YF("EditBoard", {
+         case Nx.Kd.EditBoard:
+           bx.m.Ak("EditBoard", {
```

#### 324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3513-L3515` → after: `L3472-L3474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3472-L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3472-L3474) · [Before (L3513-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3513-L3515)

```diff
-         case Gb.he.EditCodeBlock:
-         case Gb.he.ViewCodeBlock:
-           Sb.i.YF("EditCodeBlock", {
+         case Nx.Kd.EditCodeBlock:
+         case Nx.Kd.ViewCodeBlock:
+           bx.m.Ak("EditCodeBlock", {
```

#### 325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3517` → after: `L3476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3476) · [Before (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3517)

```diff
-             canChangePos: bb === Gb.he.EditCodeBlock,
+             canChangePos: xx === Nx.Kd.EditCodeBlock,
```

#### 326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3521-L3522` → after: `L3480-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3480-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3480-L3481) · [Before (L3521-L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3521-L3522)

```diff
-         case Gb.he.EditCustomLobbyBlock:
-           Sb.i.YF("EditCustomLobbyBlock", {
+         case Nx.Kd.EditCustomLobbyBlock:
+           bx.m.Ak("EditCustomLobbyBlock", {
```

#### 327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3526-L3527` → after: `L3485-L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3485-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3485-L3486) · [Before (L3526-L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3526-L3527)

```diff
-         case Gb.he.OpenIronChest:
-           Sb.i.YF("OpenIronChest", {
+         case Nx.Kd.OpenIronChest:
+           bx.m.Ak("OpenIronChest", {
```

#### 328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3531-L3532` → after: `L3490-L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3490-L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3490-L3491) · [Before (L3531-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3531-L3532)

```diff
-         case Gb.he.EditNameTag:
-           Sb.i.YF("EditNameTag", null !== (fb = null === (mb = Vb.zA()) || void 0 === mb || null === (Ab = mb.attributes.customAttributes) || void 0 === Ab ? void 0 : Ab.text) && void 0 !== fb ? fb : "");
+         case Nx.Kd.EditNameTag:
+           bx.m.Ak("EditNameTag", null !== (fx = null === (zx = Px.vk()) || void 0 === zx || null === (kx = zx.attributes.customAttributes) || void 0 === kx ? void 0 : kx.text) && void 0 !== fx ? fx : "");
```

#### 329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3534-L3539` → after: `L3493-L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3493-L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3493-L3498) · [Before (L3534-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3534-L3539)

```diff
-         case Gb.he.EditBook: {
-           var Fb, wb, Tb;
-           const bb = null === (Fb = Vb.zA()) || void 0 === Fb ? void 0 : Fb.attributes;
-           Sb.i.YF("EditBook", {
-             pages: (0, GY.U)(null === bb || void 0 === bb || null === (wb = bb.customAttributes) || void 0 === wb ? void 0 : wb.pages),
-             title: null !== (Tb = null === bb || void 0 === bb ? void 0 : bb.customDisplayName) && void 0 !== Tb ? Tb : "Title",
+         case Nx.Kd.EditBook: {
+           var sx, ax, lx;
+           const xx = null === (sx = Px.vk()) || void 0 === sx ? void 0 : sx.attributes;
+           bx.m.Ak("EditBook", {
+             pages: (0, lZ.N)(null === xx || void 0 === xx || null === (ax = xx.customAttributes) || void 0 === ax ? void 0 : ax.pages),
+             title: null !== (lx = null === xx || void 0 === xx ? void 0 : xx.customDisplayName) && void 0 !== lx ? lx : "Title",
```

#### 330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3544` → after: `L3503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3503) · [Before (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3544)

```diff
-         case Gb.he.CantChangeBlock:
+         case Nx.Kd.CantChangeBlock:
```

#### 331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3548-L3549` → after: `L3507-L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3507-L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3507-L3508) · [Before (L3548-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3548-L3549)

```diff
-               Vb = bb ? Qb : Yb;
-             (Lb.getClientOption("canChange") || Vb || "You cannot modify this block" !== Qb) && Sb.i.YF("showBottomMessage", {
+               Px = xx ? gx : Zx;
+             (px.getClientOption("canChange") || Px || "You cannot modify this block" !== gx) && bx.m.Ak("showBottomMessage", {
```

#### 332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3555-L3556` → after: `L3514-L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3514-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3514-L3515) · [Before (L3555-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3555-L3556)

```diff
-         case Gb.he.MiddleBarStart:
-           Sb.i.YF("middleScreenBarInitiate", {
+         case Nx.Kd.MiddleBarStart:
+           bx.m.Ak("middleScreenBarInitiate", {
```

#### 333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3558` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3517) · [Before (L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3558)

```diff
-             zV: 1 === Qb[0],
+             yP: 1 === gx[0],
```

#### 334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3562-L3563` → after: `L3521-L3522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3521-L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3521-L3522) · [Before (L3562-L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3562-L3563)

```diff
-         case Gb.he.MiddleBarStop:
-           Sb.i.YF("middleScreenBarRemove");
+         case Nx.Kd.MiddleBarStop:
+           bx.m.Ak("middleScreenBarRemove");
```

#### 335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3565-L3567` → after: `L3524-L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3524-L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3524-L3526) · [Before (L3565-L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3565-L3567)

```diff
-         case Gb.he.Hitmarker:
-           Sb.i.YF("localGunHitmarker", {
-             wL: 1 === Lb
+         case Nx.Kd.Hitmarker:
+           bx.m.Ak("localGunHitmarker", {
+             dp: 1 === px
```

#### 336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3570-L3571` → after: `L3529-L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3529-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3529-L3530) · [Before (L3570-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3570-L3571)

```diff
-         case Gb.he.ShotsLeft:
-           Sb.i.YF("localPlayerNewShotsLeft", Yb);
+         case Nx.Kd.ShotsLeft:
+           bx.m.Ak("localPlayerNewShotsLeft", Zx);
```

#### 337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3573-L3574` → after: `L3532-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3532-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3532-L3533) · [Before (L3573-L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3573-L3574)

```diff
-         case Gb.he.AimingOverlay:
-           Sb.i.YF("aimingOverlay", 3 === (3 & Lb) ? "sniper" : "none");
+         case Nx.Kd.AimingOverlay:
+           bx.m.Ak("aimingOverlay", 3 === (3 & px) ? "sniper" : "none");
```

#### 338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3576-L3577` → after: `L3535-L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3535-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3535-L3536) · [Before (L3576-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3576-L3577)

```diff
-         case Gb.he.BottomMessage:
-           Sb.i.YF("showBottomMessage", JSON.parse(rb()));
+         case Nx.Kd.BottomMessage:
+           bx.m.Ak("showBottomMessage", JSON.parse(Fx()));
```

#### 339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3579-L3580` → after: `L3538-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3538-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3538-L3539) · [Before (L3579-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3579-L3580)

```diff
-         case Gb.he.Crosshair:
-           Vb.inaccuracy = (0, qb.f)(Yb), (0, TY.d)().crosshairAccuracy(Vb.inaccuracy);
+         case Nx.Kd.Crosshair:
+           Px.inaccuracy = (0, Vx.h)(Zx), (0, IZ.d)().crosshairAccuracy(Px.inaccuracy);
```

#### 340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3582` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3541) · [Before (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3582)

```diff
-         case Gb.he.ChargeStage:
+         case Nx.Kd.ChargeStage:
```

#### 341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3584-L3585` → after: `L3543-L3544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3543-L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3543-L3544) · [Before (L3584-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3584-L3585)

```diff
-         case Gb.he.EmoteWheelClose:
-           Sb.i.YF("requestEmoteWheelClose");
+         case Nx.Kd.EmoteWheelClose:
+           bx.m.Ak("requestEmoteWheelClose");
```

#### 342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3587-L3588` → after: `L3546-L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3546-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3546-L3547) · [Before (L3587-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3587-L3588)

```diff
-         case Gb.he.BlockMined:
-           Sb.i.YF("localBlockMined");
+         case Nx.Kd.BlockMined:
+           bx.m.Ak("localBlockMined");
```

#### 343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3591` → after: `L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3550) · [Before (L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3591)

```diff
-           throw new Xb.b(`UiEvent of no kind: what ${bb}`)
+           throw new wx.b(`UiEvent of no kind: what ${xx}`)
```

#### 344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3594-L3599` → after: `L3553-L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3553-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3553-L3558) · [Before (L3594-L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3594-L3599)

```diff
-     var iY = Qb(41595),
-       aY = Qb(36812),
-       lY = Qb(2464),
-       NY = Qb(40306),
-       sY = Qb(36829),
-       xY = Qb(6805);
+     var vZ = gx(41626),
+       dZ = gx(36930),
+       YZ = gx(2448),
+       qZ = gx(40323),
+       hZ = gx(36951),
+       nZ = gx(6814);
```

#### 345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3623` → after: `L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3582) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3623)

```diff
-       const Hb = () => (Qb = (0, lY.r)(Qb, Lb()), Qb);
+       const Ux = () => (gx = (0, YZ.l)(gx, px()), gx);
```

#### 346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3631` → after: `L3590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3590) · [Before (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3631)

```diff
-           return null !== Yb && Sb.push((0, lY.t)((bb => {
+           return null !== Zx && bx.push((0, YZ.m)((xx => {
```

#### 347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3676` → after: `L3635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3635) · [Before (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3676)

```diff
-             displayName: null !== (Yb = Ab.attributes.customDisplayName) && void 0 !== Yb ? Yb : Lb.getDisplayName(Fb),
+             displayName: null !== (Zx = kx.attributes.customDisplayName) && void 0 !== Zx ? Zx : px.getDisplayName(sx),
```

#### 348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3678` → after: `L3637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3637) · [Before (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3678)

```diff
-             clipSize: null !== (Vb = null !== (Hb = null === (Sb = Ab.attributes.customAttributes) || void 0 === Sb || null === (rb = Sb.gunStats) || void 0 === rb ? void 0 : rb.clipSize) && void 0 !== Hb ? Hb : null === (fb = Lb.getGunStats(Fb)) || void 0 === fb ? void 0 : fb.cl … [truncated]
+             clipSize: null !== (Px = null !== (Ux = null === (bx = kx.attributes.customAttributes) || void 0 === bx || null === (Fx = bx.gunStats) || void 0 === Fx ? void 0 : Fx.clipSize) && void 0 !== Ux ? Ux : null === (fx = px.getGunStats(sx)) || void 0 === fx ? void 0 : fx.cl … [truncated]
```

#### 349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3707` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3666) · [Before (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3707)

```diff
-               const fb = bb.craftingView(Qb.station, rb, null !== (Hb = null === (Sb = Qb.recipe) || void 0 === Sb ? void 0 : Sb.rr) && void 0 !== Hb ? Hb : 0);
+               const fx = xx.craftingView(gx.station, Fx, null !== (Ux = null === (bx = gx.recipe) || void 0 === bx ? void 0 : bx.zF) && void 0 !== Ux ? Ux : 0);
```

#### 350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3713` → after: `L3672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3672) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3713)

```diff
-                 let Yb = Gb.lb.BYTES;
+                 let Zx = Nx.gb.BYTES;
```

#### 351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3715` → after: `L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3674) · [Before (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3715)

```diff
-                 for (let Ab = Gb.lb.recipes(bb, 0); Ab > 0; Ab--) {
+                 for (let kx = Nx.gb.recipes(xx, 0); kx > 0; kx--) {
```

#### 352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3719` → after: `L3678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3678) · [Before (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3719)

```diff
-                       rr: Gb.bb.recipe(bb, Yb),
+                       zF: Nx.bb.recipe(xx, Zx),
```

#### 353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3722-L3723` → after: `L3681-L3682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3681-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3681-L3682) · [Before (L3722-L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3722-L3723)

```diff
-                       haveIngredients: 0 !== (Qb & Gb.ab.HaveIngredients),
-                       listed: 0 !== (Qb & Gb.ab.Listed)
+                       haveIngredients: 0 !== (gx & Nx.Z.HaveIngredients),
+                       listed: 0 !== (gx & Nx.Z.Listed)
```

#### 354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3727` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3686) · [Before (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3727)

```diff
-                     const Qb = Gb.eb.items(bb, Yb);
+                     const gx = Nx.cb.items(xx, Zx);
```

#### 355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3729-L3731` → after: `L3688-L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3688-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3688-L3690) · [Before (L3729-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3729-L3731)

```diff
-                       items: EY(bb, Yb + Gb.eb.BYTES, Qb, Lb),
-                       amt: Gb.eb.amount(bb, Yb)
-                     }), Yb += Gb.eb.BYTES + 2 * Qb
+                       items: QZ(xx, Zx + Nx.cb.BYTES, gx, px),
+                       amt: Nx.cb.amount(xx, Zx)
+                     }), Zx += Nx.cb.BYTES + 2 * gx
```

#### 356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3735-L3736` → after: `L3694-L3695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3694-L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3694-L3695) · [Before (L3735-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3735-L3736)

```diff
-                 const Hb = Gb.lb.flags(bb, 0);
-                 if (null === Qb.recipe || 0 === (Hb & Gb.hb.Detail)) return {
+                 const Ux = Nx.gb.flags(xx, 0);
+                 if (null === gx.recipe || 0 === (Ux & Nx.eb.Detail)) return {
```

#### 357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3743-L3748` → after: `L3702-L3707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3702-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3702-L3707) · [Before (L3743-L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3743-L3748)

```diff
-                 for (let Ab = Gb.lb.ingredients(bb, 0); Ab > 0; Ab--) {
-                   const Qb = Gb.Z.item(bb, Yb),
-                     Vb = Gb.Z.from(bb, Yb),
-                     Hb = Gb.Z.amount(bb, Yb);
-                   Yb += Gb.Z.BYTES;
-                   const fb = Vb === Gb.E ? null : EY(bb, Yb, Vb, Lb);
+                 for (let kx = Nx.gb.ingredients(xx, 0); kx > 0; kx--) {
+                   const gx = Nx.W.item(xx, Zx),
+                     Px = Nx.W.from(xx, Zx),
+                     Ux = Nx.W.amount(xx, Zx);
+                   Zx += Nx.W.BYTES;
+                   const fx = Px === Nx.G ? null : QZ(xx, Zx, Px, px);
```

#### 358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3755` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3714) · [Before (L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3755)

```diff
-                   rr: mb
+                   zF: zx
```

#### 359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3762-L3764` → after: `L3721-L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3721-L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3721-L3723) · [Before (L3762-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3762-L3764)

```diff
-                     rr: mb,
-                     craftAllTimes: Gb.lb.craftAllTimes(bb, 0),
-                     roomForOne: 0 !== (Hb & Gb.hb.RoomForOne),
+                     zF: zx,
+                     craftAllTimes: Nx.gb.craftAllTimes(xx, 0),
+                     roomForOne: 0 !== (Ux & Nx.eb.RoomForOne),
```

#### 360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3787` → after: `L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3746) · [Before (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3787)

```diff
-             for (let Lb = 0; Lb < Gb.zd; Lb++) Yb.push(KY(bb.slot(Lb)));
+             for (let px = 0; px < Nx.$c; px++) Zx.push(BZ(xx.slot(px)));
```

#### 361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3797-L3798` → after: `L3756-L3757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3756-L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3756-L3757) · [Before (L3797-L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3797-L3798)

```diff
-             if (Qb > Gb.zd) {
-               for (let Lb = Gb.zd; Lb < Qb; Lb++) rb.push(KY(bb.slot(Lb)));
+             if (gx > Nx.$c) {
+               for (let px = Nx.$c; px < gx; px++) Fx.push(BZ(xx.slot(px)));
```

#### 362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3801-L3802` → after: `L3760-L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3760-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3760-L3761) · [Before (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3801-L3802)

```diff
-                 pos: [...bb.QL],
-                 numSlots: Qb - Gb.zd,
+                 pos: [...xx.kp],
+                 numSlots: gx - Nx.$c,
```

#### 363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3814` → after: `L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3773) · [Before (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3814)

```diff
-           }), (0, lY.l)("creative")),
+           }), (0, YZ.j)("creative")),
```

#### 364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3824` → after: `L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3783) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3824)

```diff
-           }), (0, lY.i)("DisplayName", "GunStats")),
+           }), (0, YZ.g)("DisplayName", "GunStats")),
```

#### 365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3829` → after: `L3788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3788) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3829)

```diff
-             const Yb = null === (Lb = bb.zA()) || void 0 === Lb ? void 0 : Lb.typeObj,
+             const Zx = null === (px = xx.vk()) || void 0 === px ? void 0 : px.typeObj,
```

#### 366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3838` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3797) · [Before (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3838)

```diff
-             return (0, xY.w)((() => {
+             return (0, nZ.A)((() => {
```

#### 367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3845-L3852` → after: `L3804-L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3804-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3804-L3811) · [Before (L3845-L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3845-L3852)

```diff
-           hotbarSlotRequested: (0, lY.c)("setSelectedInventorySlotI"),
-           hotbarScrolled: (0, lY.c)("ScrollInventorySlot"),
-           numberKeyPressed: (0, lY.c)("numkeyPressed"),
-           inventoryDropRequested: (0, lY.c)("DropInvenItem"),
-           chestToggled: (0, lY.c)("chestToggleFromServer"),
-           chestRefreshed: (0, lY.c)("chestRefreshedFromServer", IY),
-           inventorySynced: (0, lY.c)("syncedInvenFromServer", IY),
-           enchantingTableOpened: (0, lY.c)("enchantingTable", (bb => {
+           hotbarSlotRequested: (0, YZ.b)("setSelectedInventorySlotI"),
+           hotbarScrolled: (0, YZ.b)("ScrollInventorySlot"),
+           numberKeyPressed: (0, YZ.b)("numkeyPressed"),
+           inventoryDropRequested: (0, YZ.b)("DropInvenItem"),
+           chestToggled: (0, YZ.b)("chestToggleFromServer"),
+           chestRefreshed: (0, YZ.b)("chestRefreshedFromServer", JZ),
+           inventorySynced: (0, YZ.b)("syncedInvenFromServer", JZ),
+           enchantingTableOpened: (0, YZ.b)("enchantingTable", (xx => {
```

#### 368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3855` → after: `L3814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3814) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3855)

```diff
-               wA: Yb
+               Fk: Zx
```

#### 369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3900` → after: `L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3859) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3900)

```diff
-             bb.closeChest(), bb.flush(Yb), Sb.i.YF("chestClosedByPlayer")
+             xx.closeChest(), xx.flush(Zx), bx.m.Ak("chestClosedByPlayer")
```

#### 370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3908` → after: `L3867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3867) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3908)

```diff
-               rr: Yb,
+               zF: Zx,
```

#### 371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3938` → after: `L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3897) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3938)

```diff
-               if (!Vb || !Lb.getClientOption("canCraft") || !(0, aY.o)(Yb) || (0, aY.k)(Vb.attributes)) return jY;
+               if (!Px || !px.getClientOption("canCraft") || !(0, dZ.r)(Zx) || (0, dZ.p)(Px.attributes)) return DZ;
```

#### 372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3950` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3909) · [Before (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3950)

```diff
-                 } = (0, aY.e)(Yb, rb);
+                 } = (0, dZ.g)(Zx, Fx);
```

#### 373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3985` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3944) · [Before (L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3985)

```diff
-           eQb: 0,
+           hpx: 0,
```

#### 374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3988` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3947) · [Before (L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3988)

```diff
-           fk: [0, 0, 0]
+           qI: [0, 0, 0]
```

#### 375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3995` → after: `L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3954) · [Before (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3995)

```diff
-       PVb() {
+       nZx() {
```

#### 376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4004` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3963) · [Before (L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4004)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (Gb.s.playerFlags(bb, 0) & Gb.Kd.Breaking) && Gb.s.breakingProgress(bb, 0) >= 0, this.isBreaking)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (Nx.s.playerFlags(xx, 0) & Nx.kd.Breaking) && Nx.s.breakingProgress(xx, 0) >= 0, this.isBreaking)
```

#### 377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4010` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3969) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4010)

```diff
-         if (this.hasTarget = Lb !== Gb.md, this.hasTarget) {
+         if (this.hasTarget = px !== Nx.Gc, this.hasTarget) {
```

#### 378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4012-L4013` → after: `L3971-L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3971-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3971-L3972) · [Before (L4012-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4012-L4013)

```diff
-           Qb.eQb = Lb;
-           for (let Lb = 0; Lb < 3; Lb++) Qb.position[Lb] = Gb.s.targetBlock(bb, 0, Lb), Qb.normal[Lb] = Gb.s.targetNormal(bb, 0, Lb), Qb.fk[Lb] = Gb.s.targetAdjacent(bb, 0, Lb)
+           gx.hpx = px;
+           for (let px = 0; px < 3; px++) gx.position[px] = Nx.s.targetBlock(xx, 0, px), gx.normal[px] = Nx.s.targetNormal(xx, 0, px), gx.qI[px] = Nx.s.targetAdjacent(xx, 0, px)
```

#### 379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4021-L4024` → after: `L3980-L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3980-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3980-L3983) · [Before (L4021-L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4021-L4024)

```diff
-     var BY = Qb(44805),
-       hY = Qb(44797),
-       tY = Qb(39730),
-       CY = Qb(39829);
+     var WZ = gx(44706),
+       tZ = gx(44691),
+       OZ = gx(39762),
+       VZ = gx(39846);
```

#### 380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4029` → after: `L3988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3988) · [Before (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4029)

```diff
-         this.game = new CY.e, this.client = new CY.e, this.zA = 0, this.movesFly = null
+         this.game = new VZ.i, this.client = new VZ.i, this.vk = 0, this.movesFly = null
```

#### 381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4043` → after: `L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4002) · [Before (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4043)

```diff
-         this.game = new CY.e, this.movesFly = null
+         this.game = new VZ.i, this.movesFly = null
```

#### 382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4049` → after: `L4008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4008) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4049)

```diff
-         return (this.game._getTotalBooleanVal() ? qY : 0) | (this.client._getTotalBooleanVal() ? uY : 0)
+         return (this.game._getTotalBooleanVal() ? MZ : 0) | (this.client._getTotalBooleanVal() ? GZ : 0)
```

#### 383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4056-L4058` → after: `L4015-L4017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4015-L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4015-L4017) · [Before (L4056-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4056-L4058)

```diff
-         if (Lb === this.zA && null === Qb) return !0;
-         let Yb = Gb.Xb.Keep;
-         return null !== Qb && (Yb = Qb ? Gb.Xb.On : Gb.Xb.Off), !(!bb || !(0, Gb.Ke)(bb, 0, Yb, Lb, Qb ? 1 : 0)) && (this.zA = Lb, this.movesFly = null, !0)
+         if (px === this.vk && null === gx) return !0;
+         let Zx = Nx.Ib.Keep;
+         return null !== gx && (Zx = gx ? Nx.Ib.On : Nx.Ib.Off), !(!xx || !(0, Nx.le)(xx, 0, Zx, px, gx ? 1 : 0)) && (this.vk = px, this.movesFly = null, !0)
```

#### 384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4061` → after: `L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4020) · [Before (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4061)

```diff
-     var yY = Qb(44916);
+     var uZ = gx(44853);
```

#### 385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4066` → after: `L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4025) · [Before (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4066)

```diff
-           x: rb.d,
+           x: Fx.b,
```

#### 386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4131-L4132` → after: `L4090-L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4090-L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4090-L4091) · [Before (L4131-L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4131-L4132)

```diff
-           mb = Sb > 0 ? Qb / Sb : 0,
-           Ab = Sb > 0 ? -Yb / Sb : 0,
+           zx = bx > 0 ? gx / bx : 0,
+           kx = bx > 0 ? -Zx / bx : 0,
```

#### 387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4159` → after: `L4118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4118) · [Before (L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4159)

```diff
-         Lb && (0, yY.b)();
+         px && (0, uZ.e)();
```

#### 388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4168` → after: `L4127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4127) · [Before (L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4168)

```diff
-         return (0, rb.e)(bb, Lb, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, Fx.d)(xx, px, this.screenBandPct.x, this.screenBandPct.y)
```

#### 389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4171` → after: `L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4130) · [Before (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4171)

```diff
-     var DY = Qb(6830);
+     var rZ = gx(6839);
```

#### 390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4173` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4132) · [Before (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4173)

```diff
-       ZY = new Uint8Array(Gb.K * Gb.H);
+       EZ = new Uint8Array(Nx.J * Nx.I);
```

#### 391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4176` → after: `L4135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4135) · [Before (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4176)

```diff
-         this.buttons = [], this.zA = !0
+         this.buttons = [], this.vk = !0
```

#### 392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4179` → after: `L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4138) · [Before (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4179)

```diff
-         this.buttons = bb, this.zA = !1
+         this.buttons = xx, this.vk = !1
```

#### 393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4182` → after: `L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4141) · [Before (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4182)

```diff
-         this.zA = 0 === this.buttons.length
+         this.vk = 0 === this.buttons.length
```

#### 394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4185-L4187` → after: `L4144-L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4144-L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4144-L4146) · [Before (L4185-L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4185-L4187)

```diff
-         if (this.zA) return;
-         const Lb = new Uint8Array(Gb.K),
-           Qb = new Uint8Array(Gb.K);
+         if (this.vk) return;
+         const px = new Uint8Array(Nx.J),
+           gx = new Uint8Array(Nx.J);
```

#### 395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4195` → after: `L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4154) · [Before (L4195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4195)

```diff
-           if (Yb === Gb.K) break;
+           if (Zx === Nx.J) break;
```

#### 396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4199` → after: `L4158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4158) · [Before (L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4199)

```diff
-           } = UY.encodeInto(Hb, ZY.subarray(Vb, Vb + Gb.H));
+           } = mZ.encodeInto(Ux, EZ.subarray(Px, Px + Nx.I));
```

#### 397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4202` → after: `L4161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4161) · [Before (L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4202)

```diff
-           Lb[Yb] = "number" === typeof fb ? fb : 0, Qb[Yb] = rb, Yb++, Vb += rb
+           px[Zx] = "number" === typeof fx ? fx : 0, gx[Zx] = Fx, Zx++, Px += Fx
```

#### 398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4204` → after: `L4163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4163) · [Before (L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4204)

```diff
-         this.zA = (0, Gb.re)(bb, 0, Yb, Lb, Qb, ZY.subarray(0, Vb))
+         this.vk = (0, Nx.Sd)(xx, 0, Zx, px, gx, EZ.subarray(0, Px))
```

#### 399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4210-L4211` → after: `L4169-L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4169-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4169-L4170) · [Before (L4210-L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4210-L4211)

```diff
-       return Yb.length <= Gb.H && function(bb, Lb, Qb, Yb) {
-         return (0, AQ.b)(), (0, Gb.Hf)(bb, Lb, Qb, Yb)
+       return Zx.length <= Nx.I && function(xx, px, gx, Zx) {
+         return (0, sg.d)(), (0, Nx.gf)(xx, px, gx, Zx)
```

#### 400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4214` → after: `L4173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4173) · [Before (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4214)

```diff
-     var RY = Qb(42913);
+     var AZ = gx(42966);
```

#### 401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4220-L4222` → after: `L4179-L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4179-L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4179-L4181) · [Before (L4220-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4220-L4222)

```diff
-         off: Gb.Nd.Off,
-         key: Gb.Nd.Key,
-         touch: Gb.Nd.Touch
+         off: Nx.od.Off,
+         key: Nx.od.Key,
+         touch: Nx.od.Touch
```

#### 402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4227-L4228` → after: `L4186-L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4186-L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4186-L4187) · [Before (L4227-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4227-L4228)

```diff
-         this.options = bb, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
-           if ((0, Xb.e)(bb)) throw bb;
+         this.options = xx, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+           if ((0, wx.f)(xx)) throw xx;
```

#### 403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4230` → after: `L4189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4189) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4230)

```diff
-         }, this.api = bb.api, this.tables = bb.tables, this.onError = null !== (Lb = bb.onError) && void 0 !== Lb ? Lb : bb => {
+         }, this.api = xx.api, this.tables = xx.tables, this.onError = null !== (px = xx.onError) && void 0 !== px ? px : xx => {
```

#### 404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4283` → after: `L4242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4242) · [Before (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4283)

```diff
-             this.FF(Lb), null === (Qb = bb.reportCameraFault) || void 0 === Qb || Qb.call(bb, Lb)
+             this.Fs(px), null === (gx = xx.reportCameraFault) || void 0 === gx || gx.call(xx, px)
```

#### 405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4291` → after: `L4250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4250) · [Before (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4291)

```diff
-         return this.itemSources ??= oY(this.items, this.tables, (() => this.localPlayerAlive()), this.FF), this.itemSources
+         return this.itemSources ??= yZ(this.items, this.tables, (() => this.localPlayerAlive()), this.Fs), this.itemSources
```

#### 406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4307` → after: `L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4266) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4307)

```diff
-         return null !== Lb && (Qb = Lb, Yb = 0, Vb = bb[0], Hb = bb[1], Sb = bb[2], (0, AQ.b)(), (0, Gb.Be)(Qb, Yb, Vb, Hb, Sb));
+         return null !== px && (gx = px, Zx = 0, Px = xx[0], Ux = xx[1], bx = xx[2], (0, sg.d)(), (0, Nx.ae)(gx, Zx, Px, Ux, bx));
```

#### 407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4315` → after: `L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4274) · [Before (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4315)

```diff
-         return null === Lb ? (this.pendingZoom = bb, !1) : (this.pendingZoom = null, (0, Gb.qg)(Lb, 0, bb, 1))
+         return null === px ? (this.pendingZoom = xx, !1) : (this.pendingZoom = null, (0, Nx.Wf)(px, 0, xx, 1))
```

#### 408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4319` → after: `L4278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4278) · [Before (L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4319)

```diff
-         return null !== Lb && (0, Gb.og)(Lb, 0, bb ? 1 : 0)
+         return null !== px && (0, Nx.Of)(px, 0, xx ? 1 : 0)
```

#### 409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4323` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4282) · [Before (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4323)

```diff
-         return null !== bb && (Lb = bb, Qb = 0, (0, AQ.b)(), (0, Gb.Wf)(Lb, Qb));
+         return null !== xx && (px = xx, gx = 0, (0, sg.d)(), (0, Nx.sf)(px, gx));
```

#### 410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4335` → after: `L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4294) · [Before (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4335)

```diff
-         return null !== Sb && (0, Gb.qf)(Sb, 0, bb, Lb, Qb, Yb, Vb, Hb)
+         return null !== bx && (0, Nx.Se)(bx, 0, xx, px, gx, Zx, Px, Ux)
```

#### 411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4339` → after: `L4298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4298) · [Before (L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4339)

```diff
-         return null !== Lb && (0, Gb.wg)(Lb, 0, null !== bb && void 0 !== bb ? bb : 1 / 0)
+         return null !== px && (0, Nx.bg)(px, 0, null !== xx && void 0 !== xx ? xx : 1 / 0)
```

#### 412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4344` → after: `L4303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4303) · [Before (L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4344)

```diff
-         return null !== Yb && FQ(Yb, Qb ? wb.ud : 0, bb, (0, Cb.e)(Lb))
+         return null !== Zx && ag(Zx, gx ? ax.ud : 0, xx, (0, Ox.f)(px))
```

#### 413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4376` → after: `L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4335) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4376)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? Gb.Cc.None : Gb.s.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? Nx.ec.None : Nx.s.interactLabel(this.api.apiView, 0)
```

#### 414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4389` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4348) · [Before (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4389)

```diff
-         "connection" === bb.type ? bb.phase === wb.A.Activated && bb.conn !== this.activeConn && bb.conn > this.closedThrough ? (this.endSession(), this.activeConn = bb.conn, this.endGameGrants(), this.dropGameCamera()) : bb.phase !== wb.A.Left && bb.phase !== wb.A.Closed || bb.c … [truncated]
+         "connection" === xx.type ? xx.phase === ax.J.Activated && xx.conn !== this.activeConn && xx.conn > this.closedThrough ? (this.endSession(), this.activeConn = xx.conn, this.endGameGrants(), this.dropGameCamera()) : xx.phase !== ax.J.Left && xx.phase !== ax.J.Closed || xx.c … [truncated]
```

#### 415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4410-L4411` → after: `L4369-L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4369-L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4369-L4370) · [Before (L4410-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4410-L4411)

```diff
-             if ("message" !== bb.type || bb.Nm !== wY.$b.GameCodeMessage || bb.payloadKind !== wb.lc.Msgpack) return null;
-             const Lb = (0, Cb.b)(bb.payload);
+             if ("message" !== xx.type || xx.vz !== wZ.dc.GameCodeMessage || xx.payloadKind !== ax.yc.Msgpack) return null;
+             const px = (0, Ox.c)(xx.payload);
```

#### 416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4423-L4424` → after: `L4382-L4383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4382-L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4382-L4383) · [Before (L4423-L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4423-L4424)

```diff
-           if ((0, Mb.f)(bb)) return void this.guard((() => {
-             (0, Mb.e)(bb, Qb)
+           if ((0, ex.g)(xx)) return void this.guard((() => {
+             (0, ex.c)(xx, gx)
```

#### 417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4458` → after: `L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4417) · [Before (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4458)

```diff
-         this.highlightOwed = null === Lb ? !(0, Gb.Ye)(bb, 0, QV, QV, 0) : !(0, Gb.Ye)(bb, 0, Lb.pos, Lb.normal, 1)
+         this.highlightOwed = null === px ? !(0, Nx.xe)(xx, 0, ZP, ZP, 0) : !(0, Nx.xe)(xx, 0, px.pos, px.normal, 1)
```

#### 418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4471` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4430) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4471)

```diff
-           Vb = bb.gameNameWithVariation, Hb = null !== (fb = (0, eb.Zb)(Vb)) && void 0 !== fb ? fb : void 0, Sb = (0, Kb.p)(bb.lobbyName), rb = (0, Kb.F)(bb.lobbyName)
+           Px = xx.gameNameWithVariation, Ux = null !== (fx = (0, Cx.Zb)(Px)) && void 0 !== fx ? fx : void 0, bx = (0, Hx.u)(xx.lobbyName), Fx = (0, Hx.L)(xx.lobbyName)
```

#### 419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4482` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4441) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4482)

```diff
-           Ab = null !== (wb = null === (Xb = this.options.gameFactory((0, eb.dc)(Vb))) || void 0 === Xb ? void 0 : Xb(rb, Sb, Hb, mb)) && void 0 !== wb ? wb : {}
+           kx = null !== (ax = null === (wx = this.options.gameFactory((0, Cx.ac)(Px))) || void 0 === wx ? void 0 : wx(Fx, bx, Ux, zx)) && void 0 !== ax ? ax : {}
```

#### 420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4484` → after: `L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4443) · [Before (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4484)

```diff
-           this.FF(ab)
+           this.Fs(vx)
```

#### 421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4490` → after: `L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4449) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4490)

```diff
-           this.FF(ab)
+           this.Fs(vx)
```

#### 422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4493` → after: `L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4452) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4493)

```diff
-         this.owners = kb, this.tickers = kb.filter((bb => void 0 !== bb.pF)), this.renderers = kb.filter((bb => void 0 !== bb.onAfterRender)), this.receivers = kb.filter((bb => void 0 !== bb.onReceivedMessageFromServer)), this.writeAltVeto(kb), this.writeHooks(kb), this.writePubl … [truncated]
+         this.owners = Ix, this.tickers = Ix.filter((xx => void 0 !== xx.Hs)), this.renderers = Ix.filter((xx => void 0 !== xx.onAfterRender)), this.receivers = Ix.filter((xx => void 0 !== xx.onReceivedMessageFromServer)), this.writeAltVeto(Ix), this.writeHooks(Ix), this.writePubl … [truncated]
```

#### 423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4530-L4531` → after: `L4489-L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4489-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4489-L4490) · [Before (L4530-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4530-L4531)

```diff
-         tY.k.frame(Yb, Gb.s.heading(Qb, 0), Gb.s.pitch(Qb, 0), tY.i[bb]);
-         const Vb = (0, xY.j)(bb, Yb);
+         OZ.j.frame(Zx, Nx.s.heading(gx, 0), Nx.s.pitch(gx, 0), OZ.h[xx]);
+         const Px = (0, nZ.l)(xx, Zx);
```

#### 424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4546` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4505) · [Before (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4546)

```diff
-           this.FF(Sb)
+           this.Fs(bx)
```

#### 425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4548` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4507) · [Before (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4548)

```diff
-         this.showZoom(), this.items.flush(this.FF), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.Fs), this.writePromptWatch(), this.writeCustomButtons();
```

#### 426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4550` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4509) · [Before (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4550)

```diff
-         this.ticks = 0, (0, xY.g)(Hb, bb, Vb, this.FF)
+         this.ticks = 0, (0, nZ.h)(Ux, xx, Px, this.Fs)
```

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4563` → after: `L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4522) · [Before (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4563)

```diff
-         0 === Yb || null === Vb || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Gb.He)(Vb, 0, Yb);
+         0 === Zx || null === Px || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Nx.he)(Px, 0, Zx);
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4570` → after: `L4529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4529) · [Before (L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4570)

```diff
-         if (bb === Gb.nc.Director) try {
+         if (xx === Nx.Vb.Director) try {
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4573` → after: `L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4532) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4573)

```diff
-           return this.FF(mb), Gb.ob.None
+           return this.Fs(zx), Nx.hb.None
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4575` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4534) · [Before (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4575)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return bb === Gb.nc.AltVeto ? Gb.j.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return xx === Nx.Vb.AltVeto ? Nx.k.Allow : 0;
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4579` → after: `L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4538) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4579)

```diff
-           throw (0, Xb.e)(mb) && (this.fault = mb), mb
+           throw (0, wx.f)(zx) && (this.fault = zx), zx
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4592-L4593` → after: `L4551-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4551-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4551-L4552) · [Before (L4592-L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4592-L4593)

```diff
-           case Gb.nc.AltVeto:
-           case Gb.nc.AltAction: {
+           case Nx.Vb.AltVeto:
+           case Nx.Vb.AltAction: {
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4598` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4557) · [Before (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4598)

```diff
-             if (bb === Gb.nc.AltAction) return this.first((bb => {
+             if (xx === Nx.Vb.AltAction) return this.first((xx => {
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4606` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4565) · [Before (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4606)

```diff
-             return "preventAction" === kb ? Gb.j.Prevent : "preventPlacement" === kb ? Gb.j.PreventPlacement : Gb.j.Allow
+             return "preventAction" === Ix ? Nx.k.Prevent : "preventPlacement" === Ix ? Nx.k.PreventPlacement : Nx.k.Allow
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4608` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4567) · [Before (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4608)

```diff
-           case Gb.nc.Click: {
+           case Nx.Vb.Click: {
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4610-L4611` → after: `L4569-L4570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4569-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4569-L4570) · [Before (L4610-L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4610-L4611)

```diff
-               Ab = 0 !== (bb & Gb.S.Alt),
-               Fb = 0 !== (bb & Gb.S.HasPos),
+               kx = 0 !== (xx & Nx.T.Alt),
+               sx = 0 !== (xx & Nx.T.HasPos),
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4615` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4574) · [Before (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4615)

```diff
-               ab = 0 !== (bb & Gb.S.Up),
+               vx = 0 !== (xx & Nx.T.Up),
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4617` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4576) · [Before (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4617)

```diff
-             if (0 === (bb & Gb.S.AttackOnly) && this.first((bb => {
+             if (0 === (xx & Nx.T.AttackOnly) && this.first((xx => {
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4630` → after: `L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4589) · [Before (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4630)

```diff
-           case Gb.nc.ChangeBlock: {
+           case Nx.Vb.ChangeBlock: {
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4638` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4597) · [Before (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4638)

```diff
-           case Gb.nc.DropItem: {
+           case Nx.Vb.DropItem: {
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4646` → after: `L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4605) · [Before (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4646)

```diff
-             return this.onError(new Error(`Unknown game call kind ${bb}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${xx}`)), 0
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4650` → after: `L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4609) · [Before (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4650)

```diff
-         const rb = Vb === Gb.gd ? null : dY.decode(this.api.eventBytes(Hb, Math.min(Vb, Sb)));
+         const Fx = Px === Nx.zc ? null : xP.decode(this.api.eventBytes(Ux, Math.min(Px, bx)));
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4652-L4654` → after: `L4611-L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4611-L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4611-L4613) · [Before (L4652-L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4652-L4654)

```diff
-           mL: [bb, Lb, Qb],
-           AL: Yb,
-           FL: rb
+           Ip: [xx, px, gx],
+           cp: Zx,
+           vp: Fx
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4662` → after: `L4621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4621) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4662)

```diff
-         })), this.YF("blockChangeRefused", null), this.YF("EditBoard", {
+         })), this.Ak("blockChangeRefused", null), this.Ak("EditBoard", {
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4664` → after: `L4623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4623) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4664)

```diff
-         }), this.YF("EditCodeBlock", {
+         }), this.Ak("EditCodeBlock", {
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4670` → after: `L4629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4629) · [Before (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4670)

```diff
-         bb === Gb.Ic.ChestOpened ? this.items.chestOpened(Qb, Yb, Vb) : bb !== Gb.Ic.Synced && bb !== Gb.Ic.ChestClosed && bb !== Gb.Ic.ChestRefreshed || this.items.touch(), this.guard((() => {
+         xx === Nx.gc.ChestOpened ? this.items.chestOpened(gx, Zx, Px) : xx !== Nx.gc.Synced && xx !== Nx.gc.ChestClosed && xx !== Nx.gc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4673-L4674` → after: `L4632-L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4632-L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4632-L4633) · [Before (L4673-L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4673-L4674)

```diff
-               case Gb.Ic.Synced:
-                 Sb.i.YF("syncedInvenFromServer");
+               case Nx.gc.Synced:
+                 bx.m.Ak("syncedInvenFromServer");
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4676-L4678` → after: `L4635-L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4635-L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4635-L4637) · [Before (L4676-L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4676-L4678)

```diff
-               case Gb.Ic.ChestOpened:
-               case Gb.Ic.ChestClosed:
-                 Sb.i.YF("chestToggleFromServer", bb === Gb.Ic.ChestOpened, !0);
+               case Nx.gc.ChestOpened:
+               case Nx.gc.ChestClosed:
+                 bx.m.Ak("chestToggleFromServer", xx === Nx.gc.ChestOpened, !0);
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4680-L4681` → after: `L4639-L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4639-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4639-L4640) · [Before (L4680-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4680-L4681)

```diff
-               case Gb.Ic.ChestRefreshed:
-                 Sb.i.YF("chestRefreshedFromServer");
+               case Nx.gc.ChestRefreshed:
+                 bx.m.Ak("chestRefreshedFromServer");
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4683-L4685` → after: `L4642-L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4642-L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4642-L4644) · [Before (L4683-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4683-L4685)

```diff
-               case Gb.Ic.EnchantingTable:
-                 Sb.i.YF("enchantingTable", {
-                   wA: Yb,
+               case Nx.gc.EnchantingTable:
+                 bx.m.Ak("enchantingTable", {
+                   Fk: Zx,
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4689-L4690` → after: `L4648-L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4648-L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4648-L4649) · [Before (L4689-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4689-L4690)

```diff
-               case Gb.Ic.HotbarRequest:
-                 Sb.i.YF("setSelectedInventorySlotI", Lb, !0);
+               case Nx.gc.HotbarRequest:
+                 bx.m.Ak("setSelectedInventorySlotI", px, !0);
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4692-L4693` → after: `L4651-L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4651-L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4651-L4652) · [Before (L4692-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4692-L4693)

```diff
-               case Gb.Ic.Scrolled:
-                 Sb.i.YF("ScrollInventorySlot", Lb);
+               case Nx.gc.Scrolled:
+                 bx.m.Ak("ScrollInventorySlot", px);
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4695-L4696` → after: `L4654-L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4654-L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4654-L4655) · [Before (L4695-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4695-L4696)

```diff
-               case Gb.Ic.NumberKey:
-                 Sb.i.YF("numkeyPressed", Lb + 1);
+               case Nx.gc.NumberKey:
+                 bx.m.Ak("numkeyPressed", px + 1);
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4698-L4699` → after: `L4657-L4658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4657-L4658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4657-L4658) · [Before (L4698-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4698-L4699)

```diff
-               case Gb.Ic.DropRequested:
-                 Sb.i.YF("DropInvenItem", 0 !== Lb);
+               case Nx.gc.DropRequested:
+                 bx.m.Ak("DropInvenItem", 0 !== px);
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4702` → after: `L4661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4661) · [Before (L4702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4702)

```diff
-                 throw new Xb.b(`InventoryEvent of no kind: what ${bb}`)
+                 throw new wx.b(`InventoryEvent of no kind: what ${xx}`)
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4711` → after: `L4670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4670) · [Before (L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4711)

```diff
-         this.YF("shotPlayer", {
+         this.Ak("shotPlayer", {
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4719-L4721` → after: `L4678-L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4678-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4678-L4680) · [Before (L4719-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4719-L4721)

```diff
-         this.YF("closeShopOnDamaged", null), this.guard((() => {
-           Sb.i.YF("damagedByOtherPlayer", {
-             MQ: null,
+         this.Ak("closeShopOnDamaged", null), this.guard((() => {
+           bx.m.Ak("damagedByOtherPlayer", {
+             Og: null,
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4723` → after: `L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4682) · [Before (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4723)

```diff
-             Ob: bb
+             ux: xx
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4729-L4730` → after: `L4688-L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4688-L4689) · [Before (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4729-L4730)

```diff
-           Sb.i.YF("yourAttackHit", {
-             wL: Yb,
+           bx.m.Ak("yourAttackHit", {
+             dp: Zx,
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4737` → after: `L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4696) · [Before (L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4737)

```diff
-         this.localPhysicsType = bb, this.YF("PlayerPhysicsTypeUpdate", bb)
+         this.localPhysicsType = xx, this.Ak("PlayerPhysicsTypeUpdate", xx)
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4741` → after: `L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4700) · [Before (L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4741)

```diff
-           bb === wb.Ld.UPDATE ? (0, jb.i)(Lb, {
+           xx === ax.Kd.UPDATE ? (0, yx.f)(px, {
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4753` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4712) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4753)

```diff
-         this.YF("showBottomMessage", {
+         this.Ak("showBottomMessage", {
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4760` → after: `L4719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4719) · [Before (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4760)

```diff
-         this.YF("showBottomMessage", RY.e)
+         this.Ak("showBottomMessage", AZ.e)
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4764` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4723) · [Before (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4764)

```diff
-         !this.zoomUnshown || bb && this.zoomHeld || (this.zoomUnshown = !1, this.YF("cameraZoomSet", this.zoom)), this.zoomHeld = bb
+         !this.zoomUnshown || xx && this.zoomHeld || (this.zoomUnshown = !1, this.Ak("cameraZoomSet", this.zoom)), this.zoomHeld = xx
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4769-L4773` → after: `L4728-L4732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4728-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4728-L4732) · [Before (L4769-L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4769-L4773)

```diff
-             MQ: Lb,
-             oQ: Qb
-           } = (0, BY.b)(hY.v, bb);
-           Sb.i.YF("damagedByOtherPlayer", {
-             MQ: Lb,
+             Og: px,
+             Vg: gx
+           } = (0, WZ.d)(tZ.u, xx);
+           bx.m.Ak("damagedByOtherPlayer", {
+             Og: px,
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4794` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4753) · [Before (L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4794)

```diff
-                   mode: Gb.je.All,
+                   mode: Nx.Md.All,
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4798-L4799` → after: `L4757-L4758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4757-L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4757-L4758) · [Before (L4798-L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4798-L4799)

```diff
-               } return Yb ? Qb.size > Gb.Wc ? {
-               mode: Gb.je.All,
+               } return Zx ? gx.size > Nx.rc ? {
+               mode: Nx.Md.All,
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4802` → after: `L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4761) · [Before (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4802)

```diff
-               mode: Gb.je.Filter,
+               mode: Nx.Md.Filter,
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4805` → after: `L4764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4764) · [Before (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4805)

```diff
-               mode: Gb.je.Off,
+               mode: Nx.Md.Off,
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4811` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4770) · [Before (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4811)

```diff
-             mode: Gb.je.All,
+             mode: Nx.Md.All,
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4815` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4774) · [Before (L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4815)

```diff
-         if (Qb.mode === Gb.je.Off && !this.vetoSet) return;
+         if (gx.mode === Nx.Md.Off && !this.vetoSet) return;
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4817` → after: `L4776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4776) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4817)

```diff
-         (0, Gb._f)(Lb, 0, Qb.mode, Qb.roots.length, Yb) ? this.vetoSet = Qb.mode !== Gb.je.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, Nx.xf)(px, 0, gx.mode, gx.roots.length, Zx) ? this.vetoSet = gx.mode !== Nx.Md.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4830` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4789) · [Before (L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4830)

```diff
-           for (const Qb of bb) Qb.onPlayerAltAction && (Lb |= 1 << Gb.nc.AltAction), (Qb.onPlayerClick || Qb.onPlayerClickUp || Qb.onPlayerAttackEntity) && (Lb |= 1 << Gb.nc.Click), Qb.onPlayerChangeBlock && (Lb |= 1 << Gb.nc.ChangeBlock), Qb.onPlayerDropItem && (Lb |= 1 << Gb.nc … [truncated]
+           for (const gx of xx) gx.onPlayerAltAction && (px |= 1 << Nx.Vb.AltAction), (gx.onPlayerClick || gx.onPlayerClickUp || gx.onPlayerAttackEntity) && (px |= 1 << Nx.Vb.Click), gx.onPlayerChangeBlock && (px |= 1 << Nx.Vb.ChangeBlock), gx.onPlayerDropItem && (px |= 1 << Nx.Vb … [truncated]
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4833` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4792) · [Before (L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4833)

```diff
-         (0 !== Qb || this.hooksSet) && ((0, Gb.kg)(Lb, 0, Qb) ? this.hooksSet = 0 !== Qb : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== gx || this.hooksSet) && ((0, Nx.If)(px, 0, gx) ? this.hooksSet = 0 !== gx : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4842` → after: `L4801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4801) · [Before (L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4842)

```diff
-         Lb !== this.promptWatchSent && bb && !this.stopped() && (0, Gb.Cg)(bb, 0, YV[Lb]) && (this.promptWatchSent = Lb)
+         px !== this.promptWatchSent && xx && !this.stopped() && (0, Nx.eg)(xx, 0, PP[px]) && (this.promptWatchSent = px)
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4846` → after: `L4805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4805) · [Before (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4846)

```diff
-         Lb && bb !== this.writtenPublicLobby && ((0, Gb.pg)(Lb, 0, bb ? 1 : 0) ? this.writtenPublicLobby = bb : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         px && xx !== this.writtenPublicLobby && ((0, Nx.Sf)(px, 0, xx ? 1 : 0) ? this.writtenPublicLobby = xx : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4850` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4809) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4850)

```diff
-         Lb && ((0, Gb.mg)(Lb, 0, null === bb ? 0 : 1, null === bb ? LV : bV.encode(bb)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         px && ((0, Nx.Lf)(px, 0, null === xx ? 0 : 1, null === xx ? gP : pP.encode(xx)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4860` → after: `L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4819) · [Before (L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4860)

```diff
-             this.FF(Qb)
+             this.Fs(gx)
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4866` → after: `L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4825) · [Before (L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4866)

```diff
-           Sb.i.YF(bb, Lb)
+           bx.m.Ak(xx, px)
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4873` → after: `L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4832) · [Before (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4873)

```diff
-           this.FF(bb)
+           this.Fs(xx)
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4880` → after: `L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4839) · [Before (L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4880)

```diff
-           this.FF(bb)
+           this.Fs(xx)
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4885` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4844) · [Before (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4885)

```diff
-         this.sessionLive = !1, this.localPhysicsType = Jb.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = Tx.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4915` → after: `L4874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4874) · [Before (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4915)

```diff
-         void 0 !== Lb && this.FF(Lb)
+         void 0 !== px && this.Fs(px)
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4925` → after: `L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4884) · [Before (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4925)

```diff
-             Qb ? this.onError(Vb) : this.FF(Vb)
+             gx ? this.onError(Px) : this.Fs(Px)
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4933` → after: `L4892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4892) · [Before (L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4933)

```diff
-           this.FF(Lb)
+           this.Fs(px)
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4939` → after: `L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4898) · [Before (L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4939)

```diff
-       return bb === Gb.jd ? null : String(bb)
+       return xx === Nx.Ac ? null : String(xx)
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4943` → after: `L4902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4902) · [Before (L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4943)

```diff
-       bb.pF(wb.Dd)
+       xx.Hs(ax.Bd)
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4967-L4972` → after: `L4926-L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4926-L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4926-L4931) · [Before (L4967-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4967-L4972)

```diff
-     var mV = Qb(42643),
-       AV = Qb(39772),
-       FV = Qb(6887),
-       wV = Qb(39815),
-       XV = Qb(39763),
-       GV = Qb(39799);
+     var kP = gx(42697),
+       sP = gx(39790),
+       aP = gx(6900),
+       wP = gx(39831),
+       NP = gx(39782),
+       lP = gx(39819);
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4976` → after: `L4935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4935) · [Before (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4976)

```diff
-           src: [...(0, XV.v)(bb).src],
+           src: [...(0, NP.w)(xx).src],
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4981` → after: `L4940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4940) · [Before (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4981)

```diff
-       return Lb.load = () => (Lb._preload = !0, (0, GV.e)(bb), Qb()), Lb
+       return px.load = () => (px._preload = !0, (0, lP.f)(xx), gx()), px
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5012` → after: `L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4971) · [Before (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5012)

```diff
-         (0, NL.e)(bb, Lb, Qb)
+         (0, Yp.b)(xx, px, gx)
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5015-L5016` → after: `L4974-L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4974-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4974-L4975) · [Before (L5015-L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5015-L5016)

```diff
-     var lV = Qb(40031),
-       NV = Qb(42892);
+     var YP = gx(40056),
+       qP = gx(42949);
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5025` → after: `L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4984) · [Before (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5025)

```diff
-       return xV ??= new NV.c(new lV.h(zV)), xV
+       return nP ??= new qP.d(new YP.g(oP)), nP
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5034` → after: `L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4993) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5034)

```diff
-       Yb.c.get("scriptedCameraFacing") !== bb && Yb.c.set({
+       Zx.e.get("scriptedCameraFacing") !== xx && Zx.e.set({
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5038-L5043` → after: `L4997-L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4997-L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4997-L5002) · [Before (L5038-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5038-L5043)

```diff
-     var eV = Qb(11602),
-       KV = Qb(11533),
-       pV = Qb(42933),
-       MV = Qb(45015),
-       oV = Qb(5354);
-     const jV = Object.entries(Gb.kc).reduce(((bb, Lb) => {
+     var HP = gx(11772),
+       BP = gx(11705),
+       eP = gx(42986),
+       XP = gx(44972),
+       yP = gx(5328);
+     const DP = Object.entries(Nx.Tb).reduce(((xx, px) => {
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5050` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5009) · [Before (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5050)

```diff
-       return 0 !== ((null !== (Qb = bb.itemFlags[Lb]) && void 0 !== Qb ? Qb : 0) & Gb.Mc.Stackable)
+       return 0 !== ((null !== (gx = xx.itemFlags[px]) && void 0 !== gx ? gx : 0) & Nx.jc.Stackable)
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5064` → after: `L5023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5023) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5064)

```diff
-           return Qb === Gb.Tc ? void 0 : Qb
+           return gx === Nx.nc ? void 0 : gx
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5068` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5027) · [Before (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5068)

```diff
-           const Yb = null !== (Qb = bb.itemHarvests[Lb]) && void 0 !== Qb ? Qb : 0;
+           const Zx = null !== (gx = xx.itemHarvests[px]) && void 0 !== gx ? gx : 0;
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5073-L5074` → after: `L5032-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5032-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5032-L5033) · [Before (L5073-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5073-L5074)

```diff
-           const Vb = null !== (Qb = bb.itemLevels[Lb]) && void 0 !== Qb ? Qb : Gb.Tc;
-           return Vb !== Gb.Tc ? Vb : null !== (Yb = (0, sY.harvestsNullLevelOf)(Lb)) && void 0 !== Yb ? Yb : void 0
+           const Px = null !== (gx = xx.itemLevels[px]) && void 0 !== gx ? gx : Nx.nc;
+           return Px !== Nx.nc ? Px : null !== (Zx = (0, hZ.harvestsNullLevelOf)(px)) && void 0 !== Zx ? Zx : void 0
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5095` → after: `L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5054) · [Before (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5095)

```diff
-           if (void 0 === Lb) throw new Error(`No item is named ${bb}, an item's root`);
+           if (void 0 === px) throw new Error(`No item is named ${xx}, an item's root`);
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5110-L5113` → after: `L5069-L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5069-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5069-L5072) · [Before (L5110-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5110-L5113)

```diff
-           itemFlags: BV(Hb, Gb.Pc.BYTES, Gb.Pc.flags),
-           itemHarvests: BV(Hb, Gb.Pc.BYTES, Gb.Pc.harvests),
-           itemLevels: BV(Hb, Gb.Pc.BYTES, Gb.Pc.level)
-         }, (0, oV.h)(Object.freeze(Yb)), (0, MV.e)()
+           itemFlags: WP(Ux, Nx.mc.BYTES, Nx.mc.flags),
+           itemHarvests: WP(Ux, Nx.mc.BYTES, Nx.mc.harvests),
+           itemLevels: WP(Ux, Nx.mc.BYTES, Nx.mc.level)
+         }, (0, yP.n)(Object.freeze(Zx)), (0, XP.e)()
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5116-L5118` → after: `L5075-L5077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5075-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5075-L5077) · [Before (L5116-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5116-L5118)

```diff
-         if ("number" === typeof bb) return void 0 === (0, oV.d)(bb) ? void 0 : bb;
-         const Lb = (0, oV.c)(bb);
-         return void 0 === Lb && EV.test(bb) ? void 0 === (0, oV.d)(+bb) ? void 0 : +bb : Lb
+         if ("number" === typeof xx) return void 0 === (0, yP.g)(xx) ? void 0 : xx;
+         const px = (0, yP.d)(xx);
+         return void 0 === px && QP.test(xx) ? void 0 === (0, yP.g)(+xx) ? void 0 : +xx : px
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5121` → after: `L5080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5080) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5121)

```diff
-         if (!bb || bb === eV.e) return eV.h;
+         if (!xx || xx === HP.e) return HP.g;
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5123` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5082) · [Before (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5123)

```diff
-         if (void 0 === Lb) throw new Error(`Item ${bb} not found in registry`);
+         if (void 0 === px) throw new Error(`Item ${xx} not found in registry`);
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5127` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5086) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5127)

```diff
-         return 0 !== bb && void 0 !== (0, oV.d)(bb) ? this.metaOf(bb).rootId : bb
+         return 0 !== xx && void 0 !== (0, yP.g)(xx) ? this.metaOf(xx).rootId : xx
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5130` → after: `L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5089) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5130)

```diff
-         return this.metas[bb] ??= (0, KV.f)((0, oV.d)(bb), bb, this.rootIdOf, (0, sY.rootMetaDescOf)(bb))
+         return this.metas[xx] ??= (0, BP.m)((0, yP.g)(xx), xx, this.rootIdOf, (0, hZ.rootMetaDescOf)(xx))
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5135` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5094) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5135)

```diff
-         if (void 0 === Lb) throw new Error(`Invalid block name. You sent ${bb}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === px) throw new Error(`Invalid block name. You sent ${xx}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5141-L5142` → after: `L5100-L5101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5100-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5100-L5101) · [Before (L5141-L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5141-L5142)

```diff
-         if (void 0 === Lb) throw new Error(`Item ${bb} not found in registry`);
-         return (0, oV.d)(Lb)
+         if (void 0 === px) throw new Error(`Item ${xx} not found in registry`);
+         return (0, yP.g)(px)
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5150-L5151` → after: `L5109-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5109-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5109-L5110) · [Before (L5150-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5150-L5151)

```diff
-             Yb = Lb > 0 ? (0, oV.c)(bb.slice(0, Lb)) : void 0;
-           Qb = void 0 !== Yb && this.isBlockId(Yb) && (0, sY.rootMetaDescOf)(Yb) === bb ? Yb : void 0
+             Zx = px > 0 ? (0, yP.d)(xx.slice(0, px)) : void 0;
+           gx = void 0 !== Zx && this.isBlockId(Zx) && (0, hZ.rootMetaDescOf)(Zx) === xx ? Zx : void 0
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5154` → after: `L5113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5113) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5154)

```diff
-         if (!Lb) throw new Error(`Invalid block name. You sent ${bb}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!px) throw new Error(`Invalid block name. You sent ${xx}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5161` → after: `L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5120) · [Before (L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5161)

```diff
-         return 0 !== bb && (0, oV.d)(bb) || eV.e
+         return 0 !== xx && (0, yP.g)(xx) || HP.e
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5169` → after: `L5128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5128) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5169)

```diff
-           name: (0, oV.d)(Lb),
+           name: (0, yP.g)(px),
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5179` → after: `L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5138) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5179)

```diff
-         if (pV.d.has(Lb)) {
+         if (eP.c.has(px)) {
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5181` → after: `L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5140) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5181)

```diff
-             Yb = this.options.get((0, pV.e)(Qb, Lb));
+             Zx = this.options.get((0, eP.d)(gx, px));
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5195-L5196` → after: `L5154-L5155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5154-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5154-L5155) · [Before (L5195-L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5195-L5196)

```diff
-           throw new Error(`ClientApi.${bb} is not available yet in the wasm client (${Lb})`)
-         }(`getItemStat("${bb}")`, `a table of the stat: the wasm client answers ${Object.keys(OV).join(", ")}`), Lb
+           throw new Error(`ClientApi.${xx} is not available yet in the wasm client (${px})`)
+         }(`getItemStat("${xx}")`, `a table of the stat: the wasm client answers ${Object.keys(KP).join(", ")}`), px
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5201` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5160) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5201)

```diff
-         return null !== Vb && void 0 !== Vb || "displayName" !== Lb ? Vb : this.getItemName(bb)
+         return null !== Px && void 0 !== Px || "displayName" !== px ? Px : this.getItemName(xx)
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5207` → after: `L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5166) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5207)

```diff
-         return this.getClientOption(`${bb}GunStats`)
+         return this.getClientOption(`${xx}GunStats`)
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5214` → after: `L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5173) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5214)

```diff
-         return 0 !== ((null !== (Lb = this.props.blockFlags[bb]) && void 0 !== Lb ? Lb : 0) & Gb.x.Solid)
+         return 0 !== ((null !== (px = this.props.blockFlags[xx]) && void 0 !== px ? px : 0) & Nx.y.Solid)
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5221` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5180) · [Before (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5221)

```diff
-         return 0 !== ((null !== (Lb = this.props.blockFlags[bb]) && void 0 !== Lb ? Lb : 0) & Gb.x.Fluid)
+         return 0 !== ((null !== (px = this.props.blockFlags[xx]) && void 0 !== px ? px : 0) & Nx.y.Fluid)
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5225` → after: `L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5184) · [Before (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5225)

```diff
-         return 0 !== ((null !== (Lb = this.props.blockFlags[bb]) && void 0 !== Lb ? Lb : 0) & Gb.x.PlaceOver)
+         return 0 !== ((null !== (px = this.props.blockFlags[xx]) && void 0 !== px ? px : 0) & Nx.y.PlaceOver)
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5229` → after: `L5188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5188) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5229)

```diff
-         return null !== (Lb = this.props.blockAttachedTops[bb]) && void 0 !== Lb ? Lb : 0
+         return null !== (px = this.props.blockAttachedTops[xx]) && void 0 !== px ? px : 0
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5246-L5248` → after: `L5205-L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5205-L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5205-L5207) · [Before (L5246-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5246-L5248)

```diff
-               for (let bb = 0; bb + Gb.Zd.BYTES <= Hb; bb += Gb.Zd.BYTES) rb.push(Object.freeze({
-                 item: Lb.nameOfId(Gb.Zd.item(Sb, bb)),
-                 amt: Gb.Zd.amount(Sb, bb)
+               for (let xx = 0; xx + Nx.Cd.BYTES <= Ux; xx += Nx.Cd.BYTES) Fx.push(Object.freeze({
+                 item: px.nameOfId(Nx.Cd.item(bx, xx)),
+                 amt: Nx.Cd.amount(bx, xx)
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5268-L5274` → after: `L5227-L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5227-L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5227-L5233) · [Before (L5268-L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5268-L5274)

```diff
-     var uV = Qb(39437),
-       cV = Qb(36786),
-       yV = Qb(36973),
-       WV = Qb(11163),
-       DV = Qb(39945),
-       UV = Qb(43668),
-       ZV = Qb(54638);
+     var GP = gx(39516),
+       SP = gx(36909),
+       uP = gx(37087),
+       iP = gx(11341),
+       rP = gx(39961),
+       mP = gx(43670),
+       EP = gx(54508);
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5282` → after: `L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5241) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5282)

```diff
-       return Lb.byteLength < wb.Ic ? Lb : Lb.subarray(0, wb.Ic - 1)
+       return px.byteLength < ax.Oc ? px : px.subarray(0, ax.Oc - 1)
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5290` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5249) · [Before (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5290)

```diff
-         this.keyframesVersion = nV, this.reloadFrom = null !== (bb = null === (Lb = this.view()) || void 0 === Lb ? void 0 : Lb.version) && void 0 !== bb ? bb : nV
+         this.keyframesVersion = jP, this.reloadFrom = null !== (xx = null === (px = this.view()) || void 0 === px ? void 0 : px.version) && void 0 !== xx ? xx : jP
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5293` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5252) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5293)

```diff
-         const Lb = 1 === this.deps.core.mmb(bb);
+         const px = 1 === this.deps.core.MFx(xx);
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5320-L5321` → after: `L5279-L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5279-L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5279-L5280) · [Before (L5320-L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5320-L5321)

```diff
-         const Qb = new DataView(this.deps.buffer(), Lb, Gb.Ud.BYTES),
-           Yb = Gb.Ud.version(Qb, 0),
+         const gx = new DataView(this.deps.buffer(), px, Nx.sd.BYTES),
+           Zx = Nx.sd.version(gx, 0),
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5324` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5283) · [Before (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5324)

```diff
-         const Hb = Gb.Ud.markIn(Qb, 0),
+         const Ux = Nx.sd.markIn(gx, 0),
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5327-L5332` → after: `L5286-L5291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5286-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5286-L5291) · [Before (L5327-L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5327-L5332)

```diff
-             state: Gb.Ud.state(Qb, 0),
-             cameraMode: null !== (bb = ZV.c[Gb.Ud.cameraMode(Qb, 0)]) && void 0 !== bb ? bb : "recording",
-             pF: Gb.Ud.pF(Qb, 0),
-             totalTicks: Gb.Ud.totalTicks(Qb, 0),
-             speed: Gb.Ud.speed(Qb, 0),
-             mark: Hb === Gb.Qd ? null : {
+             state: Nx.sd.state(gx, 0),
+             cameraMode: null !== (xx = EP.c[Nx.sd.cameraMode(gx, 0)]) && void 0 !== xx ? xx : "recording",
+             Hs: Nx.sd.Hs(gx, 0),
+             totalTicks: Nx.sd.totalTicks(gx, 0),
+             speed: Nx.sd.speed(gx, 0),
+             mark: Ux === Nx.pd ? null : {
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5334` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5293) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5334)

```diff
-               outTick: Gb.Ud.markOut(Qb, 0)
+               outTick: Nx.sd.markOut(gx, 0)
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5336` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5295) · [Before (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5336)

```diff
-             editVersion: Gb.Ud.editVersion(Qb, 0)
+             editVersion: Nx.sd.editVersion(gx, 0)
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5344` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5303) · [Before (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5344)

```diff
-         const Lb = this.reloadFrom === nV && bb.state !== wb.rd.Cropping && bb.state !== wb.rd.None,
+         const px = this.reloadFrom === jP && xx.state !== ax.nd.Cropping && xx.state !== ax.nd.None,
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5349` → after: `L5308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5308) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5349)

```diff
-         } = this.deps, Vb = Yb.Wfb(), Hb = Yb.Si(), Sb = [];
+         } = this.deps, Px = Zx.LFx(), Ux = Zx.lc(), bx = [];
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5351` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5310) · [Before (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5351)

```diff
-           const bb = new DataView(this.deps.buffer(), Hb, Vb * wb.vc);
+           const xx = new DataView(this.deps.buffer(), Ux, Px * ax.Hc);
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5353` → after: `L5312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5312) · [Before (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5353)

```diff
-             const Qb = Lb * wb.vc,
+             const gx = px * ax.Hc,
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5356-L5359` → after: `L5315-L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5315-L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5315-L5318) · [Before (L5356-L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5356-L5359)

```diff
-               pF: bb.getUint32(Qb + wb.Hc, !0),
-               position: [Yb(wb.Gc), Yb(wb.Gc + 8), Yb(wb.Gc + 16)],
-               direction: [Yb(wb.yc), Yb(wb.yc + 8), Yb(wb.yc + 16)],
-               easing: [Yb(wb.Cc), Yb(wb.Cc + 8), Yb(wb.Cc + 16), Yb(wb.Cc + 24)]
+               Hs: xx.getUint32(gx + ax.Lc, !0),
+               position: [Zx(ax.Kc), Zx(ax.Kc + 8), Zx(ax.Kc + 16)],
+               direction: [Zx(ax.Ic), Zx(ax.Ic + 8), Zx(ax.Ic + 16)],
+               easing: [Zx(ax.Jc), Zx(ax.Jc + 8), Zx(ax.Jc + 16), Zx(ax.Jc + 24)]
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5374` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5333) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5374)

```diff
-         return this.deps.replay.setKeyframe(bb.pF, Float64Array.from([...bb.position, ...bb.direction, ...bb.easing]))
+         return this.deps.replay.setKeyframe(xx.Hs, Float64Array.from([...xx.position, ...xx.direction, ...xx.easing]))
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5384` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5343) · [Before (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5384)

```diff
-         return this.deps.replay.setMark(null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.inTick) && void 0 !== Lb ? Lb : -1, null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.outTick) && void 0 !== Qb ? Qb : -1)
+         return this.deps.replay.setMark(null !== (px = null === xx || void 0 === xx ? void 0 : xx.inTick) && void 0 !== px ? px : -1, null !== (gx = null === xx || void 0 === xx ? void 0 : xx.outTick) && void 0 !== gx ? gx : -1)
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5401` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5360) · [Before (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5401)

```diff
-         return null !== Qb && (0, Gb.Sf)(Qb, 0, bb, null === Lb ? vV : RV.encode(Lb))
+         return null !== gx && (0, Nx.qf)(gx, 0, xx, null === px ? RP : AP.encode(px))
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5406` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5365) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5406)

```diff
-         return null !== Vb && (0, Gb.Lf)(Vb, 0, Lb, Qb, Hb, RV.encode(bb))
+         return null !== Px && (0, Nx.kf)(Px, 0, px, gx, Ux, AP.encode(xx))
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5410` → after: `L5369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5369) · [Before (L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5410)

```diff
-         return null !== Vb && (0, Gb.Vf)(Vb, 0, bb, Lb, Math.max(0, Qb), RV.encode(Yb))
+         return null !== Px && (0, Nx.rf)(Px, 0, xx, px, Math.max(0, gx), AP.encode(Zx))
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5418` → after: `L5377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5377) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5418)

```diff
-                 return bb + wY.tb + (null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.byteLength) && void 0 !== Qb ? Qb : 0)
+                 return xx + wZ.zb + (null !== (gx = null === px || void 0 === px ? void 0 : px.byteLength) && void 0 !== gx ? gx : 0)
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5425` → after: `L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5384) · [Before (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5425)

```diff
-               Yb.setUint16(Vb, null !== (Hb = null === Sb || void 0 === Sb ? void 0 : Sb.byteLength) && void 0 !== Hb ? Hb : wb.Ic, !0), Vb += wY.tb, null !== Sb && (Qb.set(Sb, Vb), Vb += Sb.byteLength)
+               Zx.setUint16(Px, null !== (Ux = null === bx || void 0 === bx ? void 0 : bx.byteLength) && void 0 !== Ux ? Ux : ax.Oc, !0), Px += wZ.zb, null !== bx && (gx.set(bx, Px), Px += bx.byteLength)
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5429` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5388) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5429)

```diff
-         return null !== Hb && (0, Gb.Of)(Hb, 0, null !== (Yb = bb.id) && void 0 !== Yb ? Yb : Gb.kd, null !== (Vb = Lb.id) && void 0 !== Vb ? Vb : Gb.kd, Sb)
+         return null !== Ux && (0, Nx.nf)(Ux, 0, null !== (Zx = xx.id) && void 0 !== Zx ? Zx : Nx.Dc, null !== (Px = px.id) && void 0 !== Px ? Px : Nx.Dc, bx)
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5440` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5399) · [Before (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5440)

```diff
-         this.deps.core.qfb()
+         this.deps.core.qFx()
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5453` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5412) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5453)

```diff
-         this.deps = bb, this.state = NY.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Lb = bb.now) && void 0 !== Lb ? Lb : () => performance.now()
+         this.deps = xx, this.state = qZ.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (px = xx.now) && void 0 !== px ? px : () => performance.now()
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5464` → after: `L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5423) · [Before (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5464)

```diff
-         this.live && (this.viewerShown(!0 === (null === (Lb = (Qb = this.deps).viewerOpen) || void 0 === Lb ? void 0 : Lb.call(Qb))), this.deps.client.recorderSession(bb, (0, ZV.e)()))
+         this.live && (this.viewerShown(!0 === (null === (px = (gx = this.deps).viewerOpen) || void 0 === px ? void 0 : px.call(gx))), this.deps.client.recorderSession(xx, (0, EP.d)()))
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5471` → after: `L5430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5430) · [Before (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5471)

```diff
-         this.live && (this.state.recording || !0 !== (null === (bb = (Lb = this.deps).viewerOpen) || void 0 === bb ? void 0 : bb.call(Lb))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(wb.ad.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (xx = (px = this.deps).viewerOpen) || void 0 === xx ? void 0 : xx.call(px))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(ax._c.ToggleRecording)) : this. … [truncated]
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5474` → after: `L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5433) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5474)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(wb.ad.SaveClip) : this.deps.notify(WV.e.appCantSave) : this.deps.notify(WV.e.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(ax._c.SaveClip) : this.deps.notify(iP.c.appCantSave) : this.deps.notify(iP.c.clippingNotOn)
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5477` → after: `L5436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5436) · [Before (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5477)

```diff
-         this.live && this.deps.client.recorderControl(bb ? wb.ad.ViewerOpened : wb.ad.ViewerClosed)
+         this.live && this.deps.client.recorderControl(xx ? ax._c.ViewerOpened : ax._c.ViewerClosed)
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5503` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5462) · [Before (L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5503)

```diff
-         this.deps.client.recorderOption(bb, void 0 === Lb || null === Lb ? null : null !== (Qb = JSON.stringify(Lb)) && void 0 !== Qb ? Qb : null)
+         this.deps.client.recorderOption(xx, void 0 === px || null === px ? null : null !== (gx = JSON.stringify(px)) && void 0 !== gx ? gx : null)
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5532` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5491) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5532)

```diff
-         } = this.deps, Vb = WV.e;
+         } = this.deps, Px = iP.c;
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5534` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5493) · [Before (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5534)

```diff
-           case wb.Yc.RecordingStarted:
+           case ax.Zc.RecordingStarted:
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5541-L5542` → after: `L5500-L5501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5500-L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5500-L5501) · [Before (L5541-L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5541-L5542)

```diff
-           case wb.Yc.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && Yb(Vb.recordingStopped), this.saveState(wb.md.Recording, "saving");
+           case ax.Zc.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && Zx(Px.recordingStopped), this.saveState(ax.id.Recording, "saving");
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5544` → after: `L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5503) · [Before (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5544)

```diff
-           case wb.Yc.RecordingDiscarded:
+           case ax.Zc.RecordingDiscarded:
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5547` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5506) · [Before (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5547)

```diff
-           case wb.Yc.RecordingTurnedOff:
+           case ax.Zc.RecordingTurnedOff:
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5550` → after: `L5509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5509) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5550)

```diff
-           case wb.Yc.LimitReached:
+           case ax.Zc.LimitReached:
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5553-L5554` → after: `L5512-L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5512-L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5512-L5513) · [Before (L5553-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5553-L5554)

```diff
-           case wb.Yc.ClipSaved:
-             this.saveState(wb.md.Clip, "saving");
+           case ax.Zc.ClipSaved:
+             this.saveState(ax.id.Clip, "saving");
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5556` → after: `L5515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5515) · [Before (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5556)

```diff
-           case wb.Yc.ClipEmpty:
+           case ax.Zc.ClipEmpty:
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5559` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5518) · [Before (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5559)

```diff
-           case wb.Yc.ClippingNotOn:
+           case ax.Zc.ClippingNotOn:
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5562` → after: `L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5521) · [Before (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5562)

```diff
-           case wb.Yc.Disallowed:
+           case ax.Zc.Disallowed:
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5565` → after: `L5524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5524) · [Before (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5565)

```diff
-           case wb.Yc.ClippingOn:
+           case ax.Zc.ClippingOn:
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5572` → after: `L5531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5531) · [Before (L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5572)

```diff
-           case wb.Yc.ClippingOff:
+           case ax.Zc.ClippingOff:
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5579` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5538) · [Before (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5579)

```diff
-           case wb.Yc.ClipSettingsChanged:
+           case ax.Zc.ClipSettingsChanged:
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5585` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5544) · [Before (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5585)

```diff
-           case wb.Yc.SaveBusy:
+           case ax.Zc.SaveBusy:
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5588` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5547) · [Before (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5588)

```diff
-           case wb.Yc.CloseViewerFirst:
+           case ax.Zc.CloseViewerFirst:
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5593-L5594` → after: `L5552-L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5552-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5552-L5553) · [Before (L5593-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5593-L5594)

```diff
-         if (!this.deps.canDownload()) return this.saveState(bb, "failed"), void this.deps.notify(WV.e.appCantSave);
-         this.deps.download(Lb), this.saveState(bb, "done"), this.deps.notify(bb === wb.md.Clip ? WV.e.clipSaved : WV.e.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(xx, "failed"), void this.deps.notify(iP.c.appCantSave);
+         this.deps.download(px), this.saveState(xx, "done"), this.deps.notify(xx === ax.id.Clip ? iP.c.clipSaved : iP.c.recordingSaved)
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5597` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5556) · [Before (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5597)

```diff
-         this.saveState(bb, "failed"), this.deps.notify(bb === wb.md.Clip ? WV.e.clipFailed : WV.e.recordingFailed)
+         this.saveState(xx, "failed"), this.deps.notify(xx === ax.id.Clip ? iP.c.clipFailed : iP.c.recordingFailed)
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5600` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5559) · [Before (L5600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5600)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(NY.d)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(qZ.c)
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5622` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5581) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5622)

```diff
-         if (Lb + wY.tb > Qb) return null;
+         if (px + wZ.zb > gx) return null;
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5624` → after: `L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5583) · [Before (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5624)

```diff
-         if (Lb += wY.tb, Yb !== wb.Ic) {
+         if (px += wZ.zb, Zx !== ax.Oc) {
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5629` → after: `L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5588) · [Before (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5629)

```diff
-       return Lb === Qb ? Vb : null
+       return px === gx ? Px : null
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5646` → after: `L5605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5605) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5646)

```diff
-               case wb.pd.Cleared:
+               case ax.jd.Cleared:
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5648` → after: `L5607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5607) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5648)

```diff
-               case wb.pd.Text:
+               case ax.jd.Text:
```

#### 575. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5650` → after: `L5609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5609) · [Before (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5650)

```diff
-               case wb.pd.Int:
+               case ax.jd.Int:
```

#### 576. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5652` → after: `L5611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5611) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5652)

```diff
-               case wb.pd.Double:
+               case ax.jd.Double:
```

#### 577. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5667` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5626) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5667)

```diff
-               case wb.qd.FlyingText: {
+               case ax.md.FlyingText: {
```

#### 578. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5671-L5672` → after: `L5630-L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5630-L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5630-L5631) · [Before (L5671-L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5671-L5672)

```diff
-                   cY: Qb,
-                   uY: Yb,
+                   AZ: gx,
+                   RZ: Zx,
```

#### 579. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5677` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5636) · [Before (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5677)

```diff
-               case wb.qd.PlayerKilled: {
+               case ax.md.PlayerKilled: {
```

#### 580. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5687` → after: `L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5646) · [Before (L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5687)

```diff
-               case wb.qd.Killfeed: {
+               case ax.md.Killfeed: {
```

#### 581. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5729` → after: `L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5688) · [Before (L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5729)

```diff
-       return (bb, Lb, Hb, Sb) => !(bb < wb.Q.ReplayFailed || bb > wb.Q.RecorderEvent) && (Qb = Lb, Yb = !0, (0, Gb.ne)(bb, Lb, Hb, Sb, Vb) && Yb)
+       return (xx, px, Ux, bx) => !(xx < ax.ab.ReplayFailed || xx > ax.ab.RecorderEvent) && (gx = px, Zx = !0, (0, Nx.Pd)(xx, px, Ux, bx, Px) && Zx)
```

#### 582. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5745` → after: `L5704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5704) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5745)

```diff
-               if (Vb + wb.O > Qb.byteLength) throw new Error(`the recorder module's events end mid-head at ${Vb}`);
+               if (Px + ax.Z > gx.byteLength) throw new Error(`the recorder module's events end mid-head at ${Px}`);
```

#### 583. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5749-L5751` → after: `L5708-L5710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5708-L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5708-L5710) · [Before (L5749-L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5749-L5751)

```diff
-                 rb = Vb + wb.O;
-               if (rb + Sb > Qb.byteLength || !Lb(Hb, Yb, rb, Sb)) throw new Error(`the recorder module wrote a malformed event ${Hb} (${Sb} bytes) at ${Vb}`);
-               Vb = rb + (0, wb.Ie)(Sb)
+                 Fx = Px + ax.Z;
+               if (Fx + bx > gx.byteLength || !px(Ux, Zx, Fx, bx)) throw new Error(`the recorder module wrote a malformed event ${Ux} (${bx} bytes) at ${Px}`);
+               Px = Fx + (0, ax.Ee)(bx)
```

#### 584. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5769` → after: `L5728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5728) · [Before (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5769)

```diff
-         const Qb = null !== (Lb = this.parts.get(bb.save)) && void 0 !== Lb ? Lb : [];
+         const gx = null !== (px = this.parts.get(xx.save)) && void 0 !== px ? px : [];
```

#### 585. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5793` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5752) · [Before (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5793)

```diff
-       return Qb.e(81).then((() => Qb(68010)))
+       return gx.e(81).then((() => gx(67593)))
```

#### 586. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5814` → after: `L5773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5773) · [Before (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5814)

```diff
-           canDownload: null !== (Lb = bb.canDownload) && void 0 !== Lb ? Lb : () => !0,
+           canDownload: null !== (px = xx.canDownload) && void 0 !== px ? px : () => !0,
```

#### 587. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5820` → after: `L5779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5779) · [Before (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5820)

```diff
-             Lb === wb.md.Edited ? null === (Yb = this.viewer) || void 0 === Yb || Yb.saveDone(Qb) : this.recorder.fileReady(Lb, Qb)
+             px === ax.id.Edited ? null === (Zx = this.viewer) || void 0 === Zx || Zx.saveDone(gx) : this.recorder.fileReady(px, gx)
```

#### 588. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5852` → after: `L5811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5811) · [Before (L5852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5852)

```diff
-               case wb.Yc.FileDiscarded:
+               case ax.Zc.FileDiscarded:
```

#### 589. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5855` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5814) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5855)

```diff
-               case wb.Yc.SaveFailed:
+               case ax.Zc.SaveFailed:
```

#### 590. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5858` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5817) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5858)

```diff
-               case wb.Yc.SaveBusy:
+               case ax.Zc.SaveBusy:
```

#### 591. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5881` → after: `L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5840) · [Before (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5881)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (bb = this.deps.loadViewer) && void 0 !== bb ? bb : fH)().catch((bb => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (xx = this.deps.loadViewer) && void 0 !== xx ? xx : zU)().catch((xx => {
```

#### 592. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5899` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5858) · [Before (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5899)

```diff
-           bb > 0 && this.recorder.pF()
+           xx > 0 && this.recorder.Hs()
```

#### 593. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5911` → after: `L5870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5870) · [Before (L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5911)

```diff
-         bb === wb.md.Edited ? null === (Lb = this.viewer) || void 0 === Lb || Lb.saveFailed(!1) : this.recorder.failed(bb)
+         xx === ax.id.Edited ? null === (px = this.viewer) || void 0 === px || px.saveFailed(!1) : this.recorder.failed(xx)
```

#### 594. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5914-L5917` → after: `L5873-L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5873-L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5873-L5876) · [Before (L5914-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5914-L5917)

```diff
-     var AH = Qb(44801),
-       FH = Qb(44813),
-       wH = Qb(6824),
-       XH = Qb(44921);
+     var sU = gx(44695),
+       aU = gx(44714),
+       wU = gx(6832),
+       NU = gx(44862);
```

#### 595. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5924` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5883) · [Before (L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5924)

```diff
-         const Qb = (0, qb.n)(0, performance.now()),
+         const gx = (0, Vx.t)(0, performance.now()),
```

#### 596. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5926-L5927` → after: `L5885-L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5885-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5885-L5886) · [Before (L5926-L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5926-L5927)

```diff
-         (0, XH.g)((() => {
-           (0, qb.s)(wb.nb.MouseDown, 0, 0, 0, Qb), (0, qb.s)(wb.nb.MouseMove, 0, bb * Yb, Lb * Yb, 0), (0, qb.s)(wb.nb.MouseUp, 0, 0, 0, Qb)
+         (0, NU.i)((() => {
+           (0, Vx.B)(ax.Cb.MouseDown, 0, 0, 0, gx), (0, Vx.B)(ax.Cb.MouseMove, 0, xx * Zx, px * Zx, 0), (0, Vx.B)(ax.Cb.MouseUp, 0, 0, 0, gx)
```

#### 597. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5932` → after: `L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5891) · [Before (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5932)

```diff
-         this.analogue[0] = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.x) && void 0 !== Lb ? Lb : 0, this.analogue[1] = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.y) && void 0 !== Qb ? Qb : 0, this.send()
+         this.analogue[0] = null !== (px = null === xx || void 0 === xx ? void 0 : xx.x) && void 0 !== px ? px : 0, this.analogue[1] = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.y) && void 0 !== gx ? gx : 0, this.send()
```

#### 598. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5935-L5936` → after: `L5894-L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5894-L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5894-L5895) · [Before (L5935-L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5935-L5936)

```diff
-         const Qb = "freeCamUp" === bb ? Gb.$b.Up : Gb.$b.Down;
-         this.keys = Lb ? this.keys | Qb : this.keys & ~Qb, this.send()
+         const gx = "freeCamUp" === xx ? Nx.Mb.Up : Nx.Mb.Down;
+         this.keys = px ? this.keys | gx : this.keys & ~gx, this.send()
```

#### 599. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5943` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5902) · [Before (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5943)

```diff
-         this.unsent = null !== bb && !(0, Gb.Ne)(bb, 0, this.analogue, this.keys)
+         this.unsent = null !== xx && !(0, Nx.oe)(xx, 0, this.analogue, this.keys)
```

#### 600. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5946-L5947` → after: `L5905-L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5905-L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5905-L5906) · [Before (L5946-L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5946-L5947)

```diff
-     var TH = Qb(5651),
-       kH = Qb(1239),
+     var IU = gx(5646),
+       cU = gx(1240),
```

#### 601. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5949-L5952` → after: `L5908-L5911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5908-L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5908-L5911) · [Before (L5949-L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5949-L5952)

```diff
-       aH = Qb(111),
-       lH = Qb(36728),
-       NH = Qb(1214),
-       sH = Qb(11061);
+       dU = gx(110),
+       YU = gx(36863),
+       qU = gx(1220),
+       hU = gx(11221);
```

#### 602. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5955-L5956` → after: `L5914-L5915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5914-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5914-L5915) · [Before (L5955-L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5955-L5956)

```diff
-       const bb = Yb.c.get("clientEscMenuOptions"),
-         Lb = (0, kH.J)(bb);
+       const xx = Zx.e.get("clientEscMenuOptions"),
+         px = (0, cU.D)(xx);
```

#### 603. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5958` → after: `L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5917) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5958)

```diff
-         mouse: (0, aH.isMobile)() ? Lb : bb.mouseSensitivity,
+         mouse: (0, dU.isMobile)() ? px : xx.mouseSensitivity,
```

#### 604. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5960` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5919) · [Before (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5960)

```diff
-         fovPercent: (0, kH.o)(bb)
+         fovPercent: (0, cU.n)(xx)
```

#### 605. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5965-L5966` → after: `L5924-L5925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5924-L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5924-L5925) · [Before (L5965-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5965-L5966)

```diff
-       const bb = Yb.c.get("clientEscMenuOptions"),
-         Lb = Yb.c.get("isTouchScreen") ? (0, kH.J)(bb) : bb.mouseSensitivity,
+       const xx = Zx.e.get("clientEscMenuOptions"),
+         px = Zx.e.get("isTouchScreen") ? (0, cU.D)(xx) : xx.mouseSensitivity,
```

#### 606. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5968` → after: `L5927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5927) · [Before (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5968)

```diff
-       return Qb > 0 ? Lb / Qb : 1
+       return gx > 0 ? px / gx : 1
```

#### 607. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5973` → after: `L5932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5932) · [Before (L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5973)

```diff
-         bb.setSoundPrefs(Yb.c.get("soundVolume"), Yb.c.get("soundOnFromAd"))
+         xx.setSoundPrefs(Zx.e.get("soundVolume"), Zx.e.get("soundOnFromAd"))
```

#### 608. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5982` → after: `L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5941) · [Before (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5982)

```diff
-         } = Yb.c.get("clientEscMenuOptions"), rb = {
+         } = Zx.e.get("clientEscMenuOptions"), Fx = {
```

#### 609. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5987` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5946) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5987)

```diff
-           cellLight: (0, TH.m)("cellLight") ? (0, TH.m)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, IU.l)("cellLight") ? (0, IU.l)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 610. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5989` → after: `L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5948) · [Before (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5989)

```diff
-         Qb && (0, wb.le)(Qb) === (0, wb.le)(rb) && Qb.fogChunks === Hb || (Qb = rb, bb.setEnvPrefs(Qb))
+         gx && (0, ax.oe)(gx) === (0, ax.oe)(Fx) && gx.fogChunks === Ux || (gx = Fx, xx.setEnvPrefs(gx))
```

#### 611. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5994` → after: `L5953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5953) · [Before (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5994)

```diff
-           const bb = Yb.c.get("clientEscMenuOptions");
+           const xx = Zx.e.get("clientEscMenuOptions");
```

#### 612. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5996` → after: `L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5955) · [Before (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5996)

```diff
-             nametagsHidden: Yb.c.get("areNametagsHidden"),
+             nametagsHidden: Zx.e.get("areNametagsHidden"),
```

#### 613. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6002` → after: `L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5961) · [Before (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6002)

```diff
-             ezTowering: bb.ezTowering ? (0, iH.d)() : null,
+             ezTowering: xx.ezTowering ? (0, vU.f)() : null,
```

#### 614. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6005` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5964) · [Before (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6005)

```diff
-             touchWalk: !(0, sH.g)(),
+             touchWalk: !(0, hU.d)(),
```

#### 615. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6007-L6008` → after: `L5966-L5967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5966-L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5966-L5967) · [Before (L6007-L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6007-L6008)

```diff
-             edgeGuardLong: (0, NH.d)(),
-             nametagCutDistance: (0, lH.e)()
+             edgeGuardLong: (0, qU.e)(),
+             nametagCutDistance: (0, YU.g)()
```

#### 616. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6011` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5970) · [Before (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6011)

```diff
-         (0, eb.de)(Hb, Lb) || (Hb = Lb, bb.setUiPrefs(Lb))
+         (0, Cx.qe)(Ux, px) || (Ux = px, xx.setUiPrefs(px))
```

#### 617. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6016` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5975) · [Before (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6016)

```diff
-         (0, eb.de)(fb, Lb) || (fb = Lb, bb.setLookPrefs(Lb))
+         (0, Cx.qe)(fx, px) || (fx = px, xx.setLookPrefs(px))
```

#### 618. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6019` → after: `L5978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5978) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6019)

```diff
-       const Ab = [(0, Sb.j)("appManagerUpdated|soundVolume", Lb), (0, Sb.j)("appManagerUpdated|soundOnFromAd", Lb), (0, Sb.j)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const kx = [(0, bx.n)("appManagerUpdated|soundVolume", px), (0, bx.n)("appManagerUpdated|soundOnFromAd", px), (0, bx.n)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 619. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6021` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5980) · [Before (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6021)

```diff
-       })), (0, Sb.j)(sH.d, rb), (0, Sb.j)("appManagerUpdated|enabledDebugFeatures", Vb), (0, Sb.j)("appManagerUpdated|areNametagsHidden", rb), (0, Sb.j)("appManagerUpdated|showDistantNametags", rb), (0, kH.M)(mb)];
+       })), (0, bx.n)(hU.b, Fx), (0, bx.n)("appManagerUpdated|enabledDebugFeatures", Px), (0, bx.n)("appManagerUpdated|areNametagsHidden", Fx), (0, bx.n)("appManagerUpdated|showDistantNametags", Fx), (0, cU.G)(zx)];
```

#### 620. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6026-L6031` → after: `L5985-L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5985-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5985-L5990) · [Before (L6026-L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6026-L6031)

```diff
-     var gH = Qb(44896),
-       JH = Qb(44903);
-     var eH = (0, JH.b)("lend"),
-       KH = (0, JH.b)("starting"),
-       pH = (0, JH.b)("generation"),
-       MH = (0, JH.b)("end");
+     var TU = gx(44826),
+       CU = gx(44828);
+     var HU = (0, CU.e)("lend"),
+       BU = (0, CU.e)("starting"),
+       eU = (0, CU.e)("generation"),
+       XU = (0, CU.e)("end");
```

#### 621. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6048` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6007) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6048)

```diff
-         return null !== (0, gH.d)(this, eH)[eH] || (0, gH.d)(this, KH)[KH]
+         return null !== (0, TU.c)(this, HU)[HU] || (0, TU.c)(this, BU)[BU]
```

#### 622. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6052-L6053` → after: `L6011-L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6011-L6012) · [Before (L6052-L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6052-L6053)

```diff
-         const Lb = (0, gH.d)(this, pH)[pH];
-         (0, gH.d)(this, KH)[KH] = !0;
+         const px = (0, TU.c)(this, eU)[eU];
+         (0, TU.c)(this, BU)[BU] = !0;
```

#### 623. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6057` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6016) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6057)

```diff
-           (0, gH.d)(this, KH)[KH] = !1
+           (0, TU.c)(this, BU)[BU] = !1
```

#### 624. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6059` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6018) · [Before (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6059)

```diff
-         if (Lb !== (0, gH.d)(this, pH)[pH]) return "refused";
+         if (px !== (0, TU.c)(this, eU)[eU]) return "refused";
```

#### 625. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6068-L6069` → after: `L6027-L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6027-L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6027-L6028) · [Before (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6068-L6069)

```diff
-           0 !== rb ? (new Uint8Array(Lb.buffer, rb, Sb.length).set(Sb), bb.Umb(Qb.headLen, Yb, Vb) && (Hb = "sealing")) : Hb = "tooLarge"
-         }), !0), "sealing" !== Hb ? (Qb.end(), Hb) : ((0, gH.d)(this, eH)[eH] = Qb, "sealing")
+           0 !== Fx ? (new Uint8Array(px.buffer, Fx, bx.length).set(bx), xx.Lfx(gx.headLen, Zx, Px) && (Ux = "sealing")) : Ux = "tooLarge"
+         }), !0), "sealing" !== Ux ? (gx.end(), Ux) : ((0, TU.c)(this, HU)[HU] = gx, "sealing")
```

#### 626. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6072` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6031) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6072)

```diff
-         const bb = (0, gH.d)(this, eH)[eH];
+         const xx = (0, TU.c)(this, HU)[HU];
```

#### 627. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6077-L6079` → after: `L6036-L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6036-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6036-L6038) · [Before (L6077-L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6077-L6079)

```diff
-             Lb = bb.Zmb(), Lb > 0 && (Qb = bb.nmb())
-           }))) return (0, gH.d)(this, MH)[MH](bb, "stopped");
-         if (Lb < 0) return (0, gH.d)(this, MH)[MH](bb, "read");
+             px = xx.Tfx(), px > 0 && (gx = xx.Cfx())
+           }))) return (0, TU.c)(this, XU)[XU](xx, "stopped");
+         if (px < 0) return (0, TU.c)(this, XU)[XU](xx, "read");
```

#### 628. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6089` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6048) · [Before (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6089)

```diff
-           bb.vmb()
+           xx.Hfx()
```

#### 629. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6091` → after: `L6050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6050) · [Before (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6091)

```diff
-         const Sb = (0, gH.d)(this, MH)[MH](bb, Hb ? "givenUp" : "stopped");
+         const bx = (0, TU.c)(this, XU)[XU](xx, Ux ? "givenUp" : "stopped");
```

#### 630. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6095-L6096` → after: `L6054-L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6054-L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6054-L6055) · [Before (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6095-L6096)

```diff
-         (0, gH.d)(this, pH)[pH]++;
-         const bb = (0, gH.d)(this, eH)[eH];
+         (0, TU.c)(this, eU)[eU]++;
+         const xx = (0, TU.c)(this, HU)[HU];
```

#### 631. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6098-L6099` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6057-L6058) · [Before (L6098-L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6098-L6099)

```diff
-           bb.vmb()
-         })), (0, gH.d)(this, MH)[MH](bb, "stopped"))
+           xx.Hfx()
+         })), (0, TU.c)(this, XU)[XU](xx, "stopped"))
```

#### 632. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6104` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6063) · [Before (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6104)

```diff
-       return (0, gH.d)(this, eH)[eH] = null, bb.end(), Lb
+       return (0, TU.c)(this, HU)[HU] = null, xx.end(), px
```

#### 633. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6125` → after: `L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6084) · [Before (L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6125)

```diff
-         if (bb.busy() || !EH(bb.memoryBytes(), bb.clipSeconds())) return "SF";
+         if (xx.busy() || !QU(xx.memoryBytes(), xx.clipSeconds())) return "gs";
```

#### 634. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6133` → after: `L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6092) · [Before (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6133)

```diff
-         if (!Qb) return bb.trapped() ? "trapped" : bb.lG() ? "lG" : "failed";
+         if (!gx) return xx.trapped() ? "trapped" : xx.DN() ? "DN" : "failed";
```

#### 635. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6141-L6181` → after: `L6100-L6140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6100-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6100-L6140) · [Before (L6141-L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6141-L6181)

```diff
-       CH = new Set([wb.ad.ToggleRecording, wb.ad.SaveClip]);
-     var qH = (0, JH.b)("bindings"),
-       uH = (0, JH.b)("module"),
-       cH = (0, JH.b)("memory"),
-       yH = (0, JH.b)("trapped"),
-       WH = (0, JH.b)("lG"),
-       DH = (0, JH.b)("recycleDue"),
-       UH = (0, JH.b)("loading"),
-       ZH = (0, JH.b)("generation"),
-       nH = (0, JH.b)("viewDrawn"),
-       vH = (0, JH.b)("clip"),
-       RH = (0, JH.b)("session"),
-       dH = (0, JH.b)("control"),
-       bS = (0, JH.b)("deferred"),
-       LS = (0, JH.b)("coreU8"),
-       QS = (0, JH.b)("coreU32"),
- ... (25 more removed lines; see GitHub link above)
+       VU = new Set([ax._c.ToggleRecording, ax._c.SaveClip]);
+     var MU = (0, CU.e)("bindings"),
+       GU = (0, CU.e)("module"),
+       SU = (0, CU.e)("memory"),
+       uU = (0, CU.e)("trapped"),
+       iU = (0, CU.e)("DN"),
+       rU = (0, CU.e)("recycleDue"),
+       mU = (0, CU.e)("loading"),
+       EU = (0, CU.e)("generation"),
+       jU = (0, CU.e)("viewDrawn"),
+       RU = (0, CU.e)("clip"),
+       AU = (0, CU.e)("session"),
+       xb = (0, CU.e)("control"),
+       pb = (0, CU.e)("deferred"),
+       gb = (0, CU.e)("coreU8"),
+       Zb = (0, CU.e)("coreU32"),
+ ... (25 more added lines; see GitHub link above)
```

#### 636. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6281-L6282` → after: `L6240-L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6240-L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6240-L6241) · [Before (L6281-L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6281-L6282)

```diff
-         }), (0, gH.d)(this, VS)[VS] = new oH({
-           ensureLoaded: () => (0, gH.d)(this, AS)[AS](),
+         }), (0, TU.c)(this, Ub)[Ub] = new yU({
+           ensureLoaded: () => (0, TU.c)(this, sb)[sb](),
```

#### 637. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6284-L6285` → after: `L6243-L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6243-L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6243-L6244) · [Before (L6284-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6284-L6285)

```diff
-             Lb && (0, gH.d)(this, SS)[SS]("an edited save's stage");
-             const Qb = (0, gH.d)(this, gS)[gS](((Lb, Qb) => (bb(Lb, Qb), !0)));
+             px && (0, TU.c)(this, Fb)[Fb]("an edited save's stage");
+             const gx = (0, TU.c)(this, Tb)[Tb](((px, gx) => (xx(px, gx), !0)));
```

#### 638. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6293` → after: `L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6252) · [Before (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6293)

```diff
-         return null !== (0, gH.d)(this, uH)[uH]
+         return null !== (0, TU.c)(this, GU)[GU]
```

#### 639. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6296` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6255) · [Before (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6296)

```diff
-         return (0, gH.d)(this, yH)[yH]
+         return (0, TU.c)(this, uU)[uU]
```

#### 640. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6299` → after: `L6258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6258) · [Before (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6299)

```diff
-         return null !== (0, gH.d)(this, UH)[UH]
+         return null !== (0, TU.c)(this, mU)[mU]
```

#### 641. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6302` → after: `L6261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6261) · [Before (L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6302)

```diff
-         (0, gH.d)(this, WH)[WH] || (0, gH.d)(this, yH)[yH] || (0, gH.d)(this, uH)[uH] || (0, gH.d)(this, UH)[UH] || this.deps.prefetch()
+         (0, TU.c)(this, iU)[iU] || (0, TU.c)(this, uU)[uU] || (0, TU.c)(this, GU)[GU] || (0, TU.c)(this, mU)[mU] || this.deps.prefetch()
```

#### 642. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6305` → after: `L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6264) · [Before (L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6305)

```diff
-         (0, gH.d)(this, nH)[nH] = !0, (0, gH.d)(this, rS)[rS]() && (0, gH.d)(this, mS)[mS]()
+         (0, TU.c)(this, jU)[jU] = !0, (0, TU.c)(this, fb)[fb]() && (0, TU.c)(this, kb)[kb]()
```

#### 643. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6308` → after: `L6267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6267) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6308)

```diff
-         (0, gH.d)(this, vH)[vH] = {
+         (0, TU.c)(this, RU)[RU] = {
```

#### 644. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6311` → after: `L6270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6270) · [Before (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6311)

```diff
-         }, (0, gH.d)(this, aS)[aS](wb.Wc.Prefs, IH(bb, Lb)), bb && (0, gH.d)(this, nH)[nH] && (0, gH.d)(this, mS)[mS]()
+         }, (0, TU.c)(this, db)[db](ax.Xc.Prefs, JU(xx, px)), xx && (0, TU.c)(this, jU)[jU] && (0, TU.c)(this, kb)[kb]()
```

#### 645. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6318` → after: `L6277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6277) · [Before (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6318)

```diff
-           if (!(0, gH.d)(this, yH)[yH]) return (0, gH.d)(this, uH)[uH] ? void(0, gH.d)(this, aS)[aS](wb.Wc.Control, Lb) : ((0, gH.d)(this, dH)[dH] = Lb, void(0, gH.d)(this, mS)[mS]());
+           if (!(0, TU.c)(this, uU)[uU]) return (0, TU.c)(this, GU)[GU] ? void(0, TU.c)(this, db)[db](ax.Xc.Control, px) : ((0, TU.c)(this, xb)[xb] = px, void(0, TU.c)(this, kb)[kb]());
```

#### 646. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6320` → after: `L6279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6279) · [Before (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6320)

```diff
-         } else(0, gH.d)(this, WH)[WH] || this.deps.coreCommand(wb.Wc.Control, Lb)
+         } else(0, TU.c)(this, iU)[iU] || this.deps.coreCommand(ax.Xc.Control, px)
```

#### 647. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6323` → after: `L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6282) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6323)

```diff
-         (0, gH.d)(this, RH)[RH] = bb, (0, gH.d)(this, HS)[HS](bb)
+         (0, TU.c)(this, AU)[AU] = xx, (0, TU.c)(this, bb)[bb](xx)
```

#### 648. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6326` → after: `L6285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6285) · [Before (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6326)

```diff
-         (0, gH.d)(this, aS)[aS](wb.Wc.FilePartDone, function(bb, Lb) {
+         (0, TU.c)(this, db)[db](ax.Xc.FilePartDone, function(xx, px) {
```

#### 649. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6333` → after: `L6292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6292) · [Before (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6333)

```diff
-         return (0, gH.d)(this, aS)[aS](wb.Wc.FileDone, function(bb) {
+         return (0, TU.c)(this, db)[db](ax.Xc.FileDone, function(xx) {
```

#### 650. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6336` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6295) · [Before (L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6336)

```diff
-         }(bb)), (0, gH.d)(this, wS)[wS]()
+         }(xx)), (0, TU.c)(this, wb)[wb]()
```

#### 651. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6339` → after: `L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6298) · [Before (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6339)

```diff
-         return (0, gH.d)(this, SS)[SS]("saveEdited"), (0, gH.d)(this, VS)[VS].start(bb)
+         return (0, TU.c)(this, Fb)[Fb]("saveEdited"), (0, TU.c)(this, Ub)[Ub].start(xx)
```

#### 652. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6342-L6348` → after: `L6301-L6307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6301-L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6301-L6307) · [Before (L6342-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6342-L6348)

```diff
-         if (!(0, gH.d)(this, uH)[uH]) return;
-         "read" === (0, gH.d)(this, VS)[VS].beforeRecorderStep() && (0, gH.d)(this, wS)[wS]();
-         const bb = (0, gH.d)(this, DH)[DH];
-         (0, gH.d)(this, DH)[DH] = null;
-         const Lb = (0, gH.d)(this, uH)[uH],
-           Qb = (0, gH.d)(this, cH)[cH];
-         if (!Lb || !Qb) return void(null === bb || void 0 === bb || bb.resolve((0, gH.d)(this, yH)[yH] ? "trapped" : "SF"));
+         if (!(0, TU.c)(this, GU)[GU]) return;
+         "read" === (0, TU.c)(this, Ub)[Ub].beforeRecorderStep() && (0, TU.c)(this, wb)[wb]();
+         const xx = (0, TU.c)(this, rU)[rU];
+         (0, TU.c)(this, rU)[rU] = null;
+         const px = (0, TU.c)(this, GU)[GU],
+           gx = (0, TU.c)(this, SU)[SU];
+         if (!px || !gx) return void(null === xx || void 0 === xx || xx.resolve((0, TU.c)(this, uU)[uU] ? "trapped" : "gs"));
```

#### 653. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6351` → after: `L6310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6310) · [Before (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6351)

```diff
-         } = this.deps, Vb = Yb.tfb(2);
+         } = this.deps, Px = Zx.dFx(2);
```

#### 654. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6356-L6357` → after: `L6315-L6316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6315-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6315-L6316) · [Before (L6356-L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6356-L6357)

```diff
-           const bb = (0, gH.d)(this, xS)[xS]();
-           mb = null !== (Fb = bb[Vb >>> 2]) && void 0 !== Fb ? Fb : 0, Ab = null !== (wb = bb[1 + (Vb >>> 2)]) && void 0 !== wb ? wb : 0
+           const xx = (0, TU.c)(this, nb)[nb]();
+           zx = null !== (sx = xx[Px >>> 2]) && void 0 !== sx ? sx : 0, kx = null !== (ax = xx[1 + (Px >>> 2)]) && void 0 !== ax ? ax : 0
```

#### 655. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6362` → after: `L6321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6321) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6362)

```diff
-             0 !== bb && (0, gH.d)(this, zS)[zS](Qb).set((0, gH.d)(this, sS)[sS]().subarray(mb, mb + Ab), bb)
+             0 !== xx && (0, TU.c)(this, ob)[ob](gx).set((0, TU.c)(this, hb)[hb]().subarray(zx, zx + kx), xx)
```

#### 656. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6364` → after: `L6323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6323) · [Before (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6364)

```diff
-           Hb = Lb.step(), Sb = Lb.bAb(), rb = Lb.LAb(), fb = Lb.QAb()
+           Ux = px.step(), bx = px.Xfx(), Fx = px.yfx(), fx = px.Dfx()
```

#### 657. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6366` → after: `L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6325) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6366)

```diff
-           if (!(0, gH.d)(this, eS)[eS](Xb)) throw null === bb || void 0 === bb || bb.resolve("SF"), Xb;
+           if (!(0, TU.c)(this, Hb)[Hb](wx)) throw null === xx || void 0 === xx || xx.resolve("gs"), wx;
```

#### 658. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6370-L6371` → after: `L6329-L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6329-L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6329-L6330) · [Before (L6370-L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6370-L6371)

```diff
-           const bb = Yb.Bfb(2, Hb);
-           0 !== bb && (0, gH.d)(this, sS)[sS]().set((0, gH.d)(this, zS)[zS](Qb).subarray(Sb, Sb + Hb), bb)
+           const xx = Zx.cFx(2, Ux);
+           0 !== xx && (0, TU.c)(this, hb)[hb]().set((0, TU.c)(this, ob)[ob](gx).subarray(bx, bx + Ux), xx)
```

#### 659. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6374` → after: `L6333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6333) · [Before (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6374)

```diff
-           (0, gH.d)(this, bS)[bS] = [];
+           (0, TU.c)(this, pb)[pb] = [];
```

#### 660. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6378` → after: `L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6337) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6378)

```diff
-             throw null === bb || void 0 === bb || bb.resolve("SF"), Xb
+             throw null === xx || void 0 === xx || xx.resolve("gs"), wx
```

#### 661. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6380-L6382` → after: `L6339-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6339-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6339-L6341) · [Before (L6380-L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6380-L6382)

```diff
-             const bb = (0, gH.d)(this, bS)[bS];
-             (0, gH.d)(this, bS)[bS] = null;
-             for (const [Lb, Qb] of bb)(0, gH.d)(this, aS)[aS](Lb, Qb)
+             const xx = (0, TU.c)(this, pb)[pb];
+             (0, TU.c)(this, pb)[pb] = null;
+             for (const [px, gx] of xx)(0, TU.c)(this, db)[db](px, gx)
```

#### 662. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6385-L6386` → after: `L6344-L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6344-L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6344-L6345) · [Before (L6385-L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6385-L6386)

```diff
-         if (!(0, gH.d)(this, rS)[rS]() && !(0, gH.d)(this, fS)[fS]()) return (0, gH.d)(this, lS)[lS](), void(null === bb || void 0 === bb || bb.resolve("SF"));
-         null === bb || void 0 === bb || bb.resolve((0, gH.d)(this, iS)[iS]())
+         if (!(0, TU.c)(this, fb)[fb]() && !(0, TU.c)(this, zb)[zb]()) return (0, TU.c)(this, Yb)[Yb](), void(null === xx || void 0 === xx || xx.resolve("gs"));
+         null === xx || void 0 === xx || xx.resolve((0, TU.c)(this, vb)[vb]())
```

#### 663. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6389` → after: `L6348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6348) · [Before (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6389)

```diff
-         (0, gH.d)(this, WH)[WH] = !0, (0, gH.d)(this, lS)[lS]()
+         (0, TU.c)(this, iU)[iU] = !0, (0, TU.c)(this, Yb)[Yb]()
```

#### 664. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6394` → after: `L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6353) · [Before (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6394)

```diff
-       (0, gH.d)(this, aS)[aS](wb.Wc.Session, function(bb) {
+       (0, TU.c)(this, db)[db](ax.Xc.Session, function(xx) {
```

#### 665. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6416` → after: `L6375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6375) · [Before (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6416)

```diff
-       return null !== (bb = null === (Lb = (0, gH.d)(this, vH)[vH]) || void 0 === Lb ? void 0 : Lb.on) && void 0 !== bb && bb
+       return null !== (xx = null === (px = (0, TU.c)(this, RU)[RU]) || void 0 === px ? void 0 : px.on) && void 0 !== xx && xx
```

#### 666. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6420` → after: `L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6379) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6420)

```diff
-       const bb = (0, gH.d)(this, uH)[uH];
+       const xx = (0, TU.c)(this, GU)[GU];
```

#### 667. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6425` → after: `L6384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6384) · [Before (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6425)

```diff
-         if (!(0, gH.d)(this, eS)[eS](Qb)) throw Qb
+         if (!(0, TU.c)(this, Hb)[Hb](gx)) throw gx
```

#### 668. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6427` → after: `L6386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6386) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6427)

```diff
-       return Lb || (0, gH.d)(this, VS)[VS].active
+       return px || (0, TU.c)(this, Ub)[Ub].active
```

#### 669. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6430` → after: `L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6389) · [Before (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6430)

```diff
-       !(0, gH.d)(this, WH)[WH] && this.deps.allowed() ? await (0, gH.d)(this, AS)[AS]() : (0, gH.d)(this, dH)[dH] = null
+       !(0, TU.c)(this, iU)[iU] && this.deps.allowed() ? await (0, TU.c)(this, sb)[sb]() : (0, TU.c)(this, xb)[xb] = null
```

#### 670. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6434` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6393) · [Before (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6434)

```diff
-       return (0, gH.d)(this, yH)[yH] || (0, gH.d)(this, WH)[WH] ? Promise.resolve(!1) : (0, gH.d)(this, uH)[uH] ? Promise.resolve(!0) : ((0, gH.d)(this, UH)[UH] ??= (0, gH.d)(this, FS)[FS](), (0, gH.d)(this, UH)[UH])
+       return (0, TU.c)(this, uU)[uU] || (0, TU.c)(this, iU)[iU] ? Promise.resolve(!1) : (0, TU.c)(this, GU)[GU] ? Promise.resolve(!0) : ((0, TU.c)(this, mU)[mU] ??= (0, TU.c)(this, ab)[ab](), (0, TU.c)(this, mU)[mU])
```

#### 671. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6439` → after: `L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6398) · [Before (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6439)

```diff
-         return bb = await (0, gH.d)(this, GS)[GS](), bb
+         return xx = await (0, TU.c)(this, lb)[lb](), xx
```

#### 672. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6441` → after: `L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6400) · [Before (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6441)

```diff
-         bb || ((0, gH.d)(this, dH)[dH] = null), (0, gH.d)(this, UH)[UH] = null
+         xx || ((0, TU.c)(this, xb)[xb] = null), (0, TU.c)(this, mU)[mU] = null
```

#### 673. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6446-L6447` → after: `L6405-L6406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6405-L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6405-L6406) · [Before (L6446-L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6446-L6447)

```diff
-       if (!(0, gH.d)(this, uH)[uH]) return Promise.resolve((0, gH.d)(this, yH)[yH] ? "trapped" : "SF");
-       if (!(0, gH.d)(this, DH)[DH]) {
+       if (!(0, TU.c)(this, GU)[GU]) return Promise.resolve((0, TU.c)(this, uU)[uU] ? "trapped" : "gs");
+       if (!(0, TU.c)(this, rU)[rU]) {
```

#### 674. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6452` → after: `L6411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6411) · [Before (L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6452)

```diff
-         (0, gH.d)(this, DH)[DH] = {
+         (0, TU.c)(this, rU)[rU] = {
```

#### 675. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6457` → after: `L6416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6416) · [Before (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6457)

```diff
-       return (0, gH.d)(this, DH)[DH].promise
+       return (0, TU.c)(this, rU)[rU].promise
```

#### 676. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6461-L6462` → after: `L6420-L6421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6420-L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6420-L6421) · [Before (L6461-L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6461-L6462)

```diff
-       const Lb = (0, gH.d)(this, DH)[DH];
-       (0, gH.d)(this, DH)[DH] = null, null === Lb || void 0 === Lb || Lb.resolve(bb)
+       const px = (0, TU.c)(this, rU)[rU];
+       (0, TU.c)(this, rU)[rU] = null, null === px || void 0 === px || px.resolve(xx)
```

#### 677. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6465` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6424) · [Before (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6465)

```diff
-       let bb = (0, gH.d)(this, qH)[qH];
+       let xx = (0, TU.c)(this, MU)[MU];
```

#### 678. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6467` → after: `L6426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6426) · [Before (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6467)

```diff
-         const Lb = (0, gH.d)(this, ZH)[ZH];
+         const px = (0, TU.c)(this, EU)[EU];
```

#### 679. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6471` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6430) · [Before (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6471)

```diff
-           return Lb === (0, gH.d)(this, ZH)[ZH] && await (0, gH.d)(this, PS)[PS](Qb), !1
+           return px === (0, TU.c)(this, EU)[EU] && await (0, TU.c)(this, Lb)[Lb](gx), !1
```

#### 680. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6473` → after: `L6432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6432) · [Before (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6473)

```diff
-         if (Lb !== (0, gH.d)(this, ZH)[ZH]) return this.deps.unload(), !1;
+         if (px !== (0, TU.c)(this, EU)[EU]) return this.deps.unload(), !1;
```

#### 681. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6475` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6434) · [Before (L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6475)

```diff
-           Vb = (0, gH.d)(this, JS)[JS]((() => Yb.Dfb()));
+           Px = (0, TU.c)(this, Cb)[Cb]((() => Zx.TFx()));
```

#### 682. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6477-L6479` → after: `L6436-L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6436-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6436-L6438) · [Before (L6477-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6477-L6479)

```diff
-         const Hb = this.deps.core.Ufb();
-         if (Vb !== Hb) return await (0, gH.d)(this, PS)[PS](new Error(`recorder port version ${Vb}, the core's ${Hb}`)), !1;
-         (0, gH.d)(this, qH)[qH] = bb
+         const Ux = this.deps.core.CFx();
+         if (Px !== Ux) return await (0, TU.c)(this, Lb)[Lb](new Error(`recorder port version ${Px}, the core's ${Ux}`)), !1;
+         (0, TU.c)(this, MU)[MU] = xx
```

#### 683. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6483-L6486` → after: `L6442-L6445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6442-L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6442-L6445) · [Before (L6483-L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6483-L6486)

```diff
-         if (!(0, gH.d)(this, JS)[JS]((() => ((0, gH.d)(this, uH)[uH] = new Lb.YAb, (0, gH.d)(this, cH)[cH] = Lb.Rmb(), !0)))) return !1;
-         (0, gH.d)(this, kS)[kS]();
-         const bb = (0, gH.d)(this, dH)[dH];
-         return (0, gH.d)(this, dH)[dH] = null, bb && (0, gH.d)(this, aS)[aS](wb.Wc.Control, bb), (0, gH.d)(this, TS)[TS]()
+         if (!(0, TU.c)(this, Cb)[Cb]((() => ((0, TU.c)(this, GU)[GU] = new px.Jfx, (0, TU.c)(this, SU)[SU] = px.Bfx(), !0)))) return !1;
+         (0, TU.c)(this, cb)[cb]();
+         const xx = (0, TU.c)(this, xb)[xb];
+         return (0, TU.c)(this, xb)[xb] = null, xx && (0, TU.c)(this, db)[db](ax.Xc.Control, xx), (0, TU.c)(this, Ib)[Ib]()
```

#### 684. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6488` → after: `L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6447) · [Before (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6488)

```diff
-         return (0, gH.d)(this, lS)[lS](), await (0, gH.d)(this, PS)[PS](Qb), !1
+         return (0, TU.c)(this, Yb)[Yb](), await (0, TU.c)(this, Lb)[Lb](gx), !1
```

#### 685. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6493` → after: `L6452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6452) · [Before (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6493)

```diff
-       return this.deps.core.hfb(0), 1 === this.deps.core.hfb(1) || ((0, gH.d)(this, lS)[lS](), this.deps.failed(hH), !1)
+       return this.deps.core.vFx(0), 1 === this.deps.core.vFx(1) || ((0, TU.c)(this, Yb)[Yb](), this.deps.failed(tU), !1)
```

#### 686. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6497` → after: `L6456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6456) · [Before (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6497)

```diff
-       (0, gH.d)(this, vH)[vH] && (0, gH.d)(this, aS)[aS](wb.Wc.Prefs, IH((0, gH.d)(this, vH)[vH].on, (0, gH.d)(this, vH)[vH].seconds)), (0, gH.d)(this, RH)[RH] && (0, gH.d)(this, HS)[HS]((0, gH.d)(this, RH)[RH])
+       (0, TU.c)(this, RU)[RU] && (0, TU.c)(this, db)[db](ax.Xc.Prefs, JU((0, TU.c)(this, RU)[RU].on, (0, TU.c)(this, RU)[RU].seconds)), (0, TU.c)(this, AU)[AU] && (0, TU.c)(this, bb)[bb]((0, TU.c)(this, AU)[AU])
```

#### 687. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6505` → after: `L6464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6464) · [Before (L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6505)

```diff
-           return null !== (bb = null === (Lb = (0, gH.d)(this, vH)[vH]) || void 0 === Lb ? void 0 : Lb.seconds) && void 0 !== bb ? bb : 0
+           return null !== (xx = null === (px = (0, TU.c)(this, RU)[RU]) || void 0 === px ? void 0 : px.seconds) && void 0 !== xx ? xx : 0
```

#### 688. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6507-L6510` → after: `L6466-L6469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6466-L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6466-L6469) · [Before (L6507-L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6507-L6510)

```diff
-         trapped: () => (0, gH.d)(this, yH)[yH],
-         busy: () => (0, gH.d)(this, fS)[fS](),
-         loadInFlight: () => (0, gH.d)(this, UH)[UH],
-         lG: () => (0, gH.d)(this, WH)[WH],
+         trapped: () => (0, TU.c)(this, uU)[uU],
+         busy: () => (0, TU.c)(this, zb)[zb](),
+         loadInFlight: () => (0, TU.c)(this, mU)[mU],
+         DN: () => (0, TU.c)(this, iU)[iU],
```

#### 689. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6512` → after: `L6471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6471) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6512)

```diff
-           (0, gH.d)(this, lS)[lS]()
+           (0, TU.c)(this, Yb)[Yb]()
```

#### 690. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6514` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6473) · [Before (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6514)

```diff
-         load: () => (0, gH.d)(this, AS)[AS]()
+         load: () => (0, TU.c)(this, sb)[sb]()
```

#### 691. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6519-L6520` → after: `L6478-L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6478-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6478-L6479) · [Before (L6519-L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6519-L6520)

```diff
-       (0, gH.d)(this, bS)[bS] ? (0, gH.d)(this, bS)[bS].push([bb, Lb]): (0, gH.d)(this, gS)[gS](((Qb, Yb) => {
-         const Vb = Qb.dmb(Lb.length);
+       (0, TU.c)(this, pb)[pb] ? (0, TU.c)(this, pb)[pb].push([xx, px]): (0, TU.c)(this, Tb)[Tb](((gx, Zx) => {
+         const Px = gx.efx(px.length);
```

#### 692. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6526` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6485) · [Before (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6526)

```diff
-       (0, gH.d)(this, ZH)[ZH]++, (0, gH.d)(this, XS)[XS]("SF"), (0, gH.d)(this, VS)[VS].stop(), this.deps.core.hfb(0), (0, gH.d)(this, NS)[NS](), (0, gH.d)(this, yH)[yH] || ((0, gH.d)(this, qH)[qH] = null, this.deps.unload())
+       (0, TU.c)(this, EU)[EU]++, (0, TU.c)(this, Nb)[Nb]("gs"), (0, TU.c)(this, Ub)[Ub].stop(), this.deps.core.vFx(0), (0, TU.c)(this, qb)[qb](), (0, TU.c)(this, uU)[uU] || ((0, TU.c)(this, MU)[MU] = null, this.deps.unload())
```

#### 693. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6530` → after: `L6489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6489) · [Before (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6530)

```diff
-       (0, gH.d)(this, gS)[gS]((bb => {
+       (0, TU.c)(this, Tb)[Tb]((xx => {
```

#### 694. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6532` → after: `L6491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6491) · [Before (L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6532)

```diff
-       })), (0, gH.d)(this, uH)[uH] = null, (0, gH.d)(this, cH)[cH] = null, (0, gH.d)(this, YS)[YS] = null
+       })), (0, TU.c)(this, GU)[GU] = null, (0, TU.c)(this, SU)[SU] = null, (0, TU.c)(this, Pb)[Pb] = null
```

#### 695. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6538` → after: `L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6497) · [Before (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6538)

```diff
-       return (null === (bb = (0, gH.d)(this, LS)[LS]) || void 0 === bb ? void 0 : bb.buffer) !== Lb && ((0, gH.d)(this, LS)[LS] = new Uint8Array(Lb)), (0, gH.d)(this, LS)[LS]
+       return (null === (xx = (0, TU.c)(this, gb)[gb]) || void 0 === xx ? void 0 : xx.buffer) !== px && ((0, TU.c)(this, gb)[gb] = new Uint8Array(px)), (0, TU.c)(this, gb)[gb]
```

#### 696. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6544` → after: `L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6503) · [Before (L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6544)

```diff
-       return (null === (bb = (0, gH.d)(this, QS)[QS]) || void 0 === bb ? void 0 : bb.buffer) !== Lb && ((0, gH.d)(this, QS)[QS] = new Uint32Array(Lb, 0, Lb.byteLength >>> 2)), (0, gH.d)(this, QS)[QS]
+       return (null === (xx = (0, TU.c)(this, Zb)[Zb]) || void 0 === xx ? void 0 : xx.buffer) !== px && ((0, TU.c)(this, Zb)[Zb] = new Uint32Array(px, 0, px.byteLength >>> 2)), (0, TU.c)(this, Zb)[Zb]
```

#### 697. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6550` → after: `L6509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6509) · [Before (L6550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6550)

```diff
-       return (null === (Lb = (0, gH.d)(this, YS)[YS]) || void 0 === Lb ? void 0 : Lb.buffer) !== Qb && ((0, gH.d)(this, YS)[YS] = new Uint8Array(Qb)), (0, gH.d)(this, YS)[YS]
+       return (null === (px = (0, TU.c)(this, Pb)[Pb]) || void 0 === px ? void 0 : px.buffer) !== gx && ((0, TU.c)(this, Pb)[Pb] = new Uint8Array(gx)), (0, TU.c)(this, Pb)[Pb]
```

#### 698. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6559-L6561` → after: `L6518-L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6518-L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6518-L6520) · [Before (L6559-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6559-L6561)

```diff
-       const Lb = (0, gH.d)(this, uH)[uH],
-         Qb = (0, gH.d)(this, cH)[cH];
-       if (Lb && Qb) return (0, gH.d)(this, JS)[JS]((() => bb(Lb, Qb)))
+       const px = (0, TU.c)(this, GU)[GU],
+         gx = (0, TU.c)(this, SU)[SU];
+       if (px && gx) return (0, TU.c)(this, Cb)[Cb]((() => xx(px, gx)))
```

#### 699. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6565` → after: `L6524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6524) · [Before (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6565)

```diff
-       if (!(0, gH.d)(this, yH)[yH]) try {
+       if (!(0, TU.c)(this, uU)[uU]) try {
```

#### 700. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6568` → after: `L6527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6527) · [Before (L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6568)

```diff
-         if (!(0, gH.d)(this, eS)[eS](Lb)) throw Lb;
+         if (!(0, TU.c)(this, Hb)[Hb](px)) throw px;
```

#### 701. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6574` → after: `L6533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6533) · [Before (L6574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6574)

```diff
-       return bb instanceof WebAssembly.RuntimeError && ((0, gH.d)(this, yH)[yH] = !0, (0, gH.d)(this, uH)[uH] = null, (0, gH.d)(this, cH)[cH] = null, (0, gH.d)(this, YS)[YS] = null, (0, gH.d)(this, qH)[qH] = null, (0, gH.d)(this, dH)[dH] = null, (0, gH.d)(this, XS)[XS]("trapped") … [truncated]
+       return xx instanceof WebAssembly.RuntimeError && ((0, TU.c)(this, uU)[uU] = !0, (0, TU.c)(this, GU)[GU] = null, (0, TU.c)(this, SU)[SU] = null, (0, TU.c)(this, Pb)[Pb] = null, (0, TU.c)(this, MU)[MU] = null, (0, TU.c)(this, xb)[xb] = null, (0, TU.c)(this, Nb)[Nb]("trapped") … [truncated]
```

#### 702. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6576` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6535) · [Before (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6576)

```diff
-     var br = Qb(42343);
+     var pF = gx(42376);
```

#### 703. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6578` → after: `L6537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6537) · [Before (L6578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6578)

```diff
-       ["skyblock", () => Qb.e(66).then((() => Qb(42339)))]
+       ["skyblock", () => gx.e(66).then((() => gx(42374)))]
```

#### 704. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6585` → after: `L6544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6544) · [Before (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6585)

```diff
-         if (!Lb) throw new Error(`${bb}'s replay hook module registered no hook`);
+         if (!px) throw new Error(`${xx}'s replay hook module registered no hook`);
```

#### 705. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6665-L6683` → after: `L6624-L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6624-L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6624-L6642) · [Before (L6665-L6683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6665-L6683)

```diff
-     var Vr = (0, JH.b)("bindings"),
-       Hr = (0, JH.b)("module"),
-       Sr = (0, JH.b)("memory"),
-       rr = (0, JH.b)("trapped"),
-       fr = (0, JH.b)("generation"),
-       mr = (0, JH.b)("loading"),
-       Ar = (0, JH.b)("lend"),
-       Fr = (0, JH.b)("givenUp"),
-       wr = (0, JH.b)("afterSave"),
-       Xr = (0, JH.b)("opens"),
-       Gr = (0, JH.b)("saveAskedAt"),
-       Tr = (0, JH.b)("unload"),
-       kr = (0, JH.b)("dropModule"),
-       ir = (0, JH.b)("loadFailed"),
-       ar = (0, JH.b)("saveReadsBody"),
-       lr = (0, JH.b)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var UF = (0, CU.e)("bindings"),
+       bF = (0, CU.e)("module"),
+       FF = (0, CU.e)("memory"),
+       fF = (0, CU.e)("trapped"),
+       zF = (0, CU.e)("generation"),
+       kF = (0, CU.e)("loading"),
+       sF = (0, CU.e)("lend"),
+       aF = (0, CU.e)("givenUp"),
+       wF = (0, CU.e)("afterSave"),
+       NF = (0, CU.e)("opens"),
+       lF = (0, CU.e)("saveAskedAt"),
+       IF = (0, CU.e)("unload"),
+       cF = (0, CU.e)("dropModule"),
+       vF = (0, CU.e)("loadFailed"),
+       dF = (0, CU.e)("saveReadsBody"),
+       YF = (0, CU.e)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 706. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6739` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6698) · [Before (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6739)

```diff
-         return null !== (0, gH.d)(this, Hr)[Hr] && null === (0, gH.d)(this, wr)[wr]
+         return null !== (0, TU.c)(this, bF)[bF] && null === (0, TU.c)(this, wF)[wF]
```

#### 707. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6742-L6743` → after: `L6701-L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6701-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6701-L6702) · [Before (L6742-L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6742-L6743)

```diff
-         if ((0, gH.d)(this, rr)[rr]) return wb.ld.ModuleTrap;
-         let Qb = (0, gH.d)(this, Vr)[Vr];
+         if ((0, TU.c)(this, fF)[fF]) return ax.ed.ModuleTrap;
+         let gx = (0, TU.c)(this, UF)[UF];
```

#### 708. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6745-L6746` → after: `L6704-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6704-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6704-L6705) · [Before (L6745-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6745-L6746)

```diff
-           const bb = (0, gH.d)(this, fr)[fr];
-           (0, gH.d)(this, mr)[mr]++;
+           const xx = (0, TU.c)(this, zF)[zF];
+           (0, TU.c)(this, kF)[kF]++;
```

#### 709. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6750` → after: `L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6709) · [Before (L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6750)

```diff
-             return (0, gH.d)(this, mr)[mr]--, bb !== (0, gH.d)(this, fr)[fr] ? "stopped" : (0, gH.d)(this, ir)[ir](Vb, Lb)
+             return (0, TU.c)(this, kF)[kF]--, xx !== (0, TU.c)(this, zF)[zF] ? "stopped" : (0, TU.c)(this, vF)[vF](Px, px)
```

#### 710. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6752-L6759` → after: `L6711-L6718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6711-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6711-L6718) · [Before (L6752-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6752-L6759)

```diff
-           if ((0, gH.d)(this, mr)[mr]--, bb !== (0, gH.d)(this, fr)[fr]) return (0, gH.d)(this, Vr)[Vr] || 0 !== (0, gH.d)(this, mr)[mr] || (0, gH.d)(this, rr)[rr] || this.deps.unload(), "stopped";
-           if ((0, gH.d)(this, rr)[rr]) return wb.ld.ModuleTrap;
-           const Yb = Qb.Dfb(),
-             Hb = this.deps.core.Ufb();
-           if (Yb !== Hb) return (0, gH.d)(this, ir)[ir](new Error(`replay port version ${Yb}, the core's ${Hb}`), Lb);
-           (0, gH.d)(this, Vr)[Vr] = Qb
-         }
-         if (!(0, gH.d)(this, Hr)[Hr]) {
+           if ((0, TU.c)(this, kF)[kF]--, xx !== (0, TU.c)(this, zF)[zF]) return (0, TU.c)(this, UF)[UF] || 0 !== (0, TU.c)(this, kF)[kF] || (0, TU.c)(this, fF)[fF] || this.deps.unload(), "stopped";
+           if ((0, TU.c)(this, fF)[fF]) return ax.ed.ModuleTrap;
+           const Zx = gx.TFx(),
+             Ux = this.deps.core.CFx();
+           if (Zx !== Ux) return (0, TU.c)(this, vF)[vF](new Error(`replay port version ${Zx}, the core's ${Ux}`), px);
+           (0, TU.c)(this, UF)[UF] = gx
+         }
+         if (!(0, TU.c)(this, bF)[bF]) {
```

#### 711. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6761-L6763` → after: `L6720-L6722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6720-L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6720-L6722) · [Before (L6761-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6761-L6763)

```diff
-           if (!(0, gH.d)(this, sr)[sr]((() => {
-               (0, gH.d)(this, Hr)[Hr] = new bb.VAb, (0, gH.d)(this, Sr)[Sr] = bb.HAb()
-             }))) return wb.ld.ModuleTrap
+           if (!(0, TU.c)(this, hF)[hF]((() => {
+               (0, TU.c)(this, bF)[bF] = new xx.Qfx, (0, TU.c)(this, FF)[FF] = xx.Kfx()
+             }))) return ax.ed.ModuleTrap
```

#### 712. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6766-L6767` → after: `L6725-L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6725-L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6725-L6726) · [Before (L6766-L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6766-L6767)

```diff
-         return (0, gH.d)(this, Nr)[Nr](((Lb, Qb) => {
-           null !== (0, gH.d)(this, wr)[wr] && Lb.step(0, 0);
+         return (0, TU.c)(this, qF)[qF](((px, gx) => {
+           null !== (0, TU.c)(this, wF)[wF] && px.step(0, 0);
```
