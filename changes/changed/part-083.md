# Changed — Bundle Modifications Report (Part 083 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `83 / 235` (**430** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 082](part-082.md) · [Part 084 →](part-084.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (1242 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 832. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6792-L6795` → after: `L6792-L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6792-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6792-L6795) · [Before (L6792-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6792-L6795)

```diff
-   const KF = (0, eF.gb)(FF);
-   if (!KF || KF.diffuseTexture && (0, To.i)(FF)) return null;
-   const sF = null === (cF = (0, eF.C)(KF, fF.h.name)) || void 0 === cF ? void 0 : cF.state,
-     AF = null === (IF = (0, eF.C)(KF, rb.c.name)) || void 0 === IF ? void 0 : IF.state,
+   const Ps = (0, cs.eb)(ss);
+   if (!Ps || Ps.diffuseTexture && (0, nF.j)(ss)) return null;
+   const as = null === (Ms = (0, cs.x)(Ps, Ws.l.name)) || void 0 === Ms ? void 0 : Ms.state,
+     Ys = null === (qs = (0, cs.x)(Ps, vv.b.name)) || void 0 === qs ? void 0 : qs.state,
```

#### 833. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6797` → after: `L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6797) · [Before (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6797)

```diff
-   return function(FF, cF, IF, KF, sF) {
+   return function(ss, Ms, qs, Ps, as) {
```

#### 834. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6800-L6801` → after: `L6800-L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6800-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6800-L6801) · [Before (L6800-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6800-L6801)

```diff
-     sF.set(FF.diffuseColor, iF.diffuse), sF[iF.diffuse + 3] = FF.alpha, sF.set(FF.ambientColor, iF.ambientAndCutoff), sF[iF.ambientAndCutoff + 3] = FF.alphaCutOff, sF.set(FF.emissiveColor, iF.emissiveAndLevel), sF[iF.emissiveAndLevel + 3] = null !== (AF = null === (uF = FF.diffus … [truncated]
-   }(KF, sF, AF, (0, To.l)(FF), uF), {
+     as.set(ss.diffuseColor, gs.diffuse), as[gs.diffuse + 3] = ss.alpha, as.set(ss.ambientColor, gs.ambientAndCutoff), as[gs.ambientAndCutoff + 3] = ss.alphaCutOff, as.set(ss.emissiveColor, gs.emissiveAndLevel), as[gs.emissiveAndLevel + 3] = null !== (Ys = null === (bs = ss.diffus … [truncated]
+   }(Ps, as, Ys, (0, nF.r)(ss), bs), {
```

#### 835. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6803-L6807` → after: `L6803-L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6803-L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6803-L6807) · [Before (L6803-L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6803-L6807)

```diff
-     atlas: sF,
-     texture: sF ? "atlas" : KF.diffuseTexture ? "single" : "none",
-     animated: sF ? !!sF.animDataPerTex : !!AF,
-     liquid: (0, To.j)(FF),
-     customRenderMat: (0, To.i)(FF),
+     atlas: as,
+     texture: as ? "atlas" : Ps.diffuseTexture ? "single" : "none",
+     animated: as ? !!as.animDataPerTex : !!Ys,
+     liquid: (0, nF.n)(ss),
+     customRenderMat: (0, nF.j)(ss),
```

#### 836. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6811` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6811) · [Before (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6811)

```diff
- var yo = IF(4557);
+ var kF = qs(4575);
```

#### 837. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6826` → after: `L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6826) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6826)

```diff
-     this.arena = FF, this.xB = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.xB = new Ko(cF);
+     this.arena = ss, this.GJ = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.GJ = new MF(Ms);
```

#### 838. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6831` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6831) · [Before (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6831)

```diff
-     return this.xB.capacity
+     return this.GJ.capacity
```

#### 839. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6864-L6866` → after: `L6864-L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6864-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6864-L6866) · [Before (L6864-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6864-L6866)

```diff
-     for (const sF of this.backings) {
-       const AF = (sF.units - FF.start) * KF;
-       AF > 0 && IF.queue.writeBuffer(sF.buffer, FF.start * KF, cF, 0, Math.min(cF.byteLength, AF))
+     for (const as of this.backings) {
+       const Ys = (as.units - ss.start) * Ps;
+       Ys > 0 && qs.queue.writeBuffer(as.buffer, ss.start * Ps, Ms, 0, Math.min(Ms.byteLength, Ys))
```

#### 840. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6873` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6873) · [Before (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6873)

```diff
-       verticesPerUnit: sF
+       verticesPerUnit: as
```

#### 841. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6877` → after: `L6877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6877) · [Before (L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6877)

```diff
-     } = this.arena.twinLight(cF, Math.min(cF.length, FF.length * sF));
+     } = this.arena.twinLight(Ms, Math.min(Ms.length, ss.length * as));
```

#### 842. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6880` → after: `L6880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6880) · [Before (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6880)

```diff
-       const cF = (iF.units - FF.start) * sF;
+       const Ms = (gs.units - ss.start) * as;
```

#### 843. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6890-L6891` → after: `L6890-L6891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6890-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6890-L6891) · [Before (L6890-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6890-L6891)

```diff
-     } = this.arena, sF = this.backings[this.backings.length - 1], AF = new Ho(FF), uF = cF.createCommandEncoder({
-       label: `${KF}-grow`
+     } = this.arena, as = this.backings[this.backings.length - 1], Ys = new xF(ss), bs = Ms.createCommandEncoder({
+       label: `${Ps}-grow`
```

#### 844. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6893` → after: `L6893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6893) · [Before (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6893)

```diff
-     AF.buffer = this.createBuffer(AF, !1), uF.copyBufferToBuffer(sF.buffer, 0, AF.buffer, 0, sF.units * IF), sF.twin && (AF.twin = this.createBuffer(AF, !0), uF.copyBufferToBuffer(sF.twin, 0, AF.twin, 0, sF.units * this.arena.twinUnitBytes)), cF.queue.submit([uF.finish()]), this. … [truncated]
+     Ys.buffer = this.createBuffer(Ys, !1), bs.copyBufferToBuffer(as.buffer, 0, Ys.buffer, 0, as.units * qs), as.twin && (Ys.twin = this.createBuffer(Ys, !0), bs.copyBufferToBuffer(as.twin, 0, Ys.twin, 0, as.units * this.arena.twinUnitBytes)), Ms.queue.submit([bs.finish()]), this. … [truncated]
```

#### 845. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6909` → after: `L6909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6909) · [Before (L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6909)

```diff
-       twinUnitBytes: sF,
+       twinUnitBytes: as,
```

#### 846. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6915-L6916` → after: `L6915-L6916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6915-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6915-L6916) · [Before (L6915-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6915-L6916)

```diff
-       label: cF ? `${uF}-light` : uF,
-       size: FF.units * (cF ? sF : KF),
+       label: Ms ? `${bs}-light` : bs,
+       size: ss.units * (Ms ? as : Ps),
```

#### 847. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6922` → after: `L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6922) · [Before (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6922)

```diff
-       this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${uF} buffer, taken as failed: ${String(IF)}`), this.settle(FF, cF, !1, !1)
+       this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${bs} buffer, taken as failed: ${String(qs)}`), this.settle(ss, Ms, !1, !1)
```

#### 848. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6926-L6927` → after: `L6926-L6927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6926-L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6926-L6927) · [Before (L6926-L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6926-L6927)

```diff
-     const sF = this.backings.indexOf(FF);
-     if (!(this.dropped || sF < 0)) {
+     const as = this.backings.indexOf(ss);
+     if (!(this.dropped || as < 0)) {
```

#### 849. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6929-L6931` → after: `L6929-L6931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6929-L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6929-L6931) · [Before (L6929-L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6929-L6931)

```diff
-         if (KF && this.arena.ranOutOfMemory(FF.units, FF.units * (cF ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === sF) return void this.drop();
-         for (const FF of this.backings.splice(sF)) FF.destroy();
-         return this.xB.truncate(this.backings[sF - 1].units), this.growable = !1, void this.promote()
+         if (Ps && this.arena.ranOutOfMemory(ss.units, ss.units * (Ms ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === as) return void this.drop();
+         for (const ss of this.backings.splice(as)) ss.destroy();
+         return this.GJ.truncate(this.backings[as - 1].units), this.growable = !1, void this.promote()
```

#### 850. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6953` → after: `L6953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6953) · [Before (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6953)

```diff
-       verticesPerUnit: sF = 1,
+       verticesPerUnit: as = 1,
```

#### 851. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6956-L6957` → after: `L6956-L6957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6956-L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6956-L6957) · [Before (L6956-L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6956-L6957)

```diff
-     if (this.device = FF, this.unitBytes = cF, this.usage = IF, this.label = KF, this.pages = [], this.yG = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceili … [truncated]
-     this.verticesPerUnit = sF, this.twinUsage = AF, this.twinValueBytes = sF > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * sF
+     if (this.device = ss, this.unitBytes = Ms, this.usage = qs, this.label = Ps, this.pages = [], this.XX = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceili … [truncated]
+     this.verticesPerUnit = as, this.twinUsage = Ys, this.twinValueBytes = as > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * as
```

#### 852. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6978-L6979` → after: `L6978-L6979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6978-L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6978-L6979) · [Before (L6978-L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6978-L6979)

```diff
-     for (const sF of this.pages) {
-       const cF = sF.xB.allocate(FF);
+     for (const as of this.pages) {
+       const Ms = as.GJ.allocate(ss);
```

#### 853. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6981` → after: `L6981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6981) · [Before (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6981)

```diff
-         page: sF,
+         page: as,
```

#### 854. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6991` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6991) · [Before (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6991)

```diff
-         start: cF.xB.allocate(FF),
+         start: Ms.GJ.allocate(ss),
```

#### 855. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6995` → after: `L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L6995) · [Before (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L6995)

```diff
-     cF && cF !== this.pages[0] && 0 === cF.xB.used && cF.drop();
+     Ms && Ms !== this.pages[0] && 0 === Ms.GJ.used && Ms.drop();
```

#### 856. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7000` → after: `L7000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7000) · [Before (L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7000)

```diff
-       start: KF.xB.allocate(FF),
+       start: Ps.GJ.allocate(ss),
```

#### 857. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7005` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7005) · [Before (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7005)

```diff
-     this.assertNotDrawing(), FF.page.xB.free(FF.start, FF.length), this.dropIfEmpty(FF.page)
+     this.assertNotDrawing(), ss.page.GJ.free(ss.start, ss.length), this.dropIfEmpty(ss.page)
```

#### 858. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7013` → after: `L7013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7013) · [Before (L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7013)

```diff
-         SG: !1
+         uz: !1
```

#### 859. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7016-L7018` → after: `L7016-L7018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7016-L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7016-L7018) · [Before (L7016-L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7016-L7018)

```diff
-     if (FF.page.xB.free(FF.start, FF.length), cF <= this.limit)
-       for (const sF of this.pages) {
-         const KF = sF.bindable(IF) ? sF.xB.allocate(cF, sF.usable) : -1;
+     if (ss.page.GJ.free(ss.start, ss.length), Ms <= this.limit)
+       for (const as of this.pages) {
+         const Ps = as.bindable(qs) ? as.GJ.allocate(Ms, as.usable) : -1;
```

#### 860. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7021` → after: `L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7021) · [Before (L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7021)

```diff
-             page: sF,
+             page: as,
```

#### 861. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7025` → after: `L7025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7025) · [Before (L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7025)

```diff
-           SG: !1
+           uz: !1
```

#### 862. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7028` → after: `L7028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7028) · [Before (L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7028)

```diff
-     FF.page.xB.take(FF.start, FF.length);
+     ss.page.GJ.take(ss.start, ss.length);
```

#### 863. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7032` → after: `L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7032) · [Before (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7032)

```diff
-       SG: !1
+       uz: !1
```

#### 864. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7035` → after: `L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7035) · [Before (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7035)

```diff
-       SG: !0
+       uz: !0
```

#### 865. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7039` → after: `L7039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7039) · [Before (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7039)

```diff
-     0 === FF.xB.used && FF !== this.pages[0] && FF !== this.pages[this.pages.length - 1] && FF.drop()
+     0 === ss.GJ.used && ss !== this.pages[0] && ss !== this.pages[this.pages.length - 1] && ss.drop()
```

#### 866. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7049` → after: `L7049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7049) · [Before (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7049)

```diff
-     this.warnOnce("outOfMemory", `out of GPU memory for a ${cF}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, FF), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, FF) / 2));
+     this.warnOnce("outOfMemory", `out of GPU memory for a ${Ms}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, ss), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, ss) / 2));
```

#### 867. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7063` → after: `L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7063) · [Before (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7063)

```diff
-     for (const sF of this.pages) FF += sF.capacity, cF += sF.xB.used, IF += sF.hasTwin ? sF.capacity * this.twinUnitBytes : 0, KF += sF.allocatedBytes;
+     for (const as of this.pages) ss += as.capacity, Ms += as.GJ.used, qs += as.hasTwin ? as.capacity * this.twinUnitBytes : 0, Ps += as.allocatedBytes;
```

#### 868. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7084` → after: `L7084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7084) · [Before (L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7084)

```diff
- function mo(FF, cF, IF, KF, sF) {
+ function AF(ss, Ms, qs, Ps, as) {
```

#### 869. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7086` → after: `L7086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7086) · [Before (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7086)

```diff
-   for (let uF = IF; uF < KF; uF += ho) FF.drawIndexed(6 * Math.min(ho, KF - uF), 1, 0, cF + 4 * uF, sF), AF++;
+   for (let bs = qs; bs < Ps; bs += lF) ss.drawIndexed(6 * Math.min(lF, Ps - bs), 1, 0, Ms + 4 * bs, as), Ys++;
```

#### 870. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7092-L7093` → after: `L7092-L7093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7092-L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7092-L7093) · [Before (L7092-L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7092-L7093)

```diff
-     const IF = DI.f.strideWithoutAtlas;
-     this.vertexArena = new Uo(FF, IF, GPUBufferUsage.VERTEX, `terrain-vertices-${IF}`), this.quadArena = new Uo(FF, Po.c, GPUBufferUsage.STORAGE, "terrain-quads", {
+     const qs = pq.g.strideWithoutAtlas;
+     this.vertexArena = new TF(ss, qs, GPUBufferUsage.VERTEX, `terrain-vertices-${qs}`), this.quadArena = new TF(ss, KF.c, GPUBufferUsage.STORAGE, "terrain-quads", {
```

#### 871. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7097` → after: `L7097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7097) · [Before (L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7097)

```diff
-     const KF = (0, LI.f)(new Uint16Array(98298), ho);
+     const Ps = (0, Hq.c)(new Uint16Array(98298), lF);
```

#### 872. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7107` → after: `L7107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7107) · [Before (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7107)

```diff
-   replace(FF, cF, IF, KF, sF) {
+   replace(ss, Ms, qs, Ps, as) {
```

#### 873. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7110` → after: `L7110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7110) · [Before (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7110)

```diff
-       iF = AF ? IF : KF,
+       gs = Ys ? qs : Ps,
```

#### 874. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7113` → after: `L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7113) · [Before (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7113)

```diff
-     if (bF && bF.page.arena === uF) oF = uF.reallocate(bF, iF, sF);
+     if (vs && vs.page.arena === bs) Fs = bs.reallocate(vs, gs, as);
```

#### 875. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7116` → after: `L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7116) · [Before (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7116)

```diff
-         cF = !!FF && !!bF && bF.page.draws(bF, sF) && !FF.page.draws(FF, sF);
+         Ms = !!ss && !!vs && vs.page.draws(vs, as) && !ss.page.draws(ss, as);
```

#### 876. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7119` → after: `L7119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7119) · [Before (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7119)

```diff
-         SG: cF
+         uz: Ms
```

#### 877. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7126` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7126) · [Before (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7126)

```diff
-     return rF.page.write(rF, GF), oF.SG ? rF : (FF.vertices = rF, FF.lit = !1, "placed")
+     return zs.page.write(zs, Xs), Fs.uz ? zs : (ss.vertices = zs, ss.lit = !1, "placed")
```

#### 878. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7132` → after: `L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7132) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7132)

```diff
-     IF && 0 !== cF.length && IF.page.live && (cF.length < FF.vertexCount ? IF.page.arena.warnOnce("shortLight", `a part's ${cF.length} light values are fewer than its ${FF.vertexCount} vertices, so its light is left as it was`) : (IF.page.writeLight(IF, cF), FF.lit = !0))
+     qs && 0 !== Ms.length && qs.page.live && (Ms.length < ss.vertexCount ? qs.page.arena.warnOnce("shortLight", `a part's ${Ms.length} light values are fewer than its ${ss.vertexCount} vertices, so its light is left as it was`) : (qs.page.writeLight(qs, Ms), ss.lit = !0))
```

#### 879. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7135` → after: `L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7135) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7135)

```diff
-     this.fullSky.length < cF && (this.fullSky = new Uint16Array(Math.max(cF, 4096)).fill(yo.g));
+     this.fullSky.length < Ms && (this.fullSky = new Uint16Array(Math.max(Ms, 4096)).fill(kF.f));
```

#### 880. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7161` → after: `L7161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7161) · [Before (L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7161)

```diff
-       sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cF.faceCount;
+       as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ms.faceCount;
```

#### 881. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7171` → after: `L7171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7171) · [Before (L7171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7171)

```diff
-     const rF = KF + sF;
+     const zs = Ps + as;
```

#### 882. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7195` → after: `L7195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7195) · [Before (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7195)

```diff
-     const sF = FF.createShaderModule({
+     const as = ss.createShaderModule({
```

#### 883. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7197` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7197) · [Before (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7197)

```diff
-       code: (AF = IF._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${AF?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(positio … [truncated]
+       code: (Ys = qs._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Ys?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(positio … [truncated]
```

#### 884. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7204` → after: `L7204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7204) · [Before (L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7204)

```diff
-         module: sF,
+         module: as,
```

#### 885. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7208` → after: `L7208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7208) · [Before (L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7208)

```diff
-         module: sF,
+         module: as,
```

#### 886. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7231` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7231) · [Before (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7231)

```diff
-     return null !== (FF = null === (cF = this.copy) || void 0 === cF ? void 0 : cF.view) && void 0 !== FF ? FF : null
+     return null !== (ss = null === (Ms = this.copy) || void 0 === Ms ? void 0 : Ms.view) && void 0 !== ss ? ss : null
```

#### 887. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7237-L7238` → after: `L7237-L7238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7237-L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7237-L7238) · [Before (L7237-L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7237-L7238)

```diff
-       sF = FF._transparentBindings,
-       AF = this.wanted && this.pipeline ? this.splitIndex(sF) : -1,
+       as = ss._transparentBindings,
+       Ys = this.wanted && this.pipeline ? this.splitIndex(as) : -1,
```

#### 888. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7245` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7245) · [Before (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7245)

```diff
-     if (oF += this.drawList(bF, cF, FF._directBindings, 0, FF._directBindings.length), oF += this.drawList(bF, cF, sF, 0, AF >= 0 ? AF : sF.length), bF.end(), AF < 0) return oF;
+     if (Fs += this.drawList(vs, Ms, ss._directBindings, 0, ss._directBindings.length), Fs += this.drawList(vs, Ms, as, 0, Ys >= 0 ? Ys : as.length), vs.end(), Ys < 0) return Fs;
```

#### 889. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7255` → after: `L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7255) · [Before (L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7255)

```diff
-       this.copyDepth(KF, FF), uF.loadOp = "load", rF.depthLoadOp = "load", kF && (rF.stencilLoadOp = "load"), bF = KF.beginRenderPass(FF._renderPassDescriptor), bF.setBindGroup(0, FF._sceneBG), oF += this.drawList(bF, cF, sF, AF, sF.length), bF.end()
+       this.copyDepth(Ps, ss), bs.loadOp = "load", zs.depthLoadOp = "load", ds && (zs.stencilLoadOp = "load"), vs = Ps.beginRenderPass(ss._renderPassDescriptor), vs.setBindGroup(0, ss._sceneBG), Fs += this.drawList(vs, Ms, as, Ys, as.length), vs.end()
```

#### 890. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7266` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7266) · [Before (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7266)

```diff
-   drawList(FF, cF, IF, KF, sF) {
+   drawList(ss, Ms, qs, Ps, as) {
```

#### 891. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7269` → after: `L7269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7269) · [Before (L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7269)

```diff
-     for (let iF = KF; iF < sF; iF++) {
+     for (let gs = Ps; gs < as; gs++) {
```

#### 892. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7271-L7272` → after: `L7271-L7272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7271-L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7271-L7272) · [Before (L7271-L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7271-L7272)

```diff
-         sF = KF.renderable.mesh;
-       sF && !1 === sF.visible || (KF.pipeline !== AF && (FF.setPipeline(KF.pipeline), AF = KF.pipeline), uF += KF.draw(FF, cF))
+         as = Ps.renderable.mesh;
+       as && !1 === as.visible || (Ps.pipeline !== Ys && (ss.setPipeline(Ps.pipeline), Ys = Ps.pipeline), bs += Ps.draw(ss, Ms))
```

#### 893. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7278-L7279` → after: `L7278-L7279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7278-L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7278-L7279) · [Before (L7278-L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7278-L7279)

```diff
-     const sF = (null !== (IF = cF._config.depth) && void 0 !== IF ? IF : cF._config.rt)._depthTexture,
-       AF = (null === (KF = this.copy) || void 0 === KF ? void 0 : KF.source) === sF ? this.copy : this.remakeCopy(sF),
+     const as = (null !== (qs = Ms._config.depth) && void 0 !== qs ? qs : Ms._config.rt)._depthTexture,
+       Ys = (null === (Ps = this.copy) || void 0 === Ps ? void 0 : Ps.source) === as ? this.copy : this.remakeCopy(as),
```

#### 894. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7285` → after: `L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7285) · [Before (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7285)

```diff
-     this.retired = null !== (cF = null === (IF = this.copy) || void 0 === IF ? void 0 : IF.texture) && void 0 !== cF ? cF : null;
+     this.retired = null !== (Ms = null === (qs = this.copy) || void 0 === qs ? void 0 : qs.texture) && void 0 !== Ms ? Ms : null;
```

#### 895. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7292` → after: `L7292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7292) · [Before (L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7292)

```diff
-       sF = KF.createView(),
+       as = Ps.createView(),
```

#### 896. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7311` → after: `L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7311) · [Before (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7311)

```diff
-           view: sF,
+           view: as,
```

#### 897. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7320` → after: `L7320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7320) · [Before (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7320)

```diff
-       view: sF,
+       view: as,
```

#### 898. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7359` → after: `L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7359) · [Before (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7359)

```diff
-     const sF = FF.createBindGroupLayout({
+     const as = ss.createBindGroupLayout({
```

#### 899. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7365` → after: `L7365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7365) · [Before (L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7365)

```diff
-       layout: sF,
+       layout: as,
```

#### 900. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7370` → after: `L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7370) · [Before (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7370)

```diff
-       code: (uF = this.edge, `${(0,Tc.K)()}${OK({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforw … [truncated]
+       code: (bs = this.edge, `${(0,LM.C)()}${yP({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforw … [truncated]
```

#### 901. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7376` → after: `L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7376) · [Before (L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7376)

```diff
-         bindGroupLayouts: [this.layout, sF, sF, xi(FF, {
+         bindGroupLayouts: [this.layout, as, as, pg(ss, {
```

#### 902. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7412` → after: `L7412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7412) · [Before (L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7412)

```diff
-     return null !== (FF = null === (cF = this.targets) || void 0 === cF ? void 0 : cF.maskView) && void 0 !== FF ? FF : null
+     return null !== (ss = null === (Ms = this.targets) || void 0 === Ms ? void 0 : Ms.maskView) && void 0 !== ss ? ss : null
```

#### 903. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7421` → after: `L7421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7421) · [Before (L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7421)

```diff
-         sF = 1 / KF[0],
+         as = 1 / Ps[0],
```

#### 904. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7424` → after: `L7424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7424) · [Before (L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7424)

```diff
-       cF[0] = FF.eye[0], cF[1] = FF.eye[1], cF[2] = FF.eye[2], cF[3] = 2 ** -23 / uF, cF[4] = IF[0] * sF, cF[5] = IF[1] * sF, cF[6] = IF[2] * sF, cF[7] = uF, cF[8] = IF[4] * AF, cF[9] = IF[5] * AF, cF[10] = IF[6] * AF, cF[11] = FF.near / (FF.far - FF.near), cF[12] = IF[8], cF[13] … [truncated]
+       Ms[0] = ss.eye[0], Ms[1] = ss.eye[1], Ms[2] = ss.eye[2], Ms[3] = 2 ** -23 / bs, Ms[4] = qs[0] * as, Ms[5] = qs[1] * as, Ms[6] = qs[2] * as, Ms[7] = bs, Ms[8] = qs[4] * Ys, Ms[9] = qs[5] * Ys, Ms[10] = qs[6] * Ys, Ms[11] = ss.near / (ss.far - ss.near), Ms[12] = qs[8], Ms[13] … [truncated]
```

#### 905. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7430` → after: `L7430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7430) · [Before (L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7430)

```diff
-       sF = pc(cF),
+       as = WM(Ms),
```

#### 906. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7433` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7433) · [Before (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7433)

```diff
-     const uF = this.terrain.drawPrepass(sF, KF.prepass, FF._sceneBG);
+     const bs = this.terrain.drawPrepass(as, Ps.prepass, ss._sceneBG);
```

#### 907. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7435` → after: `L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7435) · [Before (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7435)

```diff
-     if (this.trace(sF, KF), this.edge) return uF + 1 + IF();
+     if (this.trace(as, Ps), this.edge) return bs + 1 + qs();
```

#### 908. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7459` → after: `L7459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7459) · [Before (L7459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7459)

```diff
-     const KF = (null !== (cF = FF._config.depth) && void 0 !== cF ? cF : FF._config.rt)._depthTexture;
+     const Ps = (null !== (Ms = ss._config.depth) && void 0 !== Ms ? Ms : ss._config.rt)._depthTexture;
```

#### 909. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7466` → after: `L7466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7466) · [Before (L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7466)

```diff
-       sF = this.device.createTexture({
+       as = this.device.createTexture({
```

#### 910. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7478` → after: `L7478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7478) · [Before (L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7478)

```diff
-       uF = null !== (IF = FF._targetSignature._depthStencilFormat) && void 0 !== IF ? IF : cF.format,
+       bs = null !== (qs = ss._targetSignature._depthStencilFormat) && void 0 !== qs ? qs : Ms.format,
```

#### 911. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7512` → after: `L7512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7512) · [Before (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7512)

```diff
-           resource: (null !== iF && void 0 !== iF ? iF : cF).createView({
+           resource: (null !== gs && void 0 !== gs ? gs : Ms).createView({
```

#### 912. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7528` → after: `L7528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7528) · [Before (L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7528)

```diff
-           view: sF.createView(),
+           view: as.createView(),
```

#### 913. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7536-L7537` → after: `L7536-L7537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7536-L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7536-L7537) · [Before (L7536-L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7536-L7537)

```diff
-       mask: sF,
-       maskView: sF.createView(),
+       mask: as,
+       maskView: as.createView(),
```

#### 914. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7549` → after: `L7549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7549) · [Before (L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7549)

```diff
-     sF = 0;
+     as = 0;
```

#### 915. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7552` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7552) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7552)

```diff
-     IF && !1 === IF.visible || (AF.pipeline !== KF && (FF.setPipeline(AF.pipeline), KF = AF.pipeline), sF += AF.draw(FF, cF))
+     qs && !1 === qs.visible || (Ys.pipeline !== Ps && (ss.setPipeline(Ys.pipeline), Ps = Ys.pipeline), as += Ys.draw(ss, Ms))
```

#### 916. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7554` → after: `L7554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7554) · [Before (L7554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7554)

```diff
-   return sF
+   return as
```

#### 917. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7568` → after: `L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7568) · [Before (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7568)

```diff
-     status: "NF"
+     status: "PM"
```

#### 918. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7576` → after: `L7576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7576) · [Before (L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7576)

```diff
-   const sF = [],
+   const as = [],
```

#### 919. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7578-L7579` → after: `L7578-L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7578-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7578-L7579) · [Before (L7578-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7578-L7579)

```diff
-       sF.push(await async function(FF, cF, IF, KF) {
-         const sF = {
+       as.push(await async function(ss, Ms, qs, Ps) {
+         const as = {
```

#### 920. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7582` → after: `L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7582) · [Before (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7582)

```diff
-           xY: FF.runtime
+           WB: ss.runtime
```

#### 921. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7586` → after: `L7586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7586) · [Before (L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7586)

```diff
-           return AF && zs(cF.programKey(AF, !1, sF)) ? (await AF.ready, FF.isCancelled() ? Wo : AF.bindGroupLayout ? await async function(FF, cF, IF, KF) {
+           return Ys && ia(Ms.programKey(Ys, !1, as)) ? (await Ys.ready, ss.isCancelled() ? uF : Ys.bindGroupLayout ? await async function(ss, Ms, qs, Ps) {
```

#### 922. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7588` → after: `L7588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7588) · [Before (L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7588)

```diff
-               device: sF
+               device: as
```

#### 923. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7591` → after: `L7591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7591) · [Before (L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7591)

```diff
-             sF.pushErrorScope("validation");
+             as.pushErrorScope("validation");
```

#### 924. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7595` → after: `L7595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7595) · [Before (L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7595)

```diff
-               uF = sF.popErrorScope().catch((() => null))
+               bs = as.popErrorScope().catch((() => null))
```

#### 925. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7597` → after: `L7597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7597) · [Before (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7597)

```diff
-             const [iF, bF] = await Promise.all([uF, AF.built.then((() => null), (FF => null !== FF && void 0 !== FF ? FF : new Error("pipeline failed")))]);
+             const [gs, vs] = await Promise.all([bs, Ys.built.then((() => null), (ss => null !== ss && void 0 !== ss ? ss : new Error("pipeline failed")))]);
```

#### 926. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7600` → after: `L7600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7600) · [Before (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7600)

```diff
-               rF = oF.length > 0 ? oF.map((FF => `${AF.name} ${FF.lineNum}:${FF.linePos}: ${FF.message}`)).join("\n") : `${AF.name}: ${Ir(null!==bF&&void 0!==bF?bF:iF)}`;
+               zs = Fs.length > 0 ? Fs.map((ss => `${Ys.name} ${ss.lineNum}:${ss.linePos}: ${ss.message}`)).join("\n") : `${Ys.name}: ${jF(null!==vs&&void 0!==vs?vs:gs)}`;
```

#### 927. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7606` → after: `L7606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7606) · [Before (L7606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7606)

```diff
-           }(cF, AF, cF.programKey(AF, "none" !== AF.texture, sF), IF): (console.warn(`Shader pack: skipped the compile check for "${KF.name}", whose textures failed to load`), vo)) : Wo
+           }(Ms, Ys, Ms.programKey(Ys, "none" !== Ys.texture, as), qs): (console.warn(`Shader pack: skipped the compile check for "${Ps.name}", whose textures failed to load`), VF)) : uF
```

#### 928. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7617` → after: `L7617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7617) · [Before (L7617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7617)

```diff
-       let IF, KF, sF = !1;
+       let qs, Ps, as = !1;
```

#### 929. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7622-L7623` → after: `L7622-L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7622-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7622-L7623) · [Before (L7622-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7622-L7623)

```diff
-         }), null !== (uF = cF.timeoutMs) && void 0 !== uF ? uF : go), KF = setInterval((() => {
-           cF.isCancelled() && AF("NF")
+         }), null !== (bs = Ms.timeoutMs) && void 0 !== bs ? bs : NF), Ps = setInterval((() => {
+           Ms.isCancelled() && Ys("PM")
```

#### 930. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7625` → after: `L7625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7625) · [Before (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7625)

```diff
-           sF = !0, AF("lost")
+           as = !0, Ys("lost")
```

#### 931. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7630` → after: `L7630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7630) · [Before (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7630)

```diff
-         lost: () => sF,
+         lost: () => as,
```

#### 932. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7642-L7643` → after: `L7642-L7643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7642-L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7642-L7643) · [Before (L7642-L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7642-L7643)

```diff
-   if ("NF" === iF || IF()) return {
-     status: "NF"
+   if ("PM" === gs || qs()) return {
+     status: "PM"
```

#### 933. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7645` → after: `L7645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7645) · [Before (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7645)

```diff
-   const bF = sF.find((FF => "failed" === FF.status));
+   const vs = as.find((ss => "failed" === ss.status));
```

#### 934. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7656` → after: `L7656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7656) · [Before (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7656)

```diff
-   } : "timeout" === iF ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(oF=FF.timeoutMs)&&void 0!==oF?oF:go)/1e3} s`), {
+   } : "timeout" === gs ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(Fs=ss.timeoutMs)&&void 0!==Fs?Fs:NF)/1e3} s`), {
```

#### 935. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7658` → after: `L7658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7658) · [Before (L7658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7658)

```diff
-   }) : sF.some((FF => "skipped" === FF.status)) ? {
+   }) : as.some((ss => "skipped" === ss.status)) ? {
```

#### 936. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7676` → after: `L7676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7676) · [Before (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7676)

```diff
-   return null !== (cF = null === FF || void 0 === FF ? void 0 : FF.message) && void 0 !== cF ? cF : String(FF)
+   return null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.message) && void 0 !== Ms ? Ms : String(ss)
```

#### 937. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7679` → after: `L7679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7679) · [Before (L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7679)

```diff
- function Kr(FF, cF, IF, KF, sF) {
+ function mF(ss, Ms, qs, Ps, as) {
```

#### 938. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7682-L7683` → after: `L7682-L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7682-L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7682-L7683) · [Before (L7682-L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7682-L7683)

```diff
-     rc(FF, "terrain", IF, sF, KF ? `${KF.lineNum}:${KF.linePos} error: ${KF.message}` : null)
-   })) : rc(FF, "terrain", IF, sF)
+     dM(ss, "terrain", qs, as, Ps ? `${Ps.lineNum}:${Ps.linePos} error: ${Ps.message}` : null)
+   })) : dM(ss, "terrain", qs, as)
```

#### 939. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7685-L7688` → after: `L7685-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7685-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7685-L7688) · [Before (L7685-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7685-L7688)

```diff
- var sr = IF(40443),
-   Ar = IF(40456),
-   ur = IF(40470),
-   ir = IF(4547);
+ var sz = qs(40470),
+   Mz = qs(40479),
+   qz = qs(40485),
+   Pz = qs(4558);
```

#### 940. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7690` → after: `L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7690) · [Before (L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7690)

```diff
- function br(FF, cF, IF, KF, sF) {
+ function az(ss, Ms, qs, Ps, as) {
```

#### 941. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7700` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7700) · [Before (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7700)

```diff
-     qG: GF
+     bX: Xs
```

#### 942. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7702` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7702) · [Before (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7702)

```diff
-   let kF = FF.AFF(iF[0], iF[1], iF[2]);
+   let ds = ss.Xss(gs[0], gs[1], gs[2]);
```

#### 943. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7708` → after: `L7708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7708) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7708)

```diff
-     const AF = FF.AFF(iF[0], iF[1], iF[2]),
+     const Ys = ss.Xss(gs[0], gs[1], gs[2]),
```

#### 944. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7716` → after: `L7716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7716) · [Before (L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7716)

```diff
-       !FF.isDrawn(AF, uF, bF) && FF.hasParts(AF, uF, bF) && sF.add(`${AF},${uF},${bF}`)
+       !ss.isDrawn(Ys, bs, vs) && ss.hasParts(Ys, bs, vs) && as.add(`${Ys},${bs},${vs}`)
```

#### 945. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7728` → after: `L7728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7728) · [Before (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7728)

```diff
-     this.device = FF, this.GV = cF, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
+     this.device = ss, this.pG = Ms, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
```

#### 946. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7739` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7739) · [Before (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7739)

```diff
-     const cF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.next++;
+     const Ms = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.next++;
```

#### 947. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7742` → after: `L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7742) · [Before (L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7742)

```diff
-       FF.set(this.data), this.data = FF, this.words = new Uint32Array(FF.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.GV()
+       ss.set(this.data), this.data = ss, this.words = new Uint32Array(ss.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.pG()
```

#### 948. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7749` → after: `L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7749) · [Before (L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7749)

```diff
-   set(FF, cF, IF, KF, sF) {
+   set(ss, Ms, qs, Ps, as) {
```

#### 949. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7751` → after: `L7751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7751) · [Before (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7751)

```diff
-     this.data[AF] = cF, this.data[AF + 1] = IF, this.data[AF + 2] = KF, this.setVisibility(FF, sF)
+     this.data[Ys] = Ms, this.data[Ys + 1] = qs, this.data[Ys + 2] = Ps, this.setVisibility(ss, as)
```

#### 950. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7786` → after: `L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7786) · [Before (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7786)

```diff
-     this.device = FF, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials =  … [truncated]
+     this.device = ss, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials =  … [truncated]
```

#### 951. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7863` → after: `L7863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7863) · [Before (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7863)

```diff
-           buffer: null !== FF && void 0 !== FF ? FF : this.slots.buffer
+           buffer: null !== ss && void 0 !== ss ? ss : this.slots.buffer
```

#### 952. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7868` → after: `L7868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7868) · [Before (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7868)

```diff
-           buffer: null !== cF && void 0 !== cF ? cF : this.slots.buffer
+           buffer: null !== Ms && void 0 !== Ms ? Ms : this.slots.buffer
```

#### 953. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7874` → after: `L7874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7874) · [Before (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7874)

```diff
-     const IF = null !== cF && void 0 !== cF ? cF : FF;
+     const qs = null !== Ms && void 0 !== Ms ? Ms : ss;
```

#### 954. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7880-L7881` → after: `L7880-L7881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7880-L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7880-L7881) · [Before (L7880-L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7880-L7881)

```diff
-     let sF = this.chunks.get(FF);
-     sF ? (this.dropPending(sF), this.remeshOwed.delete(sF)) : (sF = {
+     let as = this.chunks.get(ss);
+     as ? (this.dropPending(as), this.remeshOwed.delete(as)) : (as = {
```

#### 955. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7914` → after: `L7914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7914) · [Before (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7914)

```diff
-     }, this.chunks.set(FF, sF), this.writeSlot(sF));
+     }, this.chunks.set(ss, as), this.writeSlot(as));
```

#### 956. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7921` → after: `L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7921) · [Before (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7921)

```diff
-         faceGroups: null !== (KF = cF.faceGroups) && void 0 !== KF ? KF : null
+         faceGroups: null !== (Ps = Ms.faceGroups) && void 0 !== Ps ? Ps : null
```

#### 957. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7923-L7926` → after: `L7923-L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7923-L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7923-L7926) · [Before (L7923-L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7923-L7926)

```diff
-     if (0 === uF.faceCount) return this.geometry.release(sF), void this.setShape(sF, uF);
-     const iF = this.geometry.replace(sF, cF, uF.faceCount, AF, this.lighting);
-     if ("tooBig" === iF) return this.setShape(sF, uF), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${sF.vertexCount} vertices is more than a buffer may hold, and is left out.`);
-     "placed" === iF ? (sF.pendingLosses = 0, this.setShape(sF, uF), this.setFaces(sF)) : this.pending.set(sF, {
+     if (0 === bs.faceCount) return this.geometry.release(as), void this.setShape(as, bs);
+     const gs = this.geometry.replace(as, Ms, bs.faceCount, Ys, this.lighting);
+     if ("tooBig" === gs) return this.setShape(as, bs), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${as.vertexCount} vertices is more than a buffer may hold, and is left out.`);
+     "placed" === gs ? (as.pendingLosses = 0, this.setShape(as, bs), this.setFaces(as)) : this.pending.set(as, {
```

#### 958. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7928` → after: `L7928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7928) · [Before (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7928)

```diff
-       slot: sF.slot,
+       slot: as.slot,
```

#### 959. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7931` → after: `L7931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7931) · [Before (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7931)

```diff
-     }), cF.PY && this.setChunkMeshLight(FF, cF.PY)
+     }), Ms.SB && this.setChunkMeshLight(ss, Ms.SB)
```

#### 960. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7936` → after: `L7936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7936) · [Before (L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7936)

```diff
-     IF && this.geometry.setLight(null !== (KF = this.pending.get(IF)) && void 0 !== KF ? KF : IF, cF)
+     qs && this.geometry.setLight(null !== (Ps = this.pending.get(qs)) && void 0 !== Ps ? Ps : qs, Ms)
```

#### 961. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7944` → after: `L7944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7944) · [Before (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7944)

```diff
-       const cF = sr.l;
+       const Ms = sz.n;
```

#### 962. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7992-L7995` → after: `L7992-L7995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7992-L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7992-L7995) · [Before (L7992-L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7992-L7995)

```diff
-     const KF = FF.NG,
-       [sF, AF, uF] = KF.IuF(cF.origin[0], cF.origin[1], cF.origin[2]),
-       iF = KF.lz.Oz(sF, AF, uF);
-     iF && (iF.Xz = !0, iF.hz = !0, KF.yz(iF, !1))
+     const Ps = ss.ZX,
+       [as, Ys, bs] = Ps.Sbs(Ms.origin[0], Ms.origin[1], Ms.origin[2]),
+       gs = Ps.HO.KO(as, Ys, bs);
+     gs && (gs.SO = !0, gs.IO = !0, Ps.pO(gs, !1))
```

#### 963. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7999` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L7999) · [Before (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L7999)

```diff
-     FF.faceMask = IF, FF.rangeCount = (0, Ar.h)(cF, IF, KF), FF.first0 = KF[0], FF.count0 = KF[1], FF.first1 = KF[2], FF.count1 = KF[3]
+     ss.faceMask = qs, ss.rangeCount = (0, Mz.j)(Ms, qs, Ps), ss.first0 = Ps[0], ss.count0 = Ps[1], ss.first1 = Ps[2], ss.count1 = Ps[3]
```

#### 964. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8012` → after: `L8012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8012) · [Before (L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8012)

```diff
-     if (!IF) return this.warnOnce(`material:${FF.name}`, `Lite terrain cannot draw material "${FF.name}"; its chunks are skipped.`), null;
+     if (!qs) return this.warnOnce(`material:${ss.name}`, `Lite terrain cannot draw material "${ss.name}"; its chunks are skipped.`), null;
```

#### 965. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8015` → after: `L8015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8015) · [Before (L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8015)

```diff
-       atlas: sF,
+       atlas: as,
```

#### 966. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8026` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8026) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8026)

```diff
-         label: `terrain-material-${FF.name}`,
+         label: `terrain-material-${ss.name}`,
```

#### 967. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8033` → after: `L8033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8033) · [Before (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8033)

```diff
-       TcF: 0,
+       jMs: 0,
```

#### 968. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8040-L8041` → after: `L8040-L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8040-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8040-L8041) · [Before (L8040-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8040-L8041)

```diff
-     return this.materials.set(FF, bF), this.device.queue.writeBuffer(bF.uniformBuffer, 0, iF), bF.ready = this.createMaterialBindGroup(bF, sF).catch((cF => {
-       console.error(`Lite terrain failed to load the textures of material "${FF.name}"`, cF)
+     return this.materials.set(ss, vs), this.device.queue.writeBuffer(vs.uniformBuffer, 0, gs), vs.ready = this.createMaterialBindGroup(vs, as).catch((Ms => {
+       console.error(`Lite terrain failed to load the textures of material "${ss.name}"`, Ms)
```

#### 969. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8058)

```diff
-         label: `terrain-material-${IF}`,
+         label: `terrain-material-${qs}`,
```

#### 970. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8105` → after: `L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8105) · [Before (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8105)

```diff
-       FF.atlasCount = KF.length, FF.TcF = KF[0].layerWidth, FF.atlasLayers = KF[0].layers, cF.animDataPerTex && IF.push({
+       ss.atlasCount = Ps.length, ss.jMs = Ps[0].layerWidth, ss.atlasLayers = Ps[0].layers, Ms.animDataPerTex && qs.push({
```

#### 971. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8116` → after: `L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8116) · [Before (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8116)

```diff
-         width: sF,
+         width: as,
```

#### 972. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8119` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8119) · [Before (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8119)

```diff
-       IF.push(this.sampler), IF.push(EF(this.device, KF, sF, AF, 1, `terrain-${cF}`).createView({
+       qs.push(this.sampler), qs.push(rs(this.device, Ps, as, Ys, 1, `terrain-${Ms}`).createView({
```

#### 973. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8125` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8125) · [Before (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8125)

```diff
-       label: `terrain-material-${FF.model.name}`,
+       label: `terrain-material-${ss.model.name}`,
```

#### 974. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8136` → after: `L8136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8136) · [Before (L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8136)

```diff
-       sF = IF ? IF.xY : this.xY,
+       as = qs ? qs.WB : this.WB,
```

#### 975. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8140` → after: `L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8140) · [Before (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8140)

```diff
-         TcF: FF.TcF,
+         jMs: ss.jMs,
```

#### 976. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8143` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8143) · [Before (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8143)

```diff
-         alphaTest: FF.model.transparencyMode === eF.r.alphaTest,
+         alphaTest: ss.model.transparencyMode === cs.q.alphaTest,
```

#### 977. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8148-L8150` → after: `L8148-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8148-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8148-L8150) · [Before (L8148-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8148-L8150)

```diff
-     if (!sF) return AF;
-     const uF = this.shaderPackFields(FF, sF),
-       iF = "atlas" === FF.texture && FF.model.transparencyMode === eF.r.opaque && os(uF.packVariant);
+     if (!as) return Ys;
+     const bs = this.shaderPackFields(ss, as),
+       gs = "atlas" === ss.texture && ss.model.transparencyMode === cs.q.opaque && Xa(bs.packVariant);
```

#### 978. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8159` → after: `L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8159) · [Before (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8159)

```diff
-     return void 0 === IF ? is : {
+     return void 0 === qs ? Fa : {
```

#### 979. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8171` → after: `L8171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8171) · [Before (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8171)

```diff
-     return FF.model.transparencyMode === eF.r.alphaBlend
+     return ss.model.transparencyMode === cs.q.alphaBlend
```

#### 980. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8184-L8185` → after: `L8184-L8185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8184-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8184-L8185) · [Before (L8184-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8184-L8185)

```diff
-     const sF = this.pipelineIdNow(FF, cF, !0, IF),
-       AF = this.pipelines.get(sF);
+     const as = this.pipelineIdNow(ss, Ms, !0, qs),
+       Ys = this.pipelines.get(as);
```

#### 981. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8188` → after: `L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8188) · [Before (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8188)

```diff
-     return uF && void 0 === AF && this.startPipeline(sF, FF, {
+     return bs && void 0 === Ys && this.startPipeline(as, ss, {
```

#### 982. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8195-L8196` → after: `L8195-L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8195-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8195-L8196) · [Before (L8195-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8195-L8196)

```diff
-       sF = this.pipelines.get(KF);
-     return void 0 !== sF ? sF : (this.startPipeline(KF, FF, this.programKey(FF, cF), IF), null)
+       as = this.pipelines.get(Ps);
+     return void 0 !== as ? as : (this.startPipeline(Ps, ss, this.programKey(ss, Ms), qs), null)
```

#### 983. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8200` → after: `L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8200) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8200)

```diff
-       lighting: sF,
+       lighting: as,
```

#### 984. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8205-L8206` → after: `L8205-L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8205-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8205-L8206) · [Before (L8205-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8205-L8206)

```diff
-     } = FF.model, bF = this.packVariant(FF, this.xY), oF = (cF ? 2 : 0) + (IF ? 1 : 0), rF = FF.pipelineIds[oF];
-     if (null !== rF && rF.lighting === sF && rF.dirLightCount === AF && rF.packVariant === bF && rF.transparencyMode === uF && rF.cull === iF && rF.atlasCount === FF.atlasCount && rF.TcF === FF.TcF && rF.atlasLayers === FF.atlasLayers && rF.colorFormat === KF._colorFormat && rF.d … [truncated]
+     } = ss.model, vs = this.packVariant(ss, this.WB), Fs = (Ms ? 2 : 0) + (qs ? 1 : 0), zs = ss.pipelineIds[Fs];
+     if (null !== zs && zs.lighting === as && zs.dirLightCount === Ys && zs.packVariant === vs && zs.transparencyMode === bs && zs.cull === gs && zs.atlasCount === ss.atlasCount && zs.jMs === ss.jMs && zs.atlasLayers === ss.atlasLayers && zs.colorFormat === Ps._colorFormat && zs.d … [truncated]
```

#### 985. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8214` → after: `L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8214) · [Before (L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8214)

```diff
-       lighting: sF,
+       lighting: as,
```

#### 986. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8220` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8220) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8220)

```diff
-       TcF: FF.TcF,
+       jMs: ss.jMs,
```

#### 987. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8232-L8233` → after: `L8232-L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8232-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8232-L8233) · [Before (L8232-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8232-L8233)

```diff
-     const sF = this.pipelineId(FF, cF, IF);
-     return null !== (KF = this.builds.get(sF)) && void 0 !== KF ? KF : this.startPipeline(sF, FF, cF, IF)
+     const as = this.pipelineId(ss, Ms, qs);
+     return null !== (Ps = this.builds.get(as)) && void 0 !== Ps ? Ps : this.startPipeline(as, ss, Ms, qs)
```

#### 988. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8236` → after: `L8236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8236) · [Before (L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8236)

```diff
-     var sF;
+     var as;
```

#### 989. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8242-L8243` → after: `L8242-L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8242-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8242-L8243) · [Before (L8242-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8242-L8243)

```diff
-         const sF = (0, dc.e)(FF.packVariant);
-         return null === sF || void 0 === sF || !sF.sunShadow || !lK(sF, IF) || sF.discards || FF.alphaTest && os(FF.packVariant) ? "none" : KF ? "edge" : "plain"
+         const as = (0, TM.e)(ss.packVariant);
+         return null === as || void 0 === as || !as.sunShadow || !fP(as, qs) || as.discards || ss.alphaTest && Xa(ss.packVariant) ? "none" : Ps ? "edge" : "plain"
```

#### 990. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8257` → after: `L8257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8257) · [Before (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8257)

```diff
-         offset: DI.f.bI,
+         offset: pq.g.dq,
```

#### 991. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8261` → after: `L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8261) · [Before (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8261)

```diff
-         offset: DI.f.normalOffset,
+         offset: pq.g.normalOffset,
```

#### 992. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8265` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8265) · [Before (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8265)

```diff
-         offset: DI.f.colorOffset,
+         offset: pq.g.colorOffset,
```

#### 993. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8270` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8270) · [Before (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8270)

```diff
-         offset: DI.f.uvOffset,
+         offset: pq.g.uvOffset,
```

#### 994. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8274` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8274) · [Before (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8274)

```diff
-         offset: DI.f.normalOffset,
+         offset: pq.g.normalOffset,
```

#### 995. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8277` → after: `L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8277) · [Before (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8277)

```diff
-         arrayStride: DI.f.strideWithoutAtlas,
+         arrayStride: pq.g.strideWithoutAtlas,
```

#### 996. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8296` → after: `L8296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8296) · [Before (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8296)

```diff
-         }, KF, uF ? Yr : null),
+         }, Ps, bs ? zz : null),
```

#### 997. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8299` → after: `L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8299) · [Before (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8299)

```diff
-           depthCompare: null !== (sF = KF._depthCompare) && void 0 !== sF ? sF : Mc,
+           depthCompare: null !== (as = Ps._depthCompare) && void 0 !== as ? as : cM,
```

#### 998. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8317` → after: `L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8317) · [Before (L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8317)

```diff
-       this.compiling -= QF, console.error(`Lite terrain pipeline ${AF} failed`, FF), Kr(this.device, IF, AF, oF, FF)
+       this.compiling -= os, console.error(`Lite terrain pipeline ${Ys} failed`, ss), mF(this.device, qs, Ys, Fs, ss)
```

#### 999. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8328` → after: `L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8328) · [Before (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8328)

```diff
-       sF = this.device.createRenderPipelineAsync(IF ? cF : {
+       as = this.device.createRenderPipelineAsync(qs ? Ms : {
```

#### 1000. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8338` → after: `L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8338) · [Before (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8338)

```diff
-         label: `${cF.label}-prepass`,
+         label: `${Ms.label}-prepass`,
```

#### 1001. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8350` → after: `L8350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8350) · [Before (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8350)

```diff
-     return Promise.all([sF, AF]).then((FF => {
+     return Promise.all([as, Ys]).then((ss => {
```

#### 1002. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8356-L8358` → after: `L8356-L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8356-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8356-L8358) · [Before (L8356-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8356-L8358)

```diff
-     console.error(`Lite terrain pipeline ${IF} failed`, KF), Kr(this.device, cF, IF, null, KF);
-     const sF = Promise.reject(KF);
-     sF.catch((() => {}));
+     console.error(`Lite terrain pipeline ${qs} failed`, Ps), mF(this.device, Ms, qs, null, Ps);
+     const as = Promise.reject(Ps);
+     as.catch((() => {}));
```

#### 1003. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8362` → after: `L8362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8362) · [Before (L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8362)

```diff
-       built: sF
+       built: as
```

#### 1004. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8390` → after: `L8390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8390) · [Before (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8390)

```diff
-     var IF, KF, sF, AF;
+     var qs, Ps, as, Ys;
```

#### 1005. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8392` → after: `L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8392) · [Before (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8392)

```diff
-       Nk: uF
+       Wd: bs
```

#### 1006. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8394-L8397` → after: `L8394-L8397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8394-L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8394-L8397) · [Before (L8394-L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8394-L8397)

```diff
-     this.lighting = FF.IB;
-     const iF = (0, Jo.z)(cF);
-     this.dirLightCount = Math.min(iF, 4), this.xY = null !== (IF = uF.xY) && void 0 !== IF ? IF : null, iF > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(FF, cF), this.animateMaterials(cF.animTick);
-     const bF = uF.rQ,
+     this.lighting = ss.uO;
+     const gs = (0, OF.w)(Ms);
+     this.dirLightCount = Math.min(gs, 4), this.WB = null !== (qs = bs.WB) && void 0 !== qs ? qs : null, gs > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(ss, Ms), this.animateMaterials(Ms.animTick);
+     const vs = bs.Cd,
```

#### 1007. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8410` → after: `L8410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8410) · [Before (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8410)

```diff
-     const zF = uF.NG.PG,
+     const Os = bs.ZX.gX,
```

#### 1008. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8413` → after: `L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8413) · [Before (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8413)

```diff
-     const SF = !!this.xY && bs(this.xY.defineFor("liquid"));
+     const ts = !!this.WB && za(this.WB.defineFor("liquid"));
```

#### 1009. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8415-L8416` → after: `L8415-L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8415-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8415-L8416) · [Before (L8415-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8415-L8416)

```diff
-     const tF = null !== (KF = null === (sF = uF.sL) || void 0 === sF ? void 0 : sF.visibility) && void 0 !== KF ? KF : null,
-       RF = this.visCull && kF && 0 === this.compiling && null !== tF && uF.NG.boF[0] >= this.visCullMinDistance ? this.target : null,
+     const Zs = null !== (Ps = null === (as = bs.uE) || void 0 === as ? void 0 : as.visibility) && void 0 !== Ps ? Ps : null,
+       Us = this.visCull && ds && 0 === this.compiling && null !== Zs && bs.ZX.CFs[0] >= this.visCullMinDistance ? this.target : null,
```

#### 1010. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8427` → after: `L8427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8427) · [Before (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8427)

```diff
-         if (0 === QF && (QF = (0, Ar.c)(GF, cF.renderWidth, cF.renderHeight), QF !== this.faceFocalPx && (this.faceFocalPx = QF, YF = ++this.faceEpoch)), FF.faceEpoch !== YF) {
+         if (0 === os && (os = (0, Mz.d)(Xs, Ms.renderWidth, Ms.renderHeight), os !== this.faceFocalPx && (this.faceFocalPx = os, Bs = ++this.faceEpoch)), ss.faceEpoch !== Bs) {
```

#### 1011. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8430` → after: `L8430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8430) · [Before (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8430)

```diff
-             IF = (0, Ar.e)(FF.planePX, FF.planeNX, FF.planePY, FF.planeNY, FF.planePZ, FF.planeNZ, this.eye[0] - (FF.origin[0] - this.originOffset[0]), this.eye[1] - (FF.origin[1] - this.originOffset[1]), this.eye[2] - (FF.origin[2] - this.originOffset[2]), (0, Ar.d)(cF, QF));
+             qs = (0, Mz.f)(ss.planePX, ss.planeNX, ss.planePY, ss.planeNY, ss.planePZ, ss.planeNZ, this.eye[0] - (ss.origin[0] - this.originOffset[0]), this.eye[1] - (ss.origin[1] - this.originOffset[1]), this.eye[2] - (ss.origin[2] - this.originOffset[2]), (0, Mz.e)(Ms, os));
```

#### 1012. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8448-L8450` → after: `L8448-L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8448-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8448-L8450) · [Before (L8448-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8448-L8450)

```diff
-         sF = KF && this.lighting && !xF.vertices.page.twin;
-       if (RF && (Number.isNaN(xF.key) && (xF.ci = Math.floor(xF.origin[0] / zF), xF.cj = Math.floor(xF.origin[1] / zF), xF.ck = Math.floor(xF.origin[2] / zF), xF.key = (0, ir.j)(xF.ci, xF.cj, xF.ck)), (!KF || FF < 1 || sF || !this.batchDraws(IF, xF.packed, RF)) && this.visSeeThro … [truncated]
-       sF || (xF.lostRemeshes = 0);
+         as = Ps && this.lighting && !Ks.vertices.page.twin;
+       if (Us && (Number.isNaN(Ks.key) && (Ks.ci = Math.floor(Ks.origin[0] / Os), Ks.cj = Math.floor(Ks.origin[1] / Os), Ks.ck = Math.floor(Ks.origin[2] / Os), Ks.key = (0, Pz.l)(Ks.ci, Ks.cj, Ks.ck)), (!Ps || ss < 1 || as || !this.batchDraws(qs, Ks.packed, Us)) && this.visSeeThro … [truncated]
+       as || (Ks.lostRemeshes = 0);
```

#### 1013. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8454` → after: `L8454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8454) · [Before (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8454)

```diff
-       if (!(0, Vo.c)(cF.frustum, AF, iF, bF, zF)) continue;
+       if (!(0, iF.b)(Ms.frustum, Ys, gs, vs, Os)) continue;
```

#### 1014. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8458` → after: `L8458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8458) · [Before (L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8458)

```diff
-       if (xF.distance = rF * rF + GF * GF + QF * QF, this.lighting && !xF.lit && (JF = Math.max(JF, xF.vertexCount), this.unlit.push(xF)), sF) continue;
+       if (Ks.distance = zs * zs + Xs * Xs + os * os, this.lighting && !Ks.lit && (Ds = Math.max(Ds, Ks.vertexCount), this.unlit.push(Ks)), as) continue;
```

#### 1015. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8463` → after: `L8463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8463) · [Before (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8463)

```diff
-     null === (AF = (0, cb.u)(uF)) || void 0 === AF || AF.update(cF.frustum, this.originOffset, zF, CF);
+     null === (Ys = (0, mg.z)(bs)) || void 0 === Ys || Ys.update(Ms.frustum, this.originOffset, Os, Hs);
```

#### 1016. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8475-L8476` → after: `L8475-L8476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8475-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8475-L8476) · [Before (L8475-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8475-L8476)

```diff
-       NG: KF
-     } = FF.Nk, sF = KF.PG, AF = this.visPassable, uF = this.eye[0] + this.originOffset[0], iF = this.eye[1] + this.originOffset[1], bF = this.eye[2] + this.originOffset[2];
+       ZX: Ps
+     } = ss.Wd, as = Ps.gX, Ys = this.visPassable, bs = this.eye[0] + this.originOffset[0], gs = this.eye[1] + this.originOffset[1], vs = this.eye[2] + this.originOffset[2];
```

#### 1017. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8478-L8479` → after: `L8478-L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8478-L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8478-L8479) · [Before (L8478-L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8478-L8479)

```diff
-     const [oF, rF] = KF.boF, GF = IF.update(uF, iF, bF, sF, oF, rF, AF);
-     return this.visSweeps = IF.sweeps, GF ? IF : null
+     const [Fs, zs] = Ps.CFs, Xs = qs.update(bs, gs, vs, as, Fs, zs, Ys);
+     return this.visSweeps = qs.sweeps, Xs ? qs : null
```

#### 1018. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8489` → after: `L8489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8489) · [Before (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8489)

```diff
-     const sF = cF ? 2 : 0;
+     const as = Ms ? 2 : 0;
```

#### 1019. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8492-L8495` → after: `L8492-L8495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8492-L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8492-L8495) · [Before (L8492-L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8492-L8495)

```diff
-       }(this.visDrawsBits, sF)) return 0 !== (this.visDrawsBits & 2 << sF);
-     let AF = null !== (KF = this.visBatchDraws.get(FF)) && void 0 !== KF ? KF : 0;
-     if (!(AF & 1 << sF)) {
-       AF |= 1 << sF | (!!FF.bindGroupLayout && this.canDraw(FF, cF) && !!this.pipelines.get(this.pipelineIdNow(FF, cF, !1, IF)) ? 2 << sF : 0), this.visBatchDraws.set(FF, AF)
+       }(this.visDrawsBits, as)) return 0 !== (this.visDrawsBits & 2 << as);
+     let Ys = null !== (Ps = this.visBatchDraws.get(ss)) && void 0 !== Ps ? Ps : 0;
+     if (!(Ys & 1 << as)) {
+       Ys |= 1 << as | (!!ss.bindGroupLayout && this.canDraw(ss, Ms) && !!this.pipelines.get(this.pipelineIdNow(ss, Ms, !1, qs)) ? 2 << as : 0), this.visBatchDraws.set(ss, Ys)
```

#### 1020. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8497` → after: `L8497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8497) · [Before (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8497)

```diff
-     return this.visDrawsMaterial = FF, this.visDrawsBits = AF, 0 !== (AF & 2 << sF)
+     return this.visDrawsMaterial = ss, this.visDrawsBits = Ys, 0 !== (Ys & 2 << as)
```

#### 1021. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8501` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8501) · [Before (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8501)

```diff
-       Nk: KF
+       Wd: Ps
```

#### 1022. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8503-L8504` → after: `L8503-L8504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8503-L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8503-L8504) · [Before (L8503-L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8503-L8504)

```diff
-       NG: sF
-     } = KF, AF = sF.PG, uF = new Set;
+       ZX: as
+     } = Ps, Ys = as.gX, bs = new Set;
```

#### 1023. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8508` → after: `L8508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8508) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8508)

```diff
-       GF = new au.vY,
+       Xs = new Kb.uB,
```

#### 1024. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8510` → after: `L8510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8510) · [Before (L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8510)

```diff
-         const sF = new Set;
+         const as = new Set;
```

#### 1025. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8514` → after: `L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8514) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8514)

```diff
-             br(FF, cF, [iF[0] - cF[0], iF[1] - cF[1], iF[2] - cF[2]], KF, sF)
+             az(ss, Ms, [gs[0] - Ms[0], gs[1] - Ms[1], gs[2] - Ms[2]], Ps, as)
```

#### 1026. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8516` → after: `L8516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8516) · [Before (L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8516)

```diff
-         return sF
+         return as
```

#### 1027. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8518` → after: `L8518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8518) · [Before (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8518)

```diff
-         AFF: (FF, cF, IF) => sF.AFF(FF, cF, IF),
+         Xss: (ss, Ms, qs) => as.Xss(ss, Ms, qs),
```

#### 1028. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8521` → after: `L8521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8521) · [Before (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8521)

```diff
-         qG: AF,
+         bX: Ys,
```

#### 1029. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8523-L8524` → after: `L8523-L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8523-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8523-L8524) · [Before (L8523-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8523-L8524)

```diff
-         hasParts: (FF, cF, IF) => uF.has((0, ir.j)(FF, cF, IF))
-       }, [this.eye[0] + bF, this.eye[1] + oF, this.eye[2] + rF], ((FF, cF) => (au.vY.TransformCoordinatesFromFloatsToRef(FF, cF, .5, iF, GF), [GF.x + bF, GF.y + oF, GF.z + rF])), (sF.boF[0] + 1) * AF);
+         hasParts: (ss, Ms, qs) => bs.has((0, Pz.l)(ss, Ms, qs))
+       }, [this.eye[0] + vs, this.eye[1] + Fs, this.eye[2] + zs], ((ss, Ms) => (Kb.uB.TransformCoordinatesFromFloatsToRef(ss, Ms, .5, gs, Xs), [Xs.x + vs, Xs.y + Fs, Xs.z + zs])), (as.CFs[0] + 1) * Ys);
```

#### 1030. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8526` → after: `L8526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8526) · [Before (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8526)

```diff
-     for (const QF of kF) this.warnOnce(`vis:${QF}`, `Lite terrain cave culling skipped chunk ${QF}, which a ray from the eye reaches.`)
+     for (const os of ds) this.warnOnce(`vis:${os}`, `Lite terrain cave culling skipped chunk ${os}, which a ray from the eye reaches.`)
```

#### 1031. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8529` → after: `L8529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8529) · [Before (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8529)

```diff
-     const FF = this.xY;
+     const ss = this.WB;
```

#### 1032. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8533` → after: `L8533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8533) · [Before (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8533)

```diff
-     var KF, sF, AF, uF;
+     var Ps, as, Ys, bs;
```

#### 1033. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8538-L8539` → after: `L8538-L8539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8538-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8538-L8539) · [Before (L8538-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8538-L8539)

```diff
-     const oF = bs(bF) ? null !== (KF = null === (sF = this.sceneDepth) || void 0 === sF ? void 0 : sF.view) && void 0 !== KF ? KF : this.standIn() : null,
-       rF = iF ? null !== (AF = null === (uF = this.shadowMask) || void 0 === uF ? void 0 : uF.view) && void 0 !== AF ? AF : this.standIn() : null;
+     const Fs = za(vs) ? null !== (Ps = null === (as = this.sceneDepth) || void 0 === as ? void 0 : as.view) && void 0 !== Ps ? Ps : this.standIn() : null,
+       zs = gs ? null !== (Ys = null === (bs = this.shadowMask) || void 0 === bs ? void 0 : bs.view) && void 0 !== Ys ? Ys : this.standIn() : null;
```

#### 1034. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8552` → after: `L8552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8552) · [Before (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8552)

```diff
-     return null !== (FF = null === (cF = this.shaderPackInputs) || void 0 === cF ? void 0 : cF.bindGroupFor(null, !0)) && void 0 !== FF ? FF : null
+     return null !== (ss = null === (Ms = this.shaderPackInputs) || void 0 === Ms ? void 0 : Ms.bindGroupFor(null, !0)) && void 0 !== ss ? ss : null
```

#### 1035. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8576` → after: `L8576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8576) · [Before (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8576)

```diff
-   batchFor(FF, cF, IF, KF, sF) {
+   batchFor(ss, Ms, qs, Ps, as) {
```

#### 1036. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8587` → after: `L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8587) · [Before (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8587)

```diff
-       faceCull: this.batchFaceCull(FF, sF)
+       faceCull: this.batchFaceCull(ss, as)
```

#### 1037. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8592` → after: `L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8592) · [Before (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8592)

```diff
-     return !(!cF || !(0, sr.n)(FF.model)) && (!this.xY || ! function(FF) {
+     return !(!Ms || !(0, sz.v)(ss.model)) && (!this.WB || ! function(ss) {
```

#### 1038. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8595` → after: `L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8595) · [Before (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8595)

```diff
-     }(this.packVariant(FF, this.xY)))
+     }(this.packVariant(ss, this.WB)))
```

#### 1039. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8600-L8601` → after: `L8600-L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8600-L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8600-L8601) · [Before (L8600-L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8600-L8601)

```diff
-     if ((0, Jo.C)(FF, IF), IF[KF.fogInfos] = cF.fogEnabled ? cF.fogMode : 0, IF[KF.fogInfos + 1] = cF.fogStart, IF[KF.fogInfos + 2] = cF.fogEnd, IF[KF.fogInfos + 3] = cF.fogDensity, IF.set(cF.fogColour, KF.fogColour), IF[KF.outputHeight] = cF.renderHeight, IF.set(cF.ambientColour … [truncated]
-       const cF = (0, Po.g)(FF.Rz, FF.jY, FF.NY);
+     if ((0, OF.y)(ss, qs), qs[Ps.fogInfos] = Ms.fogEnabled ? Ms.fogMode : 0, qs[Ps.fogInfos + 1] = Ms.fogStart, qs[Ps.fogInfos + 2] = Ms.fogEnd, qs[Ps.fogInfos + 3] = Ms.fogDensity, qs.set(Ms.fogColour, Ps.fogColour), qs[Ps.outputHeight] = Ms.renderHeight, qs.set(Ms.ambientColour … [truncated]
+       const Ms = (0, KF.g)(ss.oO, ss.RB, ss.yB);
```

#### 1040. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8612` → after: `L8612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8612) · [Before (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8612)

```diff
-     return !("atlas" === FF.texture && !cF) || (this.warnOnce(`stride:${FF.id}`, `Lite terrain: material "${FF.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
+     return !("atlas" === ss.texture && !Ms) || (this.warnOnce(`stride:${ss.id}`, `Lite terrain: material "${ss.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
```

#### 1041. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8619-L8620` → after: `L8619-L8620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8619-L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8619-L8620) · [Before (L8619-L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8619-L8620)

```diff
-       const sF = this.pipelineFor(KF.material, KF.packed, cF, KF.resting);
-       sF && (FF.setPipeline(sF), FF.setBindGroup(2, KF.material.bindGroup), this.xY && this.bindShaderPackInputs(FF, KF.material, this.xY, this.prepassOf.has(sF)), IF += this.drawBatch(FF, KF))
+       const as = this.pipelineFor(Ps.material, Ps.packed, Ms, Ps.resting);
+       as && (ss.setPipeline(as), ss.setBindGroup(2, Ps.material.bindGroup), this.WB && this.bindShaderPackInputs(ss, Ps.material, this.WB, this.prepassOf.has(as)), qs += this.drawBatch(ss, Ps))
```

#### 1042. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8629-L8630` → after: `L8629-L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8629-L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8629-L8630) · [Before (L8629-L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8629-L8630)

```diff
-       sF = this.xY;
-     if (!KF || !sF || 0 === this.maskPipelines) return 0;
+       as = this.WB;
+     if (!Ps || !as || 0 === this.maskPipelines) return 0;
```

#### 1043. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8639` → after: `L8639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8639) · [Before (L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8639)

```diff
-         oF && (uF || (uF = FF.beginRenderPass(cF), uF.setBindGroup(0, IF), uF.setBindGroup(1, this.frameBindGroup)), uF.setPipeline(oF), uF.setBindGroup(2, iF.material.bindGroup), this.bindShaderPackInputs(uF, iF.material, sF, !0), AF += this.drawBatch(uF, iF))
+         Fs && (bs || (bs = ss.beginRenderPass(Ms), bs.setBindGroup(0, qs), bs.setBindGroup(1, this.frameBindGroup)), bs.setPipeline(Fs), bs.setBindGroup(2, gs.material.bindGroup), this.bindShaderPackInputs(bs, gs.material, as, !0), Ys += this.drawBatch(bs, gs))
```

#### 1044. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8660` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8660) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8660)

```diff
-       sF = null;
+       as = null;
```

#### 1045. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8666` → after: `L8666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8666) · [Before (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8666)

```diff
-       iF && (iF !== KF && (FF.setPipeline(iF), KF = iF, this.xY && this.bindShaderPackInputs(FF, uF, this.xY)), uF !== sF && (FF.setBindGroup(2, uF.bindGroup), sF = uF), IF += this.geometry.draw(FF, AF, this.lighting))
+       gs && (gs !== Ps && (ss.setPipeline(gs), Ps = gs, this.WB && this.bindShaderPackInputs(ss, bs, this.WB)), bs !== as && (ss.setBindGroup(2, bs.bindGroup), as = bs), qs += this.geometry.draw(ss, Ys, this.lighting))
```

#### 1046. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8673` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8673) · [Before (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8673)

```diff
-   return `${Xs(FF)}|${FF.atlasLayers}|${FF.TcF}|${cF}|${IF}|${KF._colorFormat}|${KF._depthStencilFormat}|${KF._sampleCount}`
+   return `${Ta(ss)}|${ss.atlasLayers}|${ss.jMs}|${Ms}|${qs}|${Ps._colorFormat}|${Ps._depthStencilFormat}|${Ps._sampleCount}`
```

#### 1047. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8696-L8697` → after: `L8696-L8697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8696-L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8696-L8697) · [Before (L8696-L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8696-L8697)

```diff
-       for (let sF = cF + 1; sF < IF; sF++) {
-         const IF = FF[sF],
+       for (let as = Ms + 1; as < qs; as++) {
+         const qs = ss[as],
```

#### 1048. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8699` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8699) · [Before (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8699)

```diff
-         let uF = sF - 1;
+         let bs = as - 1;
```

#### 1049. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8705-L8706` → after: `L8705-L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8705-L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8705-L8706) · [Before (L8705-L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8705-L8706)

```diff
-     const sF = cF + IF >>> 1;
-     if (this.sortRange(FF, cF, sF, KF), this.sortRange(FF, sF, IF, KF), KF * FF[sF - 1].distance <= KF * FF[sF].distance) return;
+     const as = Ms + qs >>> 1;
+     if (this.sortRange(ss, Ms, as, Ps), this.sortRange(ss, as, qs, Ps), Ps * ss[as - 1].distance <= Ps * ss[as].distance) return;
```

#### 1050. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8709` → after: `L8709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8709) · [Before (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8709)

```diff
-     } = this, uF = sF - cF;
+     } = this, bs = as - Ms;
```

#### 1051. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8712` → after: `L8712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8712) · [Before (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8712)

```diff
-       bF = sF,
+       vs = as,
```

#### 1052. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8721` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8721) · [Before (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8721)

```diff
-   let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cF;
+   let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ms;
```

#### 1053. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8732` → after: `L8732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8732) · [Before (L8732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8732)

```diff
-         for (let cF = oF; cF < rF; cF++) FF[KF * sF + cF] >= tr && GF++;
+         for (let Ms = Fs; Ms < zs; Ms++) ss[Ps * as + Ms] >= Jz && Xs++;
```

#### 1054. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8751` → after: `L8751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8751) · [Before (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8751)

```diff
-     return (FF.p_ !== this.builtVersion || this.blockCaster.length !== cF) && (this.build(FF, cF), !0)
+     return (ss.l_ !== this.builtVersion || this.blockCaster.length !== Ms) && (this.build(ss, Ms), !0)
```

#### 1055. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8754` → after: `L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8754) · [Before (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8754)

```diff
-     this.builtVersion = FF.p_;
+     this.builtVersion = ss.l_;
```

#### 1056. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8757-L8758` → after: `L8757-L8758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8757-L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8757-L8758) · [Before (L8757-L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8757-L8758)

```diff
-     for (let sF = 1; sF < cF; sF++) {
-       const cF = this.classify(FF, sF, KF);
+     for (let as = 1; as < Ms; as++) {
+       const Ms = this.classify(ss, as, Ps);
```

#### 1057. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8760` → after: `L8760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8760) · [Before (L8760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8760)

```diff
-         IF[sF] = null === cF ? 0 : wI;
+         qs[as] = null === Ms ? 0 : rq;
```

#### 1058. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8764` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8764) · [Before (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8764)

```diff
-       void 0 === AF && (AF = this.allocate(cF), this.byKey.set(cF.key, AF)), IF[sF] = AF
+       void 0 === Ys && (Ys = this.allocate(Ms), this.byKey.set(Ms.key, Ys)), qs[as] = Ys
```

#### 1059. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8769` → after: `L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8769) · [Before (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8769)

```diff
-     const IF = FF.wcF[cF];
+     const qs = ss.dqs[Ms];
```

#### 1060. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8774` → after: `L8774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8774) · [Before (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8774)

```diff
-       return this.warnOnce(`Sun shadows: no caster option for block ${cF}: ${KF instanceof Error?KF.message:String(KF)}`), null
+       return this.warnOnce(`Sun shadows: no caster option for block ${Ms}: ${Ps instanceof Error?Ps.message:String(Ps)}`), null
```

#### 1061. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8784` → after: `L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8784) · [Before (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8784)

```diff
-         key: `planes:${JSON.stringify(FF)}`,
+         key: `planes:${JSON.stringify(ss)}`,
```

#### 1062. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8788-L8790` → after: `L8788-L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8788-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8788-L8790) · [Before (L8788-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8788-L8790)

```diff
-     if (FF.nQ[cF]) return null;
-     const sF = FF.ZQ[cF] ? FF.M_(cF) : null;
-     if (sF && sF.length >= 6) {
+     if (ss.ko[Ms]) return null;
+     const as = ss.xo[Ms] ? ss.R_(Ms) : null;
+     if (as && as.length >= 6) {
```

#### 1063. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8795-L8798` → after: `L8795-L8798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8795-L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8795-L8798) · [Before (L8795-L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8795-L8798)

```diff
-             sF = [0, 1, 2].map((cF => Math.min(7, Math.floor(8 * FF[IF + cF + 3] - .5))));
-           for (let FF = KF[2]; FF <= sF[2]; FF++)
-             for (let IF = KF[1]; IF <= sF[1]; IF++)
-               for (let AF = KF[0]; AF <= sF[0]; AF++) {
+             as = [0, 1, 2].map((Ms => Math.min(7, Math.floor(8 * ss[qs + Ms + 3] - .5))));
+           for (let ss = Ps[2]; ss <= as[2]; ss++)
+             for (let qs = Ps[1]; qs <= as[1]; qs++)
+               for (let Ys = Ps[0]; Ys <= as[0]; Ys++) {
```

#### 1064. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8804` → after: `L8804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8804) · [Before (L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8804)

```diff
-       }(sF);
+       }(as);
```

#### 1065. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8807` → after: `L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8807) · [Before (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8807)

```diff
-       }(FF) ? wI : FF.every((FF => 0 === FF)) ? null : {
+       }(ss) ? rq : ss.every((ss => 0 === ss)) ? null : {
```

#### 1066. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8809` → after: `L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8809) · [Before (L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8809)

```diff
-         key: `shape:${FF.join(",")}`,
+         key: `shape:${ss.join(",")}`,
```

#### 1067. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8813` → after: `L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8813) · [Before (L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8813)

```diff
-     if (FF.Yq[cF] || !FF.pz[cF]) return null;
+     if (ss.pI[Ms] || !ss.BO[Ms]) return null;
```

#### 1068. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8815-L8816` → after: `L8815-L8816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8815-L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8815-L8816) · [Before (L8815-L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8815-L8816)

```diff
-       const sF = FF.fz[6 * cF + KF];
-       let AF = IF.get(sF);
+       const as = ss.OO[6 * Ms + Ps];
+       let Ys = qs.get(as);
```

#### 1069. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8818` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8818) · [Before (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8818)

```diff
-         if (!FF || FF.Tz) return null;
+         if (!ss || ss.EO) return null;
```

#### 1070. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8820-L8822` → after: `L8820-L8822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8820-L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8820-L8822) · [Before (L8820-L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8820-L8822)

```diff
-           PcF: cF,
-           TcF: IF,
-           qcF: KF
+           rMs: Ms,
+           jMs: qs,
+           wMs: Ps
```

#### 1071. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8825` → after: `L8825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8825) · [Before (L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8825)

```diff
-         const sF = cF[0],
+         const as = Ms[0],
```

#### 1072. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8827-L8828` → after: `L8827-L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8827-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8827-L8828) · [Before (L8827-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8827-L8828)

```diff
-         if (!sF || sF.byteLength < AF) return null;
-         const uF = Math.floor(sF.byteLength / AF),
+         if (!as || as.byteLength < Ys) return null;
+         const bs = Math.floor(as.byteLength / Ys),
```

#### 1073. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8841` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8841) · [Before (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8841)

```diff
-       }(FF.Pz(sF)), IF.set(sF, AF)), AF
+       }(ss.WO(as)), qs.set(as, Ys)), Ys
```

#### 1074. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8846` → after: `L8846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8846) · [Before (L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8846)

```diff
-         return null !== (cF = null === FF || void 0 === FF ? void 0 : FF.width) && void 0 !== cF ? cF : 1
+         return null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.width) && void 0 !== Ms ? Ms : 1
```

#### 1075. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8849` → after: `L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8849) · [Before (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8849)

```diff
-       bF = AF.map((FF => null === FF ? iF : Rr(FF.alpha, FF.width, FF.width, uF)));
+       vs = Ys.map((ss => null === ss ? gs : iz(ss.alpha, ss.width, ss.width, bs)));
```

#### 1076. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8852` → after: `L8852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8852) · [Before (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8852)

```diff
-       key: `cutout:${uF}:${bF.map((FF=>FF.join(","))).join("|")}`,
+       key: `cutout:${bs}:${vs.map((ss=>ss.join(","))).join("|")}`,
```

#### 1077. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8867` → after: `L8867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8867) · [Before (L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8867)

```diff
-         const sF = new Uint32Array(6 * IF);
+         const as = new Uint32Array(6 * qs);
```

#### 1078. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8869-L8870` → after: `L8869-L8870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8869-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8869-L8870) · [Before (L8869-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8869-L8870)

```diff
-           sF.set(FF, cF * IF)
-         })), this.sink(KF, sF), this.writeCaster(cF, vI, KF, 0, FF.size)
+           as.set(ss, Ms * qs)
+         })), this.sink(Ps, as), this.writeCaster(Ms, MP, Ps, 0, ss.size)
```

#### 1079. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8881-L8882` → after: `L8881-L8882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8881-L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8881-L8882) · [Before (L8881-L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8881-L8882)

```diff
-       sF = pr(Math.max(...KF.map((FF => Math.min(FF.width, FF.height))))),
-       AF = FK(sF),
+       as = Dz(Math.max(...Ps.map((ss => Math.min(ss.width, ss.height))))),
+       Ys = qP(as),
```

#### 1080. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8890` → after: `L8890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8890) · [Before (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8890)

```diff
-         const [IF, KF] = FF.tangent, sF = Math.hypot(IF, KF) || 1, AF = IF / sF, uF = KF / sF, iF = FF.centre[0] * uF - FF.centre[1] * AF, bF = new Uint32Array(4);
+         const [qs, Ps] = ss.tangent, as = Math.hypot(qs, Ps) || 1, Ys = qs / as, bs = Ps / as, gs = ss.centre[0] * bs - ss.centre[1] * Ys, vs = new Uint32Array(4);
```

#### 1081. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8892-L8893` → after: `L8892-L8893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8892-L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8892-L8893) · [Before (L8892-L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8892-L8893)

```diff
-       }(FF, IF), 4 * cF), iF.set(Rr(KF[cF].alpha, KF[cF].width, KF[cF].height, sF), bF + cF * AF)
-     })), this.sink(uF, iF), this.writeCaster(FF, WI, uF, cF.length, sF)
+       }(ss, qs), 4 * Ms), gs.set(iz(Ps[Ms].alpha, Ps[Ms].width, Ps[Ms].height, as), vs + Ms * Ys)
+     })), this.sink(bs, gs), this.writeCaster(ss, sP, bs, Ms.length, as)
```

#### 1082. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8897` → after: `L8897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8897) · [Before (L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8897)

```diff
-     return cF || (cF = this.loadTexture(FF).catch((cF => (this.warn(`Sun shadows: no mask for ${FF}: ${cF instanceof Error?cF.message:String(cF)}`), null))), this.textures.set(FF, cF)), cF
+     return Ms || (Ms = this.loadTexture(ss).catch((Ms => (this.warn(`Sun shadows: no mask for ${ss}: ${Ms instanceof Error?Ms.message:String(Ms)}`), null))), this.textures.set(ss, Ms)), Ms
```

#### 1083. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8904-L8905` → after: `L8904-L8905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8904-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8904-L8905) · [Before (L8904-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8904-L8905)

```diff
-   writeCaster(FF, cF, IF, KF, sF) {
-     this.sink(0 + 4 * FF, Uint32Array.of(cF, IF, KF, sF))
+   writeCaster(ss, Ms, qs, Ps, as) {
+     this.sink(0 + 4 * ss, Uint32Array.of(Ms, qs, Ps, as))
```

#### 1084. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8911` → after: `L8911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8911) · [Before (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8911)

```diff
- var Mr = IF(4523);
+ var Gz = qs(4542);
```

#### 1085. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8914` → after: `L8914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8914) · [Before (L8914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8914)

```diff
-   return !FF.Xz && !FF.Bx && !FF.Qz
+   return !ss.SO && !ss.lK && !ss.YO
```

#### 1086. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8928` → after: `L8928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8928) · [Before (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8928)

```diff
-     for (let sF = 0; sF < KK; sF++) this.freePool[sF] = 65535 - sF
+     for (let as = 0; as < YP; as++) this.freePool[as] = 65535 - as
```

#### 1087. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8947` → after: `L8947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8947) · [Before (L8947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8947)

```diff
-     const sF = Math.floor(FF[0] / 32),
+     const as = Math.floor(ss[0] / 32),
```

#### 1088. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8950` → after: `L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8950) · [Before (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8950)

```diff
-     (null === this.eyeChunk || this.eyeChunk[0] !== sF || this.eyeChunk[1] !== AF || this.eyeChunk[2] !== uF) && (this.eyeChunk = [sF, AF, uF], this.follow(cF), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
+     (null === this.eyeChunk || this.eyeChunk[0] !== as || this.eyeChunk[1] !== Ys || this.eyeChunk[2] !== bs) && (this.eyeChunk = [as, Ys, bs], this.follow(Ms), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
```

#### 1089. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8953` → after: `L8953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8953) · [Before (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8953)

```diff
-       FF && (FF.Ix || FF.Bz !== this.slotVersion[iF]) && this.enqueue(iF)
+       ss && (ss.WK || ss.vO !== this.slotVersion[gs]) && this.enqueue(gs)
```

#### 1090. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8973-L8975` → after: `L8973-L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8973-L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8973-L8975) · [Before (L8973-L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8973-L8975)

```diff
-       [IF, KF, sF] = xI;
-     for (let uF = -sF; uF <= sF; uF++)
-       for (let sF = -KF; sF <= KF; sF++)
+       [qs, Ps, as] = nq;
+     for (let bs = -as; bs <= as; bs++)
+       for (let as = -Ps; as <= Ps; as++)
```

#### 1091. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8979` → after: `L8979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8979) · [Before (L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8979)

```diff
-             iF = cF[1] + sF,
+             gs = Ms[1] + as,
```

#### 1092. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8983-L8984` → after: `L8983-L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8983-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L8983-L8984) · [Before (L8983-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L8983-L8984)

```diff
-           if (rF && !rF.Ix && rF.i === IF && rF.j === iF && rF.k === bF) continue;
-           const GF = null !== (AF = FF(IF, iF, bF)) && void 0 !== AF ? AF : null;
+           if (zs && !zs.WK && zs.i === qs && zs.j === gs && zs.k === vs) continue;
+           const Xs = null !== (Ys = ss(qs, gs, vs)) && void 0 !== Ys ? Ys : null;
```

#### 1093. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9007` → after: `L9007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9007) · [Before (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9007)

```diff
-       !cF || cF.Ix || er(cF) ? (this.queued[FF] = 0, this.encodeSlot(FF), IF++) : KF.push(FF)
+       !Ms || Ms.WK || Zz(Ms) ? (this.queued[ss] = 0, this.encodeSlot(ss), qs++) : Ps.push(ss)
```

#### 1094. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9009` → after: `L9009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9009) · [Before (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9009)

```diff
-     for (let sF = KF.length - 1; sF >= 0; sF--) this.queue.push(KF[sF])
+     for (let as = Ps.length - 1; as >= 0; as--) this.queue.push(Ps[as])
```

#### 1095. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9018-L9019` → after: `L9018-L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9018-L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9018-L9019) · [Before (L9018-L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9018-L9019)

```diff
-       [sF, AF, uF] = xI;
-     return Math.abs(FF - KF[0]) <= sF && Math.abs(cF - KF[1]) <= AF && Math.abs(IF - KF[2]) <= uF
+       [as, Ys, bs] = nq;
+     return Math.abs(ss - Ps[0]) <= as && Math.abs(Ms - Ps[1]) <= Ys && Math.abs(qs - Ps[2]) <= bs
```

#### 1096. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9029` → after: `L9029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9029) · [Before (L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9029)

```diff
-     var cF, IF, KF, sF, AF;
+     var Ms, qs, Ps, as, Ys;
```

#### 1097. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9032` → after: `L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9032) · [Before (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9032)

```diff
-     const bF = null !== (cF = null === (IF = this.slotPool[FF]) || void 0 === IF ? void 0 : IF.length) && void 0 !== cF ? cF : 0;
+     const vs = null !== (Ms = null === (qs = this.slotPool[ss]) || void 0 === qs ? void 0 : qs.length) && void 0 !== Ms ? Ms : 0;
```

#### 1098. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9036-L9037` → after: `L9036-L9037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9036-L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9036-L9037) · [Before (L9036-L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9036-L9037)

```diff
-     if (!oF || oF.Ix || !oF.YQ) return this.slotChunk[FF] = null, this.slotVersion[FF] = -1, rF.fill(0), this.writeRecord(FF, rF), void(bF > 0 && this.requeueStarved());
-     this.slotVersion[FF] = oF.Bz;
+     if (!Fs || Fs.WK || !Fs.Vd) return this.slotChunk[ss] = null, this.slotVersion[ss] = -1, zs.fill(0), this.writeRecord(ss, zs), void(vs > 0 && this.requeueStarved());
+     this.slotVersion[ss] = Fs.vO;
```

#### 1099. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9039` → after: `L9039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9039) · [Before (L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9039)

```diff
-     rF[0] = oF.i, rF[1] = oF.j, rF[2] = oF.k, rF[3] = GF, this.writeRecord(FF, rF), null === (KF = this.encoded) || void 0 === KF || KF.call(this, oF), iF && (null !== (sF = null === (AF = this.slotPool[FF]) || void 0 === AF ? void 0 : AF.length) && void 0 !== sF ? sF : 0) < bF & … [truncated]
+     zs[0] = Fs.i, zs[1] = Fs.j, zs[2] = Fs.k, zs[3] = Xs, this.writeRecord(ss, zs), null === (Ps = this.encoded) || void 0 === Ps || Ps.call(this, Fs), gs && (null !== (as = null === (Ys = this.slotPool[ss]) || void 0 === Ys ? void 0 : Ys.length) && void 0 !== as ? as : 0) < vs & … [truncated]
```

#### 1100. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9042-L9043` → after: `L9042-L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9042-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9042-L9043) · [Before (L9042-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9042-L9043)

```diff
-     if (FF.dY) return TI;
-     const sF = this.casters.blockCaster,
+     if (ss.HB) return Lq;
+     const as = this.casters.blockCaster,
```

#### 1101. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9048` → after: `L9048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9048) · [Before (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9048)

```diff
-       } = FF.YQ,
+       } = ss.Vd,
```

#### 1102. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9063-L9064` → after: `L9063-L9064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9063-L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9063-L9064) · [Before (L9063-L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9063-L9064)

```diff
-         KF = FF.bY[SF],
-         uF = KF === Mr.g ? -1 : KF < sF.length ? sF[KF] : 0;
+         Ps = ss.PB[ts],
+         bs = Ps === Gz.f ? -1 : Ps < as.length ? as[Ps] : 0;
```

#### 1103. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9074` → after: `L9074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9074) · [Before (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9074)

```diff
-               if (iF = FF < sF.length ? sF[FF] : 0, 0 === iF) continue
+               if (gs = ss < as.length ? as[ss] : 0, 0 === gs) continue
```

#### 1104. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9082` → after: `L9082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9082) · [Before (L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9082)

```diff
-     return 0 === zF ? TI : 32768 === BF ? dI | JF << 8 : (this.writePoolEntries(cF, IF, KF), this.writeVoxels(HI + cF * OI, kF), XI | JF << 8)
+     return 0 === Os ? Lq : 32768 === is ? Tq | Ds << 8 : (this.writePoolEntries(Ms, qs, Ps), this.writeVoxels(Rq + Ms * yq, ds), lq | Ds << 8)
```

#### 1105. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9087` → after: `L9087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9087) · [Before (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9087)

```diff
-       cells: sF,
+       cells: as,
```

#### 1106. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9106` → after: `L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9106) · [Before (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9106)

```diff
-         const cF = KF[IF + (FF >>> 5)] >>> (31 & FF) & 1 ? sF[rF * yI + FF] : 0;
+         const Ms = Ps[qs + (ss >>> 5)] >>> (31 & ss) & 1 ? as[zs * Aq + ss] : 0;
```

#### 1107. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9116` → after: `L9116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9116) · [Before (L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9116)

```diff
-     for (let sF = 0; sF < qI; sF++) sF !== FF && this.slotPool[sF] && this.slotDistance(sF) > IF && KF.push(sF);
+     for (let as = 0; as < kq; as++) as !== ss && this.slotPool[as] && this.slotDistance(as) > qs && Ps.push(as);
```

#### 1108. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9118` → after: `L9118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9118) · [Before (L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9118)

```diff
-     for (const sF of KF) {
+     for (const as of Ps) {
```

#### 1109. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9120-L9121` → after: `L9120-L9121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9120-L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9120-L9121) · [Before (L9120-L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9120-L9121)

```diff
-       const FF = this.slotChunk[sF];
-       FF && !FF.Ix && FF.YQ && (FF.Bz === this.slotVersion[sF] || er(FF)) && this.encodeSlot(sF, this.victimScratch, !1)
+       const ss = this.slotChunk[as];
+       ss && !ss.WK && ss.Vd && (ss.vO === this.slotVersion[as] || Zz(ss)) && this.encodeSlot(as, this.victimScratch, !1)
```

#### 1110. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9132` → after: `L9132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9132) · [Before (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9132)

```diff
-     this.device = FF, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new zK, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.NG = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = FF.createBuffer({
+     this.device = ss, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new iP, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.ZX = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = ss.createBuffer({
```

#### 1111. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9147` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9147) · [Before (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9147)

```diff
-     KF.TG(FF, cF), IF.forEachSunShadowCaster((FF => {
+     Ps.vX(ss, Ms), qs.forEachSunShadowCaster((ss => {
```

#### 1112. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9150-L9152` → after: `L9150-L9152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9150-L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9150-L9152) · [Before (L9150-L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9150-L9152)

```diff
-     const sF = 0 === KF.parts;
-     if (sF && this.uploadedEmpty) return;
-     this.uploadedEmpty = sF;
+     const as = 0 === Ps.parts;
+     if (as && this.uploadedEmpty) return;
+     this.uploadedEmpty = as;
```

#### 1113. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9158` → after: `L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9158) · [Before (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9158)

```diff
-     AF.writeBuffer(this.frameBuffer, 0, uF, 0, 16385), KF.refs > 0 && AF.writeBuffer(this.frameBuffer, 65540, uF, bK, KF.refs), sF || AF.writeBuffer(this.frameBuffer, 327684, uF, oK, KF.parts * iK)
+     Ys.writeBuffer(this.frameBuffer, 0, bs, 0, 16385), Ps.refs > 0 && Ys.writeBuffer(this.frameBuffer, 65540, bs, zP, Ps.refs), as || Ys.writeBuffer(this.frameBuffer, 327684, bs, XP, Ps.parts * FP)
```

#### 1114. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9166-L9167` → after: `L9166-L9167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9166-L9167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9166-L9167) · [Before (L9166-L9167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9166-L9167)

```diff
-       NG: KF,
-       worldAt: sF,
+       ZX: Ps,
+       worldAt: as,
```

#### 1115. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9173-L9174` → after: `L9173-L9174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9173-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9173-L9174) · [Before (L9173-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9173-L9174)

```diff
-       for (let bF = 0; bF < uF; bF++) iF ? (JK(AF, 16 * bF, KF, sF, this.NG), IF.add(cF, this.NG)) : IF.add(cF, AF, 16 * bF);
-     else IF.add(cF, KF, sF)
+       for (let vs = 0; vs < bs; vs++) gs ? (tP(Ys, 16 * vs, Ps, as, this.ZX), qs.add(Ms, this.ZX)) : qs.add(Ms, Ys, 16 * vs);
+     else qs.add(Ms, Ps, as)
```

#### 1116. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9181` → after: `L9181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9181) · [Before (L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9181)

```diff
-       count: sF,
+       count: as,
```

#### 1117. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9185` → after: `L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9185) · [Before (L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9185)

```diff
-     const iF = `${IF?KF:-1-KF}:${sF}:${null!==AF&&void 0!==AF?AF:""}`;
+     const gs = `${qs?Ps:-1-Ps}:${as}:${null!==Ys&&void 0!==Ys?Ys:""}`;
```

#### 1118. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9191` → after: `L9191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9191) · [Before (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9191)

```diff
-     return bF = this.bake(cF, IF, KF, sF, AF), void 0 !== bF && uF.set(iF, bF), bF
+     return vs = this.bake(Ms, qs, Ps, as, Ys), void 0 !== vs && bs.set(gs, vs), vs
```

#### 1119. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9193` → after: `L9193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9193) · [Before (L9193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9193)

```diff
-   bake(FF, cF, IF, KF, sF) {
+   bake(ss, Ms, qs, Ps, as) {
```

#### 1120. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9196` → after: `L9196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9196) · [Before (L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9196)

```diff
-         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
```

#### 1121. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9198` → after: `L9198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9198) · [Before (L9198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9198)

```diff
-           uF = FF => null !== sF && [0, 1, 2].some((cF => {
+           bs = ss => null !== as && [0, 1, 2].some((Ms => {
```

#### 1122. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9200` → after: `L9200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9200) · [Before (L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9200)

```diff
-             return IF >= sF[0] && IF < sF[1]
+             return qs >= as[0] && qs < as[1]
```

#### 1123. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9246` → after: `L9246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9246) · [Before (L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9246)

```diff
-       }((0, Wu.f)(AF, FF.vertexCount), cF ? FF.indexData : null, IF, KF, sF) : null;
+       }((0, jb.d)(Ys, ss.vertexCount), Ms ? ss.indexData : null, qs, Ps, as) : null;
```

#### 1124. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9270-L9271` → after: `L9270-L9271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9270-L9271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9270-L9271) · [Before (L9270-L9271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9270-L9271)

```diff
-   } = await Fc(FF), sF = new Uint8Array(IF * KF);
-   for (let AF = 0; AF < sF.length; AF++) sF[AF] = cF[4 * AF + 3];
+   } = await qM(ss), as = new Uint8Array(qs * Ps);
+   for (let Ys = 0; Ys < as.length; Ys++) as[Ys] = Ms[4 * Ys + 3];
```

#### 1125. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9275` → after: `L9275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9275) · [Before (L9275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9275)

```diff
-     alpha: sF
+     alpha: as
```

#### 1126. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9293` → after: `L9293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9293) · [Before (L9293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9293)

```diff
-     const [IF, KF, sF] = tK.n;
+     const [qs, Ps, as] = UP.n;
```

#### 1127. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9299` → after: `L9299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9299) · [Before (L9299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9299)

```diff
-         depthOrArrayLayers: sF
+         depthOrArrayLayers: as
```

#### 1128. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9334-L9335` → after: `L9334-L9335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9334-L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9334-L9335) · [Before (L9334-L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9334-L9335)

```diff
-     const KF = null !== (FF = null === (cF = this.casters) || void 0 === cF ? void 0 : cF.planesLoading) && void 0 !== FF ? FF : 0;
-     return KF > 0 && IF.push(`${KF} Lite sun shadow plane casters loading their textures`), IF
+     const Ps = null !== (ss = null === (Ms = this.casters) || void 0 === Ms ? void 0 : Ms.planesLoading) && void 0 !== ss ? ss : 0;
+     return Ps > 0 && qs.push(`${Ps} Lite sun shadow plane casters loading their textures`), qs
```

#### 1129. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9339` → after: `L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9339) · [Before (L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9339)

```diff
-     const sF = Tc.C;
+     const as = LM.u;
```

#### 1130. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9341` → after: `L9341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9341) · [Before (L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9341)

```diff
-       binding: sF.uniform,
+       binding: as.uniform,
```

#### 1131. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9346` → after: `L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9346) · [Before (L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9346)

```diff
-       binding: sF.YQ,
+       binding: as.Vd,
```

#### 1132. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9351` → after: `L9351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9351) · [Before (L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9351)

```diff
-       binding: sF.special,
+       binding: as.special,
```

#### 1133. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9356` → after: `L9356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9356) · [Before (L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9356)

```diff
-       binding: sF.volume,
+       binding: as.volume,
```

#### 1134. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9359` → after: `L9359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9359) · [Before (L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9359)

```diff
-       binding: sF.sampler,
+       binding: as.sampler,
```

#### 1135. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9362` → after: `L9362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9362) · [Before (L9362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9362)

```diff
-       binding: sF.entities,
+       binding: as.entities,
```

#### 1136. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9364` → after: `L9364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9364) · [Before (L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9364)

```diff
-         buffer: null !== (FF = null === (cF = this.entities) || void 0 === cF ? void 0 : cF.frameBuffer) && void 0 !== FF ? FF : this.entityStandIn
+         buffer: null !== (ss = null === (Ms = this.entities) || void 0 === Ms ? void 0 : Ms.frameBuffer) && void 0 !== ss ? ss : this.entityStandIn
```

#### 1137. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9367` → after: `L9367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9367) · [Before (L9367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9367)

```diff
-       binding: sF.entityGrids,
+       binding: as.entityGrids,
```

#### 1138. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9369` → after: `L9369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9369) · [Before (L9369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9369)

```diff
-         buffer: null !== (IF = null === (KF = this.entities) || void 0 === KF ? void 0 : KF.gridBuffer) && void 0 !== IF ? IF : this.entityStandIn
+         buffer: null !== (qs = null === (Ps = this.entities) || void 0 === Ps ? void 0 : Ps.gridBuffer) && void 0 !== qs ? qs : this.entityStandIn
```

#### 1139. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9376` → after: `L9376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9376) · [Before (L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9376)

```diff
-     const sF = null !== (KF = null === IF || void 0 === IF ? void 0 : IF.sunShadowReach()) && void 0 !== KF ? KF : {
+     const as = null !== (Ps = null === qs || void 0 === qs ? void 0 : qs.sunShadowReach()) && void 0 !== Ps ? Ps : {
```

#### 1140. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9380-L9381` → after: `L9380-L9381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9380-L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9380-L9381) · [Before (L9380-L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9380-L9381)

```diff
-     if (!IF || !sF.sunShadow && !sF.airShadow) return void(this.volumeHolds = null);
-     if (FF.NG.PG !== CI) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${FF.NG.PG}; everything is lit.`)));
+     if (!qs || !as.sunShadow && !as.airShadow) return void(this.volumeHolds = null);
+     if (ss.ZX.gX !== Kq) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${ss.ZX.gX}; everything is lit.`)));
```

#### 1141. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9383-L9384` → after: `L9383-L9384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9383-L9384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9383-L9384) · [Before (L9383-L9384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9383-L9384)

```diff
-     this.casters.update(FF.DG, FF.DG.ZQ.length);
-     const uF = FF.rQ;
+     this.casters.update(ss.MX, ss.MX.xo.length);
+     const bs = ss.Cd;
```

#### 1142. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9386` → after: `L9386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9386) · [Before (L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9386)

```diff
-     const iF = (0, tK.x)(this.eye);
+     const gs = (0, UP.v)(this.eye);
```

#### 1143. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9388-L9390` → after: `L9388-L9390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9388-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9388-L9390) · [Before (L9388-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9388-L9390)

```diff
-     const bF = FF.NG.lz;
-     AF.update(this.eye, ((FF, cF, IF) => bF.Oz(FF, cF, IF)), 1);
-     const oF = (0, tK.r)(IF.sunDirection()),
+     const vs = ss.ZX.HO;
+     Ys.update(this.eye, ((ss, Ms, qs) => vs.KO(ss, Ms, qs)), 1);
+     const Fs = (0, UP.q)(qs.sunDirection()),
```

#### 1144. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9394` → after: `L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9394) · [Before (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9394)

```diff
-     this.entitiesThisFrame = null !== this.entities && sF.sunShadow, this.entitiesThisFrame && YK(this.uniformFloats, 8, cF, oF), null !== this.volumeHolds && (this.castersWritten || ar(oF, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWr … [truncated]
+     this.entitiesThisFrame = null !== this.entities && as.sunShadow, this.entitiesThisFrame && JP(this.uniformFloats, 8, Ms, Fs), null !== this.volumeHolds && (this.castersWritten || cz(Fs, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWr … [truncated]
```

#### 1145. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9403-L9407` → after: `L9403-L9407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9403-L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9403-L9407) · [Before (L9403-L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9403-L9407)

```diff
-     const sF = this.stale;
-     for (let AF = 0; AF < sF.length; AF += 4)
-       if (sF[AF] === FF.i && sF[AF + 1] === FF.j && sF[AF + 2] === FF.k) return void(sF[AF + 3] = this.swept);
-     if (16 === sF.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
-     sF.push(FF.i, FF.j, FF.k, this.swept)
+     const as = this.stale;
+     for (let Ys = 0; Ys < as.length; Ys += 4)
+       if (as[Ys] === ss.i && as[Ys + 1] === ss.j && as[Ys + 2] === ss.k) return void(as[Ys + 3] = this.swept);
+     if (16 === as.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
+     as.push(ss.i, ss.j, ss.k, this.swept)
```

#### 1146. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9414-L9416` → after: `L9414-L9416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9414-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9414-L9416) · [Before (L9414-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9414-L9416)

```diff
-     for (let sF = 0; sF < cF.length; sF += 4)
-       if (FF - cF[sF + 3] < tK.h) {
-         for (let FF = 0; FF < 4; FF++) cF[IF + FF] = cF[sF + FF];
+     for (let as = 0; as < Ms.length; as += 4)
+       if (ss - Ms[as + 3] < UP.h) {
+         for (let ss = 0; ss < 4; ss++) Ms[qs + ss] = Ms[as + ss];
```

#### 1147. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9421-L9422` → after: `L9421-L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9421-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9421-L9422) · [Before (L9421-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9421-L9422)

```diff
-     for (let sF = 0; sF < 4; sF++)
-       for (let FF = 0; FF < 3; FF++) KF[16 + 4 * sF + FF] = 4 * sF < IF ? cF[4 * sF + FF] * CI : 0
+     for (let as = 0; as < 4; as++)
+       for (let ss = 0; ss < 3; ss++) Ps[16 + 4 * as + ss] = 4 * as < qs ? Ms[4 * as + ss] * Kq : 0
```

#### 1148. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9440` → after: `L9440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9440) · [Before (L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9440)

```diff
-     const sF = (0, tK.t)(this.volumeHolds, FF);
+     const as = (0, UP.u)(this.volumeHolds, ss);
```

#### 1149. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9442` → after: `L9442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9442) · [Before (L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9442)

```diff
-     const AF = 1 === sF.length && sF[0].size.every(((FF, cF) => FF === tK.n[cF])),
+     const Ys = 1 === as.length && as[0].size.every(((ss, Ms) => ss === UP.n[Ms])),
```

#### 1150. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9453-L9454` → after: `L9453-L9454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9453-L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9453-L9454) · [Before (L9453-L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9453-L9454)

```diff
-     if (AF ? this.swept += tK.h : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, sF.push(...(0, tK.B)(FF, this.slice)), this.slice = (this.slice + 1) % tK.h, this.swept++), 0 === sF.length) … [truncated]
-     const GF = (0, tK.F)(this.workData, cF, sF);
+     if (Ys ? this.swept += UP.h : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, as.push(...(0, UP.w)(ss, this.slice)), this.slice = (this.slice + 1) % UP.h, this.swept++), 0 === as.length) … [truncated]
+     const Xs = (0, UP.x)(this.workData, Ms, as);
```

#### 1151. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9462` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9462) · [Before (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9462)

```diff
-     QF.setPipeline(KF.pipeline), QF.setBindGroup(fK.group, KF.bindGroup), QF.dispatchWorkgroups(Math.ceil(GF / tK.j)), QF.end(), this.device.queue.submit([kF.finish()])
+     os.setPipeline(Ps.pipeline), os.setBindGroup(EP.group, Ps.bindGroup), os.dispatchWorkgroups(Math.ceil(Xs / UP.i)), os.end(), this.device.queue.submit([ds.finish()])
```

#### 1152. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9478` → after: `L9478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9478) · [Before (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9478)

```diff
-           binding: FF.YQ,
+           binding: ss.Vd,
```

#### 1153. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9514` → after: `L9514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9514) · [Before (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9514)

```diff
-           binding: FF.YQ,
+           binding: ss.Vd,
```

#### 1154. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9552` → after: `L9552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9552) · [Before (L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9552)

```diff
-       this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(FF)}`)
+       this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(ss)}`)
```

#### 1155. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9572-L9573` → after: `L9572-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9572-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9572-L9573) · [Before (L9572-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9572-L9573)

```diff
-     return FF.NG.on("chunkAdded", KF), this.stopWindow = () => {
-       FF.NG.removeListener("chunkAdded", KF)
+     return ss.ZX.on("chunkAdded", Ps), this.stopWindow = () => {
+       ss.ZX.removeListener("chunkAdded", Ps)
```

#### 1156. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9577-L9578` → after: `L9577-L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9577-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9577-L9578) · [Before (L9577-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9577-L9578)

```diff
- var Tr = IF(41737),
-   dr = IF(41739);
+ var Hz = qs(41806),
+   Kz = qs(41813);
```

#### 1157. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9587-L9588` → after: `L9587-L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9587-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9587-L9588) · [Before (L9587-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9587-L9588)

```diff
- const Ur = `\n${ps}\n\nconst MAX_STOPS = ${dr.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${dr.c/4}>,\n\tcolor1: array<vec4f, ${dr.c}>,\n\tcolo … [truncated]
- var hr = IF(56438);
+ const Tz = `\n${Qa}\n\nconst MAX_STOPS = ${Kz.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Kz.c/4}>,\n\tcolor1: array<vec4f, ${Kz.c}>,\n\tcolo … [truncated]
+ var lz = qs(56519);
```

#### 1158. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9591-L9592` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9591-L9592) · [Before (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9591-L9592)

```diff
-     this.device = FF, this.system = cF, this.frameIndex = IF, this.bindings = KF, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, hr.g)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSa … [truncated]
-       this.device.queue.writeBuffer(this.ring, FF * dr.f * 4, this.system.ring.records, FF * dr.f, (cF - FF) * dr.f)
+     this.device = ss, this.system = Ms, this.frameIndex = qs, this.bindings = Ps, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, lz.f)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSa … [truncated]
+       this.device.queue.writeBuffer(this.ring, ss * Kz.e * 4, this.system.ring.records, ss * Kz.e, (Ms - ss) * Kz.e)
```

#### 1159. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9595` → after: `L9595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9595) · [Before (L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9595)

```diff
-       name: sF
+       name: as
```

#### 1160. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9598` → after: `L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9598) · [Before (L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9598)

```diff
-       label: `particles-${sF}`,
+       label: `particles-${as}`,
```

#### 1161. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9602-L9603` → after: `L9602-L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9602-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9602-L9603) · [Before (L9602-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9602-L9603)

```diff
-       label: `particles-uniforms-${sF}`,
-       size: 4 * dr.p,
+       label: `particles-uniforms-${as}`,
+       size: 4 * Kz.o,
```

#### 1162. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9608` → after: `L9608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9608) · [Before (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9608)

```diff
-     const cF = (0, hr.e)(this.system, this.uniformBits, FF);
+     const Ms = (0, lz.b)(this.system, this.uniformBits, ss);
```

#### 1163. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9616-L9617` → after: `L9616-L9617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9616-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9616-L9617) · [Before (L9616-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9616-L9617)

```diff
-       label: `particles-ramp-${FF.name}`,
-       size: [dr.j, 1],
+       label: `particles-ramp-${ss.name}`,
+       size: [Kz.k, 1],
```

#### 1164. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9623-L9624` → after: `L9623-L9624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9623-L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9623-L9624) · [Before (L9623-L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9623-L9624)

```diff
-       bytesPerRow: 4 * dr.j
-     }, [dr.j, 1]));
+       bytesPerRow: 4 * Kz.k
+     }, [Kz.k, 1]));
```

#### 1165. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9627` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9627) · [Before (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9627)

```diff
-       label: `particles-${FF.name}`,
+       label: `particles-${ss.name}`,
```

#### 1166. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9676-L9677` → after: `L9676-L9677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9676-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9676-L9677) · [Before (L9676-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9676-L9677)

```diff
-         sF = cF.ring.drawCount();
-       sF > 0 && KF.upload(0, sF), this.systems.set(cF, KF)
+         as = Ms.ring.drawCount();
+       as > 0 && Ps.upload(0, as), this.systems.set(Ms, Ps)
```

#### 1167. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9761` → after: `L9761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9761) · [Before (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9761)

```diff
-   get NoF() {
+   get Hzs() {
```

#### 1168. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9768` → after: `L9768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9768) · [Before (L9768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9768)

```diff
-     return (0, Tr.f)(this.systems.keys(), "Lite")
+     return (0, Hz.h)(this.systems.keys(), "Lite")
```

#### 1169. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9771` → after: `L9771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9771) · [Before (L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9771)

```diff
-     const IF = new Tr.e(FF, cF, this);
+     const qs = new Hz.d(ss, Ms, this);
```

#### 1170. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9774-L9775` → after: `L9774-L9775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9774-L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9774-L9775) · [Before (L9774-L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9774-L9775)

```diff
-   EIF(FF, cF) {
-     for (const IF of this.systems.keys()) IF.EIF(FF, cF)
+   oPs(ss, Ms) {
+     for (const qs of this.systems.keys()) qs.oPs(ss, Ms)
```

#### 1171. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9781-L9784` → after: `L9781-L9784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9781-L9784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9781-L9784) · [Before (L9781-L9784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9781-L9784)

```diff
-     if (cF.texture = IF, cF.pipelines.length = 0, !sc(FF.blendMode)) return this.warnOnce(`blend:${FF.blendMode}`, `particle blend mode ${FF.blendMode} is not drawn (${FF.name})`), !0;
-     const KF = (0, ZF.j)(FF.blendMode);
-     for (const sF of KF) {
-       const FF = this.pipelineFor(sF);
+     if (Ms.texture = qs, Ms.pipelines.length = 0, !bM(ss.blendMode)) return this.warnOnce(`blend:${ss.blendMode}`, `particle blend mode ${ss.blendMode} is not drawn (${ss.name})`), !0;
+     const Ps = (0, Ns.m)(ss.blendMode);
+     for (const as of Ps) {
+       const ss = this.pipelineFor(as);
```

#### 1172. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9806-L9807` → after: `L9806-L9807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9806-L9807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9806-L9807) · [Before (L9806-L9807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9806-L9807)

```diff
-       const sF = 64 * KF.frameIndex;
-       KF.count = FF.ring.drawCount(), Or(FF, this.frameData, this.frameBits, sF), IF = Math.max(IF, sF + 64), this.draws.push(KF)
+       const as = 64 * Ps.frameIndex;
+       Ps.count = ss.ring.drawCount(), Lz(ss, this.frameData, this.frameBits, as), qs = Math.max(qs, as + 64), this.draws.push(Ps)
```

#### 1173. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9816` → after: `L9816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9816) · [Before (L9816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9816)

```diff
-       for (const sF of KF.pipelines) sF !== IF && (FF.setPipeline(sF), IF = sF), FF.draw(4, KF.count), cF++
+       for (const as of Ps.pipelines) as !== qs && (ss.setPipeline(as), qs = as), ss.draw(4, Ps.count), Ms++
```

#### 1174. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9822` → after: `L9822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9822) · [Before (L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9822)

```diff
-     const cF = `${FF._colorFormat}|${FF._depthStencilFormat}|${FF._depthCompare}|${FF._sampleCount}`;
+     const Ms = `${ss._colorFormat}|${ss._depthStencilFormat}|${ss._depthCompare}|${ss._sampleCount}`;
```

#### 1175. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9832-L9834` → after: `L9832-L9834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9832-L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9832-L9834) · [Before (L9832-L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9832-L9834)

```diff
-     const sF = this.target,
-       AF = FF === ZF.c,
-       uF = null !== (cF = sF._depthCompare) && void 0 !== cF ? cF : Mc,
+     const as = this.target,
+       Ys = ss === Ns.e,
+       bs = null !== (Ms = as._depthCompare) && void 0 !== Ms ? Ms : cM,
```

#### 1176. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9839` → after: `L9839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9839) · [Before (L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9839)

```diff
-       label: `particles-${FF}`,
+       label: `particles-${ss}`,
```

#### 1177. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9851` → after: `L9851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9851) · [Before (L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9851)

```diff
-       }, sF, Ac((0, ZF.g)(FF))),
+       }, as, gM((0, Ns.i)(ss))),
```

#### 1178. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9856-L9857` → after: `L9856-L9857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9856-L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9856-L9857) · [Before (L9856-L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9856-L9857)

```diff
-       depthStencil: sF._depthStencilFormat ? {
-         format: sF._depthStencilFormat,
+       depthStencil: as._depthStencilFormat ? {
+         format: as._depthStencilFormat,
```

#### 1179. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9862` → after: `L9862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9862) · [Before (L9862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9862)

```diff
-         count: sF._sampleCount
+         count: as._sampleCount
```

#### 1180. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9867` → after: `L9867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9867) · [Before (L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9867)

```diff
-       IF.set(FF, !1), console.error("Lite particle pipeline failed", cF), rc(iF, "particles", `blend-${FF}`, cF)
+       qs.set(ss, !1), console.error("Lite particle pipeline failed", Ms), dM(gs, "particles", `blend-${ss}`, Ms)
```

#### 1181. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9902-L9903` → after: `L9902-L9903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9902-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9902-L9903) · [Before (L9902-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9902-L9903)

```diff
-   constructor(FF, cF, IF, KF, sF) {
-     this.lite = FF, this.canvas = cF, this.info = IF, this.resources = sF, this.RuF = !1, this.needPOTTextures = !1, this.vcF = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
+   constructor(ss, Ms, qs, Ps, as) {
+     this.lite = ss, this.canvas = Ms, this.info = qs, this.resources = as, this.wbs = !1, this.needPOTTextures = !1, this.Dqs = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
```

#### 1182. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9919` → after: `L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9919) · [Before (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9919)

```diff
-     this.lite = FF, (0, OF.o)(FF, this.renderWidth, this.renderHeight)
+     this.lite = ss, (0, Rs.q)(ss, this.renderWidth, this.renderHeight)
```

#### 1183. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9935-L9936` → after: `L9935-L9936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9935-L9936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9935-L9936) · [Before (L9935-L9936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9935-L9936)

```diff
-     const sF = this.lite;
-     if (null === sF) return !0;
+     const as = this.lite;
+     if (null === as) return !0;
```

#### 1184. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9938` → after: `L9938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9938) · [Before (L9938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9938)

```diff
-       (0, OF.o)(sF, FF, cF)
+       (0, Rs.q)(as, ss, Ms)
```

#### 1185. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9943` → after: `L9943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9943) · [Before (L9943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9943)

```diff
-           (0, OF.o)(sF, IF, KF)
+           (0, Rs.q)(as, qs, Ps)
```

#### 1186. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9971` → after: `L9971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9971) · [Before (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9971)

```diff
-   IIF(FF, cF) {
+   Zqs(ss, Ms) {
```

#### 1187. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9973` → after: `L9973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9973) · [Before (L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9973)

```diff
-     return null !== (IF = this.resources.IIF.get(FF)) && void 0 !== IF ? IF : new kc(this.resources, FF, cF)
+     return null !== (qs = this.resources.Zqs.get(ss)) && void 0 !== qs ? qs : new BM(this.resources, ss, Ms)
```

#### 1188. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9992` → after: `L9992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9992) · [Before (L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9992)

```diff
-     this.canvas = cF, this.options = IF, this.OsF = void 0, this.backendName = "WebGPU (Lite)", this.pIF = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new jr, this.lastFrameTime = 0, this.engine = void 0, this.bB = void 0, th … [truncated]
+     this.canvas = Ms, this.options = qs, this.BYs = void 0, this.backendName = "WebGPU (Lite)", this.Aqs = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new yz, this.lastFrameTime = 0, this.engine = void 0, this.mO = void 0, th … [truncated]
```

#### 1189. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9994` → after: `L9994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9994) · [Before (L9994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9994)

```diff
-       resources: sF,
+       resources: as,
```

#### 1190. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9997-L9999` → after: `L9997-L9999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9997-L9999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L9997-L9999) · [Before (L9997-L9999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L9997-L9999)

```diff
-     this.resources = sF, this.particles = FF.particles, this.OsF = new Zr(FF.engine, cF, KF, FF.device.limits, sF), (0, LF.G)({
-       nu: FF => {
-         qF(FF) && sF.textureSlot(FF)
+     this.resources = as, this.particles = ss.particles, this.BYs = new Rz(ss.engine, Ms, Ps, ss.device.limits, as), (0, ps.F)({
+       fb: ss => {
+         Is(ss) && as.textureSlot(ss)
```

#### 1191. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10001` → after: `L10001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10001) · [Before (L10001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10001)

```diff
-       loaded: FF => qF(FF) ? sF.textureLoaded(FF) : null,
+       loaded: ss => Is(ss) ? as.textureLoaded(ss) : null,
```

#### 1192. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10003` → after: `L10003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10003) · [Before (L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10003)

```diff
-         qF(FF) && sF.canvasUpdated(FF, cF, IF)
+         Is(ss) && as.canvasUpdated(ss, Ms, qs)
```

#### 1193. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10005` → after: `L10005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10005) · [Before (L10005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10005)

```diff
-     }), this.pIF = AF.pIF, this.modelMeshes = AF.modelMeshes
+     }), this.Aqs = Ys.Aqs, this.modelMeshes = Ys.modelMeshes
```

#### 1194. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10017` → after: `L10017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10017) · [Before (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10017)

```diff
-     this.engine = FF.engine, this.bB = FF.bB, this.sceneTask = FF.sceneTask, this.device = FF.device, this.liteTerrain = FF.terrain, this.meshes = FF.meshes, this.sunShadow = FF.sunShadow, this.shaderPackSky = FF.shaderPackSky;
+     this.engine = ss.engine, this.mO = ss.mO, this.sceneTask = ss.sceneTask, this.device = ss.device, this.liteTerrain = ss.terrain, this.meshes = ss.meshes, this.sunShadow = ss.sunShadow, this.shaderPackSky = ss.shaderPackSky;
```

#### 1195. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10022` → after: `L10022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10022) · [Before (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10022)

```diff
-     })), FF.bB.camera = this.camera
+     })), ss.mO.camera = this.camera
```

#### 1196. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10025` → after: `L10025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10025) · [Before (L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10025)

```diff
-     var FF, cF, IF, KF, sF;
+     var ss, Ms, qs, Ps, as;
```

#### 1197. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10027` → after: `L10027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10027) · [Before (L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10027)

```diff
-     this.halted = !0, this.liteTerrain.retire(), null === (FF = this.sunShadow) || void 0 === FF || FF.dispose(), this.OsF.detach();
+     this.halted = !0, this.liteTerrain.retire(), null === (ss = this.sunShadow) || void 0 === ss || ss.dispose(), this.BYs.detach();
```

#### 1198. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10034-L10035` → after: `L10034-L10035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10034-L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10034-L10035) · [Before (L10034-L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10034-L10035)

```diff
-         width: this.OsF.renderWidth,
-         height: this.OsF.renderHeight
+         width: this.BYs.renderWidth,
+         height: this.BYs.renderHeight
```

#### 1199. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10041` → after: `L10041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10041) · [Before (L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10041)

```diff
-       this.resources.rebind(iF, bF), this.particles.rebind(bF), this.pIF.dropSteady();
+       this.resources.rebind(gs, vs), this.particles.rebind(vs), this.Aqs.dropSteady();
```

#### 1200. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10045` → after: `L10045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10045) · [Before (L10045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10045)

```diff
-           pIF: this.pIF,
+           Aqs: this.Aqs,
```

#### 1201. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10050` → after: `L10050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10050) · [Before (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10050)

```diff
-       if (null !== IF) throw new Error(`WebGPU device lost while Lite was rebuilding (${IF.reason}): ${IF.message}`);
+       if (null !== qs) throw new Error(`WebGPU device lost while Lite was rebuilding (${qs.reason}): ${qs.message}`);
```

#### 1202. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10053` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10053) · [Before (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10053)

```diff
-         g: sF,
+         g: as,
```

#### 1203. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10055-L10056` → after: `L10055-L10056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10055-L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10055-L10056) · [Before (L10055-L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10055-L10056)

```diff
-       } = this.bB.clearColor;
-       this.install(cF), this.setClearColour(KF, sF, AF), this.OsF.rebind(iF)
+       } = this.mO.clearColor;
+       this.install(Ms), this.setClearColour(Ps, as, Ys), this.BYs.rebind(gs)
```

#### 1204. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10060` → after: `L10060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10060) · [Before (L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10060)

```diff
-     return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (cF = this.UG) || void 0 === cF || cF.resize(), null === (IF = this.UG) || void 0 === IF || null === (KF = IF.Nk) || void 0 === KF || null === (sF = KF.sL) || void 0 === sF || sF.remeshForRendere … [truncated]
+     return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (Ms = this.OX) || void 0 === Ms || Ms.resize(), null === (qs = this.OX) || void 0 === qs || null === (Ps = qs.Wd) || void 0 === Ps || null === (as = Ps.uE) || void 0 === as || as.remeshForRendere … [truncated]
```

#### 1205. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10080-L10081` → after: `L10080-L10081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10080-L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10080-L10081) · [Before (L10080-L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10080-L10081)

```diff
-     this.UG = FF, this.modelMeshes.attach(FF.model, FF.sceneMirror);
-     const cF = FF.bB;
+     this.OX = ss, this.modelMeshes.attach(ss.model, ss.sceneMirror);
+     const Ms = ss.mO;
```

#### 1206. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10090` → after: `L10090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10090) · [Before (L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10090)

```diff
-     if (this.yG) {
+     if (this.XX) {
```

#### 1207. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10092` → after: `L10092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10092) · [Before (L10092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10092)

```diff
-         this.OsF.cL(), FF.bB.render()
+         this.BYs.yE(), ss.mO.render()
```

#### 1208. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10107` → after: `L10107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10107) · [Before (L10107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10107)

```diff
-     const sF = [...this.particles.describePendingWork(), ...null !== (FF = null === (cF = this.sunShadow) || void 0 === cF ? void 0 : cF.describePendingWork()) && void 0 !== FF ? FF : []],
+     const as = [...this.particles.describePendingWork(), ...null !== (ss = null === (Ms = this.sunShadow) || void 0 === Ms ? void 0 : Ms.describePendingWork()) && void 0 !== ss ? ss : []],
```

#### 1209. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10109` → after: `L10109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10109) · [Before (L10109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10109)

```diff
-     AF > 0 && sF.push(`${AF} Lite pipelines compiling`);
+     Ys > 0 && as.push(`${Ys} Lite pipelines compiling`);
```

#### 1210. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10111` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10111) · [Before (L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10111)

```diff
-     uF > 0 && sF.push(`${uF} Lite terrain buffers awaiting their out-of-memory verdict`);
+     bs > 0 && as.push(`${bs} Lite terrain buffers awaiting their out-of-memory verdict`);
```

#### 1211. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10113` → after: `L10113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10113) · [Before (L10113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10113)

```diff
-     return iF > 0 && sF.push(`${iF} Lite textures loading`), sF
+     return gs > 0 && as.push(`${gs} Lite textures loading`), as
```

#### 1212. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10119` → after: `L10119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10119) · [Before (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10119)

```diff
-     var IF, KF, sF, AF, uF, iF, bF;
+     var qs, Ps, as, Ys, bs, gs, vs;
```

#### 1213. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10121` → after: `L10121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10121) · [Before (L10121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10121)

```diff
-     this.camera.copyFromView(oF), this.setClearColour(oF.clearColour[0], oF.clearColour[1], oF.clearColour[2]), null === (IF = this.sunShadow) || void 0 === IF || IF.prepare(FF.Nk, oF.eye, null !== (KF = FF.Nk.xY) && void 0 !== KF ? KF : null), this.shaderPackSky.prepare(oF, FF.m … [truncated]
+     this.camera.copyFromView(Fs), this.setClearColour(Fs.clearColour[0], Fs.clearColour[1], Fs.clearColour[2]), null === (qs = this.sunShadow) || void 0 === qs || qs.prepare(ss.Wd, Fs.eye, null !== (Ps = ss.Wd.WB) && void 0 !== Ps ? Ps : null), this.shaderPackSky.prepare(Fs, ss.m … [truncated]
```

#### 1214. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10125` → after: `L10125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10125) · [Before (L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10125)

```diff
-       (0, OF.l)(this.engine, this.lastFrameTime > 0 ? rF - this.lastFrameTime : 0)
+       (0, Rs.m)(this.engine, this.lastFrameTime > 0 ? zs - this.lastFrameTime : 0)
```

#### 1215. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10132` → after: `L10132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10132) · [Before (L10132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10132)

```diff
-     const KF = this.bB.clearColor;
+     const Ps = this.mO.clearColor;
```

#### 1216. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10149` → after: `L10149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10149) · [Before (L10149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10149)

```diff
-     sF = {
+     as = {
```

#### 1217. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10159` → after: `L10159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10159) · [Before (L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10159)

```diff
-     const IF = new Nr(await cG(AF, uF, cF, null), FF, cF, sF),
+     const qs = new Cz(await rz(Ys, bs, Ms, null), ss, Ms, as),
```

#### 1218. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10166` → after: `L10166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10166) · [Before (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10166)

```diff
-       throw Object.assign(new Error(`${Er} (${FF}): ${cF}`), {
+       throw Object.assign(new Error(`${hz} (${ss}): ${Ms}`), {
```

#### 1219. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10172` → after: `L10172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10172) · [Before (L10172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10172)

```diff
-     throw uF.destroy(), null === iF() ? bF : (0, Qo.c)(bF, "device")
+     throw bs.destroy(), null === gs() ? vs : (0, XF.e)(vs, "device")
```

#### 1220. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10179` → after: `L10179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10179) · [Before (L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10179)

```diff
-   if (!FF) throw (0, Qo.c)(new Error("No WebGPU adapter"), "no_adapter");
+   if (!ss) throw (0, XF.e)(new Error("No WebGPU adapter"), "no_adapter");
```

#### 1221. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10183` → after: `L10183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10183) · [Before (L10183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10183)

```diff
-   let sF;
+   let as;
```

#### 1222. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10185-L10186` → after: `L10185-L10186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10185-L10186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10185-L10186) · [Before (L10185-L10186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10185-L10186)

```diff
-     sF = await (0, OF.f)(FF, {
-       msaaSamples: cF.eZ ? 4 : 1,
+     as = await (0, Rs.g)(ss, {
+       msaaSamples: Ms.pC ? 4 : 1,
```

#### 1223. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10191` → after: `L10191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10191) · [Before (L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10191)

```diff
-     throw (0, Qo.c)(uF, "#47" === (null === (AF = uF) || void 0 === AF ? void 0 : AF.message) ? "no_adapter" : "device")
+     throw (0, XF.e)(bs, "#47" === (null === (Ys = bs) || void 0 === Ys ? void 0 : Ys.message) ? "no_adapter" : "device")
```

#### 1224. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10194` → after: `L10194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10194) · [Before (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10194)

```diff
-   return null !== IF && (0, OF.o)(sF, IF.width, IF.height), sF
+   return null !== qs && (0, Rs.q)(as, qs.width, qs.height), as
```

#### 1225. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10200` → after: `L10200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10200) · [Before (L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10200)

```diff
-     cF = FF, console.error(`WebGPU device lost (${FF.reason}): ${FF.message}`)
+     Ms = ss, console.error(`WebGPU device lost (${ss.reason}): ${ss.message}`)
```

#### 1226. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10204` → after: `L10204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10204) · [Before (L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10204)

```diff
-   var sF, AF;
+   var as, Ys;
```

#### 1227. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10210` → after: `L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10210) · [Before (L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10210)

```diff
-     oF = null !== (sF = null === KF || void 0 === KF ? void 0 : KF.resources) && void 0 !== sF ? sF : new ro(FF, cF),
+     Fs = null !== (as = null === Ps || void 0 === Ps ? void 0 : Ps.resources) && void 0 !== as ? as : new vF(ss, Ms),
```

#### 1228. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10215` → after: `L10215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10215) · [Before (L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10215)

```diff
-         if (KF._targetSignature === cF) return null !== (IF = KF._sceneBG) && void 0 !== IF ? IF : null
+         if (Ps._targetSignature === Ms) return null !== (qs = Ps._sceneBG) && void 0 !== qs ? qs : null
```

#### 1229. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10218-L10219` → after: `L10218-L10219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10218-L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10218-L10219) · [Before (L10218-L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10218-L10219)

```diff
-     }(bF, FF)), null === KF || void 0 === KF ? void 0 : KF.pIF, null === KF || void 0 === KF ? void 0 : KF.modelMeshes),
-     kF = null !== (AF = null === KF || void 0 === KF ? void 0 : KF.particles) && void 0 !== AF ? AF : new nr(cF, oF);
+     }(vs, ss)), null === Ps || void 0 === Ps ? void 0 : Ps.Aqs, null === Ps || void 0 === Ps ? void 0 : Ps.modelMeshes),
+     ds = null !== (Ys = null === Ps || void 0 === Ps ? void 0 : Ps.particles) && void 0 !== Ys ? Ys : new fz(Ms, Fs);
```

#### 1230. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10232` → after: `L10232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10232) · [Before (L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10232)

```diff
-       if ("bB" === cF.name) return cF;
+       if ("mO" === Ms.name) return Ms;
```

#### 1231. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10241` → after: `L10241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10241) · [Before (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10241)

```diff
-     bB: bF,
+     mO: vs,
```

#### 1232. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10252` → after: `L10252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10252) · [Before (L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10252)

```diff
- }, 39128: (FF, cF, IF) => {
+ }, 39036: (ss, Ms, qs) => {
```

#### 1233. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10255-L10261` → after: `L10256-L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10256-L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10256-L10262) · [Before (L10255-L10261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10255-L10261)

```diff
-     D: () => bF,
-     F: () => uF,
-     G: () => VF,
-     K: () => BF,
-     O: () => JF,
-     Q: () => SF,
-     e: () => sF,
+     E: () => Ds,
+     I: () => ts,
+     b: () => as,
+     c: () => Ps,
+     d: () => Os,
+     f: () => os,
+     g: () => Zs,
```

#### 1234. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10265-L10267` → after: `L10265-L10267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10265-L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10265-L10267) · [Before (L10265-L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10265-L10267)

```diff
-     o: () => tF,
-     p: () => rF,
-     t: () => GF,
+     n: () => Ys,
+     q: () => Fs,
+     u: () => gs,
```

#### 1235. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10272` → after: `L10272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10272) · [Before (L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10272)

```diff
-     sF = 0,
+     as = 0,
```

#### 1236. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10277` → after: `L10277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10277) · [Before (L10277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10277)

```diff
-       YQ: 4,
+       Vd: 4,
```

#### 1237. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10332` → after: `L10332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10332) · [Before (L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10332)

```diff
-         return `    ${cF}: ${IF},\n`
+         return `    ${Ms}: ${qs},\n`
```

#### 1238. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10334` → after: `L10334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10334) · [Before (L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10334)

```diff
-       cF = `@group(${KF})`,
+       Ms = `@group(${Ps})`,
```

#### 1239. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10336` → after: `L10336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10336) · [Before (L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10336)

```diff
-     return `struct ${kF} {\n${FF}}\n${cF} @binding(${sF}) var<uniform> ${QF}: ${kF};\n${cF} @binding(${IF.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${cF} @binding(${IF.sampler}) var bloxdNoiseSampler: sampler;\n`
+     return `struct ${ds} {\n${ss}}\n${Ms} @binding(${as}) var<uniform> ${os}: ${ds};\n${Ms} @binding(${qs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Ms} @binding(${qs.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 1240. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10350-L10351` → after: `L10350-L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10350-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10350-L10351) · [Before (L10350-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10350-L10351)

```diff
-       [KF, sF, AF, uF, iF, bF] = YF;
-     IF.setFloat32(KF.offset, cF.seconds, !0), IF.setUint32(sF.offset, cF.lit ? 1 : 0, !0);
+       [Ps, as, Ys, bs, gs, vs] = Bs;
+     qs.setFloat32(Ps.offset, Ms.seconds, !0), qs.setUint32(as.offset, Ms.lit ? 1 : 0, !0);
```

#### 1241. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10360` → after: `L10360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10360) · [Before (L10360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10360)

```diff
-         rotation: sF
+         rotation: as
```

#### 1242. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10362` → after: `L10362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/270.js#L10362) · [Before (L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/270.js#L10362)

```diff
-       cF[IF] = 65535 & KF | (3 & sF) << 16
+       Ms[qs] = 65535 & Ps | (3 & as) << 16
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   39163: (FF, cF, IF) => {
+   39062: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/271.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/271.js#L9)

```diff
-       e: () => sF,
+       e: () => as,
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L11` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/271.js#L11-L12) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/271.js#L11)

```diff
-       j: () => rF,
+       h: () => zs,
+       i: () => gs,
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L13-L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/271.js#L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/271.js#L13-L14)

```diff
-       l: () => uF,
-       o: () => oF,
+       m: () => Fs,
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/271.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/271.js#L18)

```diff
-     const sF = "https://discord.gg/playbloxd";
+     const as = "https://discord.gg/playbloxd";
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/271.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/271.js#L31-L32)

```diff
-         title: `wasmUnsupported:${FF}Title`,
-         help: `wasmUnsupported:${FF}Help${cF?"App":""}`,
+         title: `wasmUnsupported:${ss}Title`,
+         help: `wasmUnsupported:${ss}Help${Ms?"App":""}`,
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/271.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/271.js#L51)

```diff
-         help: cF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
+         help: Ms ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/271.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/271.js#L58)

```diff
-         title: `wasmUnsupported:${FF}Title`,
+         title: `wasmUnsupported:${ss}Title`,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   39181: (FF, cF, IF) => {
+   39078: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L8)

```diff
-     IF(39187);
+     qs(39080);
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L10-L12)

```diff
-       sF = IF(83),
-       AF = IF(1955),
-       uF = IF(1294),
+       as = qs(60),
+       Ys = qs(2052),
+       bs = qs(1345),
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L14-L34` → after: `L14-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L14-L34) · [Before (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L14-L34)

```diff
-       bF = IF(4942),
-       oF = IF(1322),
-       rF = IF(1400),
-       GF = IF(5910),
-       kF = IF(1714),
-       QF = IF(39191),
-       YF = IF(1393),
-       zF = IF(137),
-       BF = IF(1775),
-       JF = IF(26),
-       SF = IF(1716),
-       VF = IF(741),
-       tF = IF(6632),
-       RF = IF(144),
-       pF = IF(771),
-       fF = IF(432),
- ... (5 more removed lines; see GitHub link above)
+       vs = qs(4947),
+       Fs = qs(1377),
+       zs = qs(1480),
+       Xs = qs(5916),
+       ds = qs(1785),
+       os = qs(39086),
+       Bs = qs(1467),
+       Os = qs(105),
+       is = qs(1855),
+       Ds = qs(25),
+       ts = qs(1793),
+       Gs = qs(766),
+       Zs = qs(6631),
+       Us = qs(107),
+       Qs = qs(789),
+       Ws = qs(422),
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L45)

```diff
-       } = (0, YF.F)(), dF = (0, BF.useNavigatePreserveSearch)(), [XF, yF] = (0, sF.useState)("Enter"), [lF, HF] = (0, sF.useState)(""), OF = sF.useRef(null), UF = null === (cF = RF.d[aF]) || void 0 === cF ? void 0 : cF.showWorldsInsteadOfCustomLobbies, hF = UF ? 1 : null === (IF  … [truncated]
+       } = (0, Bs.H)(), Ls = (0, is.useNavigatePreserveSearch)(), [Ts, ls] = (0, as.useState)("Enter"), [As, fs] = (0, as.useState)(""), Rs = as.useRef(null), ys = null === (Ms = Us.c[ns]) || void 0 === Ms ? void 0 : Ms.showWorldsInsteadOfCustomLobbies, Cs = ys ? 1 : null === (qs  … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L81)

```diff
-       const [jF, NF] = (0, sF.useState)(ZF), [wF, EF] = (0, sF.useState)(null);
+       const [us, Vs] = (0, as.useState)(Ns), [ws, rs] = (0, as.useState)(null);
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L121-L123` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L121-L123) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L121-L123)

```diff
-       }(0, sF.useEffect)((() => {
-         GF.e.getNewStarterName().then((FF => {
-           NF((cF => "" !== cF.baseOptions.name ? cF : {
+       }(0, as.useEffect)((() => {
+         Xs.b.getNewStarterName().then((ss => {
+           Vs((Ms => "" !== Ms.baseOptions.name ? Ms : {
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L133-L134)

```diff
-       }), []), (0, sF.useEffect)((() => {
-         "customSchematic" === jF.mapOptions.mapType && null === wF && (0, oF.postJsonWithMetricsCookiesAndJsonResponse)(`${rF.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+       }), []), (0, as.useEffect)((() => {
+         "customSchematic" === us.mapOptions.mapType && null === ws && (0, Fs.postJsonWithMetricsCookiesAndJsonResponse)(`${zs.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L144)

```diff
-             pR: FF => {
+             WU: ss => {
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L150)

```diff
-             pR: FF => {
+             WU: ss => {
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/272.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/272.js#L156)

```diff
-             pR: FF => {
+             WU: ss => {
```
