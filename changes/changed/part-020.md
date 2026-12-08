# Changed — Bundle Modifications Report (Part 020 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `20 / 82` (**345** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (433 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 377. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2306-L2308` → after: `L14608-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14608-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14608-L14611) · [Before (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2306-L2308)

```diff
-       getRotationMatrix() {
-         const xx = new lx;
-         return this.getRotationMatrixToRef(xx), xx
+     };
+     class fG {
+       constructor() {
+         this.count = 0, this._chunks = []
```

#### 378. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2310-L2317` → after: `L14613-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14613-L14617) · [Before (L2310-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2310-L2317)

```diff
-       getRotationMatrixToRef(xx) {
-         const px = Ix.rN[0];
-         if (!this.decompose(px)) return lx.IdentityToRef(xx), xx;
-         const gx = this._m,
-           Zx = 1 / px._x,
-           Px = 1 / px._y,
-           Ux = 1 / px._z;
-         return lx.FromValuesToRef(gx[0] * Zx, gx[1] * Zx, gx[2] * Zx, 0, gx[4] * Px, gx[5] * Px, gx[6] * Px, 0, gx[8] * Ux, gx[9] * Ux, gx[10] * Ux, 0, 0, 0, 0, 1, xx), xx
+       write() {
+         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
+         if (0 === JP.length) return this;
+         const AP = JP.join("");
+         return this._chunks.push(AP), this.count += AP.length, this
```

#### 379. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2319-L2321` → after: `L14619-L14620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14619-L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14619-L14620) · [Before (L2319-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2319-L2321)

```diff
-       toggleModelMatrixHandInPlace() {
-         const xx = this._m;
-         return xx[2] *= -1, xx[6] *= -1, xx[8] *= -1, xx[9] *= -1, xx[14] *= -1, this.markAsUpdated(), this
+       toString() {
+         return this._chunks.join("")
```

#### 380. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2323-L2325` → after: `L14622-L14623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14622-L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14622-L14623) · [Before (L2323-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2323-L2325)

```diff
-       toggleProjectionMatrixHandInPlace() {
-         const xx = this._m;
-         return xx[8] *= -1, xx[9] *= -1, xx[10] *= -1, xx[11] *= -1, this.markAsUpdated(), this
+       clear() {
+         this._chunks = [], this.count = 0
```

#### 381. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2327-L2328` → after: `L14625-L14629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14625-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14625-L14629) · [Before (L2327-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2327-L2328)

```diff
-       _convertProjectionToHalfZRangeInPlace() {
-         return this.multiplyToRef(vx, this), this
+     }
+     class sG {
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this._sink = PP, this._opts = JP, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
```

#### 382. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2330-L2333` → after: `L14631-L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14631-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14631-L14638) · [Before (L2330-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2330-L2333)

```diff
-       static FromArray(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const gx = new lx;
-         return lx.FromArrayToRef(xx, px, gx), gx
+       write() {
+         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
+         if (0 === JP.length) return this;
+         const AP = JP.join("");
+         if (0 === AP.length) return this;
+         this._pending += AP, this._pendingChars += AP.length;
+         const fP = this._opts.flushChars ?? 65536;
+         return this._pendingChars >= fP && this.flush(), this
```

#### 383. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2335-L2337` → after: `L14640-L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14640-L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14640-L14643) · [Before (L2335-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2335-L2337)

```diff
-       static FromArrayToRef(xx, px, gx) {
-         for (let Zx = 0; Zx < 16; Zx++) gx._m[Zx] = xx[Zx + px];
-         return gx.markAsUpdated(), gx
+       flush() {
+         if (0 === this._pendingChars) return this;
+         const PP = this._encoder.encode(this._pending);
+         return this._sink.push(PP), this.count += PP.length, this._pending = "", this._pendingChars = 0, this
```

#### 384. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2339-L2340` → after: `L14645-L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14645-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14645-L14646) · [Before (L2339-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2339-L2340)

```diff
-       static FromFloat32ArrayToRefScaled(xx, px, gx, Zx) {
-         return Zx._m[0] = xx[0 + px] * gx, Zx._m[1] = xx[1 + px] * gx, Zx._m[2] = xx[2 + px] * gx, Zx._m[3] = xx[3 + px] * gx, Zx._m[4] = xx[4 + px] * gx, Zx._m[5] = xx[5 + px] * gx, Zx._m[6] = xx[6 + px] * gx, Zx._m[7] = xx[7 + px] * gx, Zx._m[8] = xx[8 + px] * gx, Zx._m[9] = xx … [truncated]
+       finish() {
+         this.flush(), this._sink.push(new Uint8Array(0), !0)
```

#### 385. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2342-L2343` → after: `L14648-L14649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14648-L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14648-L14649) · [Before (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2342-L2343)

```diff
-       static get IdentityReadOnly() {
-         return lx._IdentityReadOnly
+       clear() {
+         this._pending = "", this._pendingChars = 0, this.count = 0
```

#### 386. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2345-L2347` → after: `L14651-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14651-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14651-L14674) · [Before (L2345-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2345-L2347)

```diff
-       static FromValuesToRef(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix) {
-         const cx = Ix._m;
-         cx[0] = xx, cx[1] = px, cx[2] = gx, cx[3] = Zx, cx[4] = Px, cx[5] = Ux, cx[6] = bx, cx[7] = Fx, cx[8] = fx, cx[9] = zx, cx[10] = kx, cx[11] = sx, cx[12] = ax, cx[13] = wx, cx[14] = Nx, cx[15] = lx, Ix.markAsUpdated()
+     }
+     const SG = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
+       GG = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
+     var lG, wG;
+     ! function(PP) {
+       PP.micron = "micron", PP.millimeter = "millimeter", PP.centimeter = "centimeter", PP.inch = "inch", PP.foot = "foot", PP.meter = "meter"
+     }(lG || (lG = {})),
+     function(PP) {
+       PP.model = "model", PP.solidsupport = "solidsupport", PP.support = "support", PP.surface = "surface", PP.other = "other"
+     }(wG || (wG = {}));
+     const IG = "http://schemas.openxmlformats.org/package/2006/content-types",
+       gG = "http://schemas.openxmlformats.org/package/2006/relationships";
+     var jG;
+     ! function(PP) {
+       PP.Relationships = "application/vnd.openxmlformats-package.relationships+xml", PP.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", PP.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", PP.Colors = "application/vnd.ms-package.3dmanufactur … [truncated]
+     }(jG || (jG = {}));
+ ... (8 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2349-L2352` → after: `L14676-L14677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14676-L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14676-L14677) · [Before (L2349-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2349-L2352)

```diff
-       static FromValues(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, Ix) {
-         const cx = new lx,
-           vx = cx._m;
-         return vx[0] = xx, vx[1] = px, vx[2] = gx, vx[3] = Zx, vx[4] = Px, vx[5] = Ux, vx[6] = bx, vx[7] = Fx, vx[8] = fx, vx[9] = zx, vx[10] = kx, vx[11] = sx, vx[12] = ax, vx[13] = wx, vx[14] = Nx, vx[15] = Ix, cx.markAsUpdated(), cx
+       static IsThreeDimModel(PP) {
+         return PP === LG.ThreeDimModel
```

#### 388. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2354-L2386` → after: `L14679-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14679-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14679-L14882) · [Before (L2354-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2354-L2386)

```diff
-       static Compose(xx, px, gx) {
-         const Zx = new lx;
-         return lx.ComposeToRef(xx, px, gx, Zx), Zx
-       }
-       static ComposeToRef(xx, px, gx, Zx) {
-         const Px = Zx._m,
-           Ux = px._x,
-           bx = px._y,
-           Fx = px._z,
-           fx = px._w,
-           zx = Ux + Ux,
-           kx = bx + bx,
-           sx = Fx + Fx,
-           ax = Ux * zx,
-           wx = Ux * kx,
-           Nx = Ux * sx,
- ... (17 more removed lines; see GitHub link above)
+     }
+     LG.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", LG.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", LG.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", LG.MustPre … [truncated]
+     let HG = (() => {
+         let PP, JP, RP = [NS({
+             ns: IG,
+             name: "Types"
+           })],
+           AP = [];
+         JP = class {
+           constructor() {
+             this.items = []
+           }
+         };
+         return (0, aP.p)(JP, "ThreeMfContentTypes"), (() => {
+           const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           (0, aP.j)(null, PP = {
+ ... (188 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2389-L2390` → after: `L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14887) · [Before (L2389-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2389-L2390)

```diff
-         const xx = lx.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
-         return xx._updateIdentityStatus(!1), xx
+         return new hG([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
```

#### 390. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2392-L2398` → after: `L14889-L14890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14889-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14889-L14890) · [Before (L2392-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2392-L2398)

```diff
-       static RotationX(xx) {
-         const px = new lx;
-         return lx.RotationXToRef(xx, px), px
-       }
-       static Invert(xx) {
-         const px = new lx;
-         return xx.invertToRef(px), px
+       constructor(PP) {
+         this.values = PP
```

#### 391. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2400-L2403` → after: `L14892-L14893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14892-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14892-L14893) · [Before (L2400-L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2400-L2403)

```diff
-       static RotationXToRef(xx, px) {
-         const gx = Math.sin(xx),
-           Zx = Math.cos(xx);
-         return lx.FromValuesToRef(1, 0, 0, 0, 0, Zx, gx, 0, 0, -gx, Zx, 0, 0, 0, 0, 1, px), px._updateIdentityStatus(1 === Zx && 0 === gx), px
+       toString() {
+         return this.values.join(" ")
```

#### 392. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2405-L2407` → after: `L14895-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14895-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14895-L14898) · [Before (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2405-L2407)

```diff
-       static RotationY(xx) {
-         const px = new lx;
-         return lx.RotationYToRef(xx, px), px
+     }
+     class aG {
+       constructor(PP) {
+         this.o = PP, this._f = new tS(PP)
```

#### 393. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2409-L2412` → after: `L14900-L14901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14900-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14900-L14901) · [Before (L2409-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2409-L2412)

```diff
-       static RotationYToRef(xx, px) {
-         const gx = Math.sin(xx),
-           Zx = Math.cos(xx);
-         return lx.FromValuesToRef(Zx, 0, -gx, 0, 0, 1, 0, 0, gx, 0, Zx, 0, 0, 0, 0, 1, px), px._updateIdentityStatus(1 === Zx && 0 === gx), px
+       toString(PP) {
+         return PP.values.map((PP => this._f.toString(PP))).join(" ")
```

#### 394. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2414-L2416` → after: `L14903-L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14903-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14903-L15871) · [Before (L2414-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2414-L2416)

```diff
-       static RotationZ(xx) {
-         const px = new lx;
-         return lx.RotationZToRef(xx, px), px
+     }
+     let YG = (() => {
+         let PP, JP, RP, AP, fP, sP = [NS({
+             ns: SG,
+             name: "model"
+           })],
+           SP = [],
+           GP = [],
+           lP = [],
+           wP = [],
+           IP = [],
+           gP = [],
+           jP = [];
+         JP = class {
+           constructor() {
+             this.unit = (0, aP.l)(this, GP, lG.millimeter), this.requiredextensions = ((0, aP.l)(this, lP), (0, aP.l)(this, wP, void 0)), this.recommendedextensions = ((0, aP.l)(this, IP), (0, aP.l)(this, gP, void 0)), this.metadata = (0, aP.l)(this, jP)
+ ... (953 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2418-L2421` → after: `L15873-L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15873-L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15873-L15874) · [Before (L2418-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2418-L2421)

```diff
-       static RotationZToRef(xx, px) {
-         const gx = Math.sin(xx),
-           Zx = Math.cos(xx);
-         return lx.FromValuesToRef(Zx, gx, 0, 0, -gx, Zx, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, px), px._updateIdentityStatus(1 === Zx && 0 === gx), px
+       withName(PP) {
+         return this._object.name = PP, this
```

#### 396. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2423-L2425` → after: `L15876-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15876-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15876-L15877) · [Before (L2423-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2423-L2425)

```diff
-       static RotationAxis(xx, px) {
-         const gx = new lx;
-         return lx.RotationAxisToRef(xx, px, gx), gx
+       withThumbnail(PP) {
+         return this._object.thumbnail = PP, this
```

#### 397. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2427-L2433` → after: `L15879-L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15879-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15879-L15881) · [Before (L2427-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2427-L2433)

```diff
-       static RotationAxisToRef(xx, px, gx) {
-         const Zx = Math.sin(-px),
-           Px = Math.cos(-px),
-           Ux = 1 - Px;
-         xx = xx.normalizeToRef(Ix.rN[0]);
-         const bx = gx._m;
-         return bx[0] = xx._x * xx._x * Ux + Px, bx[1] = xx._x * xx._y * Ux - xx._z * Zx, bx[2] = xx._x * xx._z * Ux + xx._y * Zx, bx[3] = 0, bx[4] = xx._y * xx._x * Ux + xx._z * Zx, bx[5] = xx._y * xx._y * Ux + Px, bx[6] = xx._y * xx._z * Ux - xx._x * Zx, bx[7] = 0, bx[8] = xx._z … [truncated]
+       withProperty(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this._object.pid = PP, this._object.id = JP, this
```

#### 398. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2435-L2445` → after: `L15883-L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15883-L15884) · [Before (L2435-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2435-L2445)

```diff
-       static RotationAlignToRef(xx, px, gx) {
-         let Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Ux = ax.Dot(px, xx),
-           bx = gx._m;
-         if (Ux < -1 + Zx.e) bx[0] = -1, bx[1] = 0, bx[2] = 0, bx[3] = 0, bx[4] = 0, bx[5] = Px ? 1 : -1, bx[6] = 0, bx[7] = 0, bx[8] = 0, bx[9] = 0, bx[10] = Px ? -1 : 1, bx[11] = 0;
-         else {
-           const gx = ax.Cross(px, xx),
-             Zx = 1 / (1 + Ux);
-           bx[0] = gx._x * gx._x * Zx + Ux, bx[1] = gx._y * gx._x * Zx - gx._z, bx[2] = gx._z * gx._x * Zx + gx._y, bx[3] = 0, bx[4] = gx._x * gx._y * Zx + gx._z, bx[5] = gx._y * gx._y * Zx + Ux, bx[6] = gx._z * gx._y * Zx - gx._x, bx[7] = 0, bx[8] = gx._x * gx._z * Zx - gx._y, bx … [truncated]
-         }
-         return bx[12] = 0, bx[13] = 0, bx[14] = 0, bx[15] = 1, gx.markAsUpdated(), gx
+       build() {
+         return this._object
```

#### 399. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2447-L2449` → after: `L15886-L15887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15886-L15887) · [Before (L2447-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2447-L2449)

```diff
-       static RotationYawPitchRoll(xx, px, gx) {
-         const Zx = new lx;
-         return lx.RotationYawPitchRollToRef(xx, px, gx, Zx), Zx
+       reset(PP, JP) {
+         this._object = new OG(PP, JP)
```

#### 400. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2451-L2452` → after: `L15889-L15892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15889-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15889-L15892) · [Before (L2451-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2451-L2452)

```diff
-       static RotationYawPitchRollToRef(xx, px, gx, Zx) {
-         return Nx.RotationYawPitchRollToRef(xx, px, gx, Ix.Quaternion[0]), Ix.Quaternion[0].toRotationMatrix(Zx), Zx
+     }
+     class QG extends BG {
+       constructor(PP) {
+         super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wG.model), this._object.content = new FG
```

#### 401. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2454-L2456` → after: `L15894-L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15894-L15895) · [Before (L2454-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2454-L2456)

```diff
-       static Scaling(xx, px, gx) {
-         const Zx = new lx;
-         return lx.ScalingToRef(xx, px, gx, Zx), Zx
+       withComponent(PP, JP) {
+         return this._object.content.component.push(new kG(PP, JP)), this
```

#### 402. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2458-L2459` → after: `L15897-L15900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15897-L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15897-L15900) · [Before (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2458-L2459)

```diff
-       static ScalingToRef(xx, px, gx, Zx) {
-         return lx.FromValuesToRef(xx, 0, 0, 0, 0, px, 0, 0, 0, 0, gx, 0, 0, 0, 0, 1, Zx), Zx._updateIdentityStatus(1 === xx && 1 === px && 1 === gx), Zx
+     }
+     class CG extends BG {
+       constructor(PP) {
+         super(PP, wG.model)
```

#### 403. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2461-L2463` → after: `L15902-L15903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15902-L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15902-L15903) · [Before (L2461-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2461-L2463)

```diff
-       static Translation(xx, px, gx) {
-         const Zx = new lx;
-         return lx.TranslationToRef(xx, px, gx, Zx), Zx
+       withPostProcessHandlers(PP, JP) {
+         return this._vh = PP, this._th = JP, this
```

#### 404. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2465-L2466` → after: `L15905-L15906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15905-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15905-L15906) · [Before (L2465-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2465-L2466)

```diff
-       static TranslationToRef(xx, px, gx, Zx) {
-         return lx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, xx, px, gx, 1, Zx), Zx._updateIdentityStatus(0 === xx && 0 === px && 0 === gx), Zx
+       withData(PP) {
+         return this._object.content = this._buildMesh(PP), this
```

#### 405. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2468-L2470` → after: `L15908-L15909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15908-L15909) · [Before (L2468-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2468-L2470)

```diff
-       static Lerp(xx, px, gx) {
-         const Zx = new lx;
-         return lx.LerpToRef(xx, px, gx, Zx), Zx
+       withMaterial(PP, JP) {
+         return this._object.pid = PP, this._object.pindex = JP, this
```

#### 406. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2472-L2477` → after: `L15911-L15914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15911-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15911-L15914) · [Before (L2472-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2472-L2477)

```diff
-       static LerpToRef(xx, px, gx, Zx) {
-         const Px = Zx._m,
-           Ux = xx.m,
-           bx = px.m;
-         for (let Fx = 0; Fx < 16; Fx++) Px[Fx] = Ux[Fx] * (1 - gx) + bx[Fx] * gx;
-         return Zx.markAsUpdated(), Zx
+       _buildMesh(PP) {
+         const JP = this._buildVertices(PP.positions),
+           RP = this._buildTriangle(PP.indices);
+         return new rG(JP, RP)
```

#### 407. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2479-L2499` → after: `L15916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15916) · [Before (L2479-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2479-L2499)

```diff
-       static DecomposeLerp(xx, px, gx) {
-         const Zx = new lx;
-         return lx.DecomposeLerpToRef(xx, px, gx, Zx), Zx
-       }
-       static DecomposeLerpToRef(xx, px, gx, Zx) {
-         const Px = Ix.rN[0],
-           Ux = Ix.Quaternion[0],
-           bx = Ix.rN[1];
-         xx.decompose(Px, Ux, bx);
-         const Fx = Ix.rN[2],
-           fx = Ix.Quaternion[1],
-           zx = Ix.rN[3];
-         px.decompose(Fx, fx, zx);
-         const kx = Ix.rN[4];
-         ax.LerpToRef(Px, Fx, gx, kx);
-         const sx = Ix.Quaternion[2];
- ... (5 more removed lines; see GitHub link above)
+       _buildVertices(PP) {
```

#### 408. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2501-L2539` → after: `L15918-L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15918-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15918-L15926) · [Before (L2501-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2501-L2539)

```diff
-         return lx.LookAtLHToRef(xx, px, gx, Zx), Zx
-       }
-       static LookAtLHToRef(xx, px, gx, Zx) {
-         const Px = Ix.rN[0],
-           Ux = Ix.rN[1],
-           bx = Ix.rN[2];
-         px.subtractToRef(xx, bx), bx.normalize(), ax.CrossToRef(gx, bx, Px);
-         const Fx = Px.lengthSquared();
-         0 === Fx ? Px.x = 1 : Px.normalizeFromLength(Math.sqrt(Fx)), ax.CrossToRef(bx, Px, Ux), Ux.normalize();
-         const fx = -ax.Dot(Px, xx),
-           zx = -ax.Dot(Ux, xx),
-           kx = -ax.Dot(bx, xx);
-         return lx.FromValuesToRef(Px._x, Ux._x, bx._x, 0, Px._y, Ux._y, bx._y, 0, Px._z, Ux._z, bx._z, 0, fx, zx, kx, 1, Zx), Zx
-       }
-       static LookAtRH(xx, px, gx) {
-         const Zx = new lx;
- ... (23 more removed lines; see GitHub link above)
+         if (PP)
+           for (let RP = 0; RP < PP.length;) {
+             const AP = PP[RP++],
+               fP = PP[RP++],
+               sP = PP[RP++];
+             let SP = new oG(AP, fP, sP);
+             this._vh && (SP = this._vh(SP)), JP.vertex.push(SP)
+           }
+         return JP
```

#### 409. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2541` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15928) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2541)

```diff
-       static LookDirectionRH(xx, px) {
+       _buildTriangle(PP) {
```

#### 410. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2543` → after: `L15930-L15938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15930-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15930-L15938) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2543)

```diff
-         return lx.LookDirectionRHToRef(xx, px, gx), gx
+         if (PP)
+           for (let RP = 0; RP < PP.length;) {
+             const AP = PP[RP++],
+               fP = PP[RP++],
+               sP = PP[RP++];
+             let SP = new cG(AP, fP, sP);
+             this._th && (SP = this._th(SP)), JP.triangle.push(SP)
+           }
+         return JP
```

#### 411. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2545-L2547` → after: `L15940-L15943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15940-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15940-L15943) · [Before (L2545-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2545-L2547)

```diff
-       static LookDirectionRHToRef(xx, px, gx) {
-         const Zx = Ix.rN[2];
-         return ax.CrossToRef(px, xx, Zx), lx.FromValuesToRef(Zx._x, Zx._y, Zx._z, 0, px._x, px._y, px._z, 0, xx._x, xx._y, xx._z, 0, 0, 0, 0, 1, gx), gx
+     }
+     class MG {
+       constructor(PP) {
+         this._m = new qG(PP)
```

#### 412. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2549-L2551` → after: `L15945-L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15945-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15945-L15948) · [Before (L2549-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2549-L2551)

```diff
-       static OrthoLH(xx, px, gx, Zx, Px) {
-         const Ux = new lx;
-         return lx.OrthoLHToRef(xx, px, gx, Zx, Ux, Px), Ux
+       withColor(PP, JP) {
+         this._m.base = this._m.base ?? [];
+         let RP = this._m.base.find((JP => JP.name.toLowerCase() === PP.toLowerCase()));
+         return RP ? (RP.displaycolor = this._rgbaToHex(JP), this) : (RP = new eG(PP, this._rgbaToHex(JP)), this._m.base.push(RP), this)
```

#### 413. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2553-L2558` → after: `L15950-L15951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15950-L15951) · [Before (L2553-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2553-L2558)

```diff
-       static OrthoLHToRef(xx, px, gx, Zx, Px, Ux) {
-         const bx = 2 / xx,
-           Fx = 2 / px,
-           fx = 2 / (Zx - gx),
-           zx = -(Zx + gx) / (Zx - gx);
-         return lx.FromValuesToRef(bx, 0, 0, 0, 0, Fx, 0, 0, 0, 0, fx, 0, 0, 0, zx, 1, Px), Ux && Px.multiplyToRef(vx, Px), Px._updateIdentityStatus(1 === bx && 1 === Fx && 1 === fx && 0 === zx), Px
+       build() {
+         return this._m
```

#### 414. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2560-L2580` → after: `L15953-L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15953-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15953-L15961) · [Before (L2560-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2560-L2580)

```diff
-       static OrthoOffCenterLH(xx, px, gx, Zx, Px, Ux, bx) {
-         const Fx = new lx;
-         return lx.OrthoOffCenterLHToRef(xx, px, gx, Zx, Px, Ux, Fx, bx), Fx
-       }
-       static OrthoOffCenterLHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx) {
-         const fx = 2 / (px - xx),
-           zx = 2 / (Zx - gx),
-           kx = 2 / (Ux - Px),
-           sx = -(Ux + Px) / (Ux - Px),
-           ax = (xx + px) / (xx - px),
-           wx = (Zx + gx) / (gx - Zx);
-         return lx.FromValuesToRef(fx, 0, 0, 0, 0, zx, 0, 0, 0, 0, kx, 0, ax, wx, sx, 1, bx), Fx && bx.multiplyToRef(vx, bx), bx.markAsUpdated(), bx
-       }
-       static ObliqueOffCenterLHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
-         const sx = -bx * Math.cos(Fx),
-           ax = -bx * Math.sin(Fx);
- ... (5 more removed lines; see GitHub link above)
+       _rgbaToHex(PP) {
+         const JP = PP => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(PP, 1 / 2.2)))),
+           RP = JP(PP.r).toString(16).padStart(2, "0").toUpperCase(),
+           AP = JP(PP.g).toString(16).padStart(2, "0").toUpperCase(),
+           fP = JP(PP.b).toString(16).padStart(2, "0").toUpperCase();
+         if ("number" === typeof PP.a) {
+           return `#${RP}${AP}${fP}${Math.round(Math.min(255,Math.max(0,255*PP.a))).toString(16).padStart(2,"0").toUpperCase()}`
+         }
+         return `#${RP}${AP}${fP}`
```

#### 415. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2582-L2583` → after: `L15963-L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15963-L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15963-L15966) · [Before (L2582-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2582-L2583)

```diff
-       static OrthoOffCenterRHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx) {
-         return lx.OrthoOffCenterLHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx), bx._m[10] *= -1, bx
+     }
+     class UG {
+       constructor() {
+         this._model = new YG, this._objects = new Map
```

#### 416. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2585-L2588` → after: `L15968-L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15968-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15968-L15969) · [Before (L2585-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2585-L2588)

```diff
-       static ObliqueOffCenterRHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
-         const sx = bx * Math.cos(Fx),
-           ax = bx * Math.sin(Fx);
-         return lx.TranslationToRef(0, 0, fx, Ix.Matrix[1]), lx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, sx, ax, 1, 0, 0, 0, 0, 1, Ix.Matrix[0]), Ix.Matrix[1].multiplyToRef(Ix.Matrix[0], Ix.Matrix[0]), lx.TranslationToRef(0, 0, -fx, Ix.Matrix[1]), Ix.Matrix[0].multiplyToRef(Ix.Matr … [truncated]
+       withMetaData(PP, JP, RP, AP) {
+         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new iG(PP, JP, RP, AP)), this
```

#### 417. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2590-L2604` → after: `L15971-L15972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15971-L15972) · [Before (L2590-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2590-L2604)

```diff
-       static PerspectiveLH(xx, px, gx, Zx, Px) {
-         let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const bx = new lx,
-           Fx = 2 * gx / xx,
-           fx = 2 * gx / px,
-           zx = (Zx + gx) / (Zx - gx),
-           kx = -2 * Zx * gx / (Zx - gx),
-           sx = Math.tan(Ux);
-         return lx.FromValuesToRef(Fx, 0, 0, 0, 0, fx, 0, sx, 0, 0, zx, 1, 0, 0, kx, 0, bx), Px && bx.multiplyToRef(vx, bx), bx._updateIdentityStatus(!1), bx
-       }
-       static PerspectiveFovLH(xx, px, gx, Zx, Px) {
-         let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         const Fx = new lx;
-         return lx.PerspectiveFovLHToRef(xx, px, gx, Zx, Fx, !0, Px, Ux, bx), Fx
+       withMaterial(PP) {
+         return PP instanceof MG && (PP = PP.build()), PP && (this._model.resources = this._model.resources ?? new mG, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(PP)), this
```

#### 418. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2606-L2635` → after: `L15974-L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15974-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15974-L15975) · [Before (L2606-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2606-L2635)

```diff
-       static PerspectiveFovLHToRef(xx, px, gx, Zx, Px) {
-         let Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           bx = arguments.length > 6 ? arguments[6] : void 0,
-           Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
-           fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-         const zx = gx,
-           kx = Zx,
-           sx = 1 / Math.tan(.5 * xx),
-           ax = Ux ? sx / px : sx,
-           wx = Ux ? sx : sx * px,
-           Nx = fx && 0 === zx ? -1 : 0 !== kx ? (kx + zx) / (kx - zx) : 1,
-           Ix = fx && 0 === zx ? 2 * kx : 0 !== kx ? -2 * kx * zx / (kx - zx) : -2 * zx,
-           cx = Math.tan(Fx);
-         return lx.FromValuesToRef(ax, 0, 0, 0, 0, wx, 0, cx, 0, 0, Nx, 1, 0, 0, Ix, 0, Px), bx && Px.multiplyToRef(vx, Px), Px._updateIdentityStatus(!1), Px
-       }
-       static PerspectiveFovReverseLHToRef(xx, px, gx, Zx, Px) {
- ... (14 more removed lines; see GitHub link above)
+       withMesh(PP) {
+         return PP instanceof CG && (PP = PP.build()), this._model.resources = this._model.resources ?? new mG, this._model.resources.object.push(PP), this
```

#### 419. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2637-L2669` → after: `L15977-L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15977-L15978) · [Before (L2637-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2637-L2669)

```diff
-       static PerspectiveFovRHToRef(xx, px, gx, Zx, Px) {
-         let Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           bx = arguments.length > 6 ? arguments[6] : void 0,
-           Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
-           fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-         const zx = gx,
-           kx = Zx,
-           sx = 1 / Math.tan(.5 * xx),
-           ax = Ux ? sx / px : sx,
-           wx = Ux ? sx : sx * px,
-           Nx = fx && 0 === zx ? 1 : 0 !== kx ? -(kx + zx) / (kx - zx) : -1,
-           Ix = fx && 0 === zx ? 2 * kx : 0 !== kx ? -2 * kx * zx / (kx - zx) : -2 * zx,
-           cx = Math.tan(Fx);
-         return lx.FromValuesToRef(ax, 0, 0, 0, 0, wx, 0, cx, 0, 0, Nx, -1, 0, 0, Ix, 0, Px), bx && Px.multiplyToRef(vx, Px), Px._updateIdentityStatus(!1), Px
-       }
-       static PerspectiveFovReverseRHToRef(xx, px, gx, Zx, Px) {
- ... (17 more removed lines; see GitHub link above)
+       withComponents(PP) {
+         return PP instanceof QG && (PP = PP.build()), this._model.resources = this._model.resources ?? new mG, this._model.resources.object.push(PP), this
```

#### 420. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2671-L2674` → after: `L15980-L15981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15980-L15981) · [Before (L2671-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2671-L2674)

```diff
-       static GetAsMatrix2x2(xx) {
-         const px = xx.m,
-           gx = [px[0], px[1], px[4], px[5]];
-         return Ux.e.MatrixUse64Bits ? gx : new Float32Array(gx)
+       withBuild(PP, JP, RP) {
+         return this._model.build = this._model.build ?? new dG, this._model.build.item?.push(new KG(PP, JP, RP)), this
```

#### 421. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2676-L2679` → after: `L15983-L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15983-L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15983-L15984) · [Before (L2676-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2676-L2679)

```diff
-       static GetAsMatrix3x3(xx) {
-         const px = xx.m,
-           gx = [px[0], px[1], px[2], px[4], px[5], px[6], px[8], px[9], px[10]];
-         return Ux.e.MatrixUse64Bits ? gx : new Float32Array(gx)
+       withUnit(PP) {
+         return this._model.unit = PP, this
```

#### 422. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2681-L2683` → after: `L15986-L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15986-L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15986-L15987) · [Before (L2681-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2681-L2683)

```diff
-       static Transpose(xx) {
-         const px = new lx;
-         return lx.TransposeToRef(xx, px), px
+       reset() {
+         return this._model = new YG, this._objects = new Map, this
```

#### 423. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2685-L2778` → after: `L15989-L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15989-L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L15989-L16015) · [Before (L2685-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2685-L2778)

```diff
-       static TransposeToRef(xx, px) {
-         const gx = xx.m,
-           Zx = gx[0],
-           Px = gx[4],
-           Ux = gx[8],
-           bx = gx[12],
-           Fx = gx[1],
-           fx = gx[5],
-           zx = gx[9],
-           kx = gx[13],
-           sx = gx[2],
-           ax = gx[6],
-           wx = gx[10],
-           Nx = gx[14],
-           lx = gx[3],
-           Ix = gx[7],
- ... (78 more removed lines; see GitHub link above)
+       build() {
+         if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
+         if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
+         return this._model
+       }
+     }
+     UG.KnownMetaSet = new Set(YG.KnownMeta.map((PP => PP.toLowerCase())));
+     class tG {
+       withContentType(PP) {
+         this._cts || (this._cts = new HG);
+         const JP = this._cts.items;
+         return JP.some((JP => JP.ext === PP.ext && JP.ct === PP.ct)) || JP.push(PP), this
+       }
+       withRelationship(PP) {
+         this._rs || (this._rs = new nG);
+         const JP = this._rs.items;
+ ... (11 more added lines; see GitHub link above)
```

#### 424. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2780` → after: `L16017-L16018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16017-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16017-L16018) · [Before (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2780)

```diff
-       }), (0, zx.f)("BABYLON.Vector2", sx), (0, zx.f)("BABYLON.Vector3", ax), (0, zx.f)("BABYLON.Vector4", wx), (0, zx.f)("BABYLON.Matrix", lx))
+         return new TG(this._cts, this._rs, this._m)
+       }
```

#### 425. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2790-L2799` → after: `L16022-L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16022-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16022-L16058) · [Before (L2790-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2790-L2799)

```diff
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           gx = arguments.length > 2 ? arguments[2] : void 0,
-           Zx = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(xx, px, gx, Zx)
-       }
-       initialize(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           gx = arguments.length > 2 ? arguments[2] : void 0,
-           Zx = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = xx, this.skipNextObservers = px, this.target = gx, this.currentTarget = Zx, this
+         this._o = PP
+       }
+       get options() {
+         return this._o
+       }
+       async serializeAsync(PP) {
+         const JP = await this.ensureZipLibReadyAsync();
+         if (!JP) return;
+         const RP = JP.Zip,
+           AP = JP.ZipDeflate;
+         if (!RP || !AP) throw new Error("fflate Zip / ZipDeflate not available");
+         const fP = function(PP, JP, RP) {
+           const fP = new AP(JP, {
+             level: 6
+           });
+           PP.add(fP);
+ ... (21 more added lines; see GitHub link above)
```

#### 426. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2803-L2809` → after: `L16062-L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16062-L16072) · [Before (L2803-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2803-L2809)

```diff
-       constructor(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = xx, this.mask = px, this.scope = gx, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(xx)
+       static async SerializeToMemoryAsync(PP) {
+         const JP = new Array;
+         let RP = 0;
+         for (var AP = arguments.length, fP = new Array(AP > 1 ? AP - 1 : 0), sP = 1; sP < AP; sP++) fP[sP - 1] = arguments[sP];
+         if (await PP.serializeAsync((function(PP, AP, fP) {
+             JP.push(AP), RP += AP.length
+           }), ...fP), !RP) return;
+         const SP = new Uint8Array(RP);
+         let GP = 0;
+         for (const lP of JP) SP.set(lP, GP), GP += lP.length;
+         return SP
```

#### 427. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2813-L2842` → after: `L16078-L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16078-L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16078-L16082) · [Before (L2813-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2813-L2842)

```diff
-       static FromPromise(xx, px) {
-         const gx = new bx;
-         return xx.then((xx => {
-           gx.notifyObservers(xx)
-         })).catch((xx => {
-           if (!px) throw xx;
-           px.notifyObservers(xx)
-         })), gx
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = px, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Px(0), xx && (this._onObserverAdded = xx)
-       }
- ... (14 more removed lines; see GitHub link above)
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         this._from = PP, this._to = JP, this._step = RP, this._i = PP
```

#### 428. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2844-L2845` → after: `L16084-L16087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16084-L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16084-L16087) · [Before (L2844-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2844-L2845)

```diff
-       addOnce(xx) {
-         return this.add(xx, void 0, void 0, void 0, !0)
+       next() {
+         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
+         const PP = this._i;
+         return this._i += this._step, PP
```

#### 429. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2847-L2850` → after: `L16089-L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16089-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16089-L16090) · [Before (L2847-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2847-L2850)

```diff
-       remove(xx) {
-         if (!xx) return !1;
-         xx._remove = null;
-         return -1 !== this._observers.indexOf(xx) && (this._deferUnregister(xx), !0)
+       reset() {
+         return this._i = this._from, this
```

#### 430. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2852-L2855` → after: `L16092-L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16092-L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16092-L16128) · [Before (L2852-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2852-L2855)

```diff
-       removeCallback(xx, px) {
-         for (let gx = 0; gx < this._observers.length; gx++) {
-           const Zx = this._observers[gx];
-           if (!Zx._willBeUnregistered && (Zx.callback === xx && (!px || px === Zx.scope))) return this._deferUnregister(Zx), !0
+     }
+     class Pl extends bG {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         super({
+           ...Pl.DefaultOptions,
+           ...PP
+         })
+       }
+       toModel(PP) {
+         for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
+         RP = RP.filter((PP => PP instanceof wA.d || PP instanceof vP.d));
+         const fP = new uG,
+           sP = PP,
+           SP = new Map,
+           GP = this.options.exportInstances ? [] : null;
+ ... (21 more added lines; see GitHub link above)
```

#### 431. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2857-L2900` → after: `L16130-L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16130-L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16130-L16177) · [Before (L2857-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2857-L2900)

```diff
-         return !1
-       }
-       _deferUnregister(xx) {
-         xx._willBeUnregistered || (this._numObserversMarkedAsDeleted++, xx.unregisterOnNextCall = !1, xx._willBeUnregistered = !0, setTimeout((() => {
-           this._remove(xx)
-         }), 0))
-       }
-       _remove(xx) {
-         let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!xx) return !1;
-         const gx = this._observers.indexOf(xx);
-         return -1 !== gx && (px && this._numObserversMarkedAsDeleted--, this._observers.splice(gx, 1), !0)
-       }
-       makeObserverTopPriority(xx) {
-         this._remove(xx, !1), this._observers.unshift(xx)
-       }
- ... (28 more removed lines; see GitHub link above)
+         if (GP && GP.length) {
+           const PP = this._groupBy(GP, (PP => PP.uIP));
+           for (const [JP, RP] of Array.from(PP.entries()))
+             if (RP && RP.length)
+               for (let PP = 0; PP < RP.length; PP++) {
+                 const AP = RP[PP].getWorldMatrix(),
+                   fP = JP.wW;
+                 for (let PP = 0; PP < fP.length; PP++) {
+                   const JP = fP[PP],
+                     RP = SP.get(JP);
+                   RP && sP.withBuild(RP.id, this._handleBabylonTo3mfMatrixTransformToRef(AP, hG.Zero()))
+                 }
+               }
+         }
+         return sP.build()
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 432. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2907-L2909` → after: `L16180-L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16180-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16180-L16187) · [Before (L2907-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2907-L2909)

```diff
-       clone() {
-         const xx = new bx;
-         return xx._observers = this._observers.slice(0), xx
+       _groupBy(PP, JP) {
+         const RP = new Map;
+         for (const AP of PP) {
+           const PP = JP(AP),
+             fP = RP.get(PP);
+           fP ? fP.push(AP) : RP.set(PP, [AP])
+         }
+         return RP
```

#### 433. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2911-L2915` → after: `L16189-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L16189-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L16189-L16191) · [Before (L2911-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2911-L2915)

```diff
-       hasSpecificMask() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const px of this._observers)
-           if (px.mask & xx || px.mask === xx) return !0;
-         return !1
+       _handleBabylonTo3mfMatrixTransformToRef(PP, JP) {
+         const RP = PP.multiplyToRef(Pl._R_BJS_TO_3MF, kP.d.Zero()).m;
+         return JP.values = [RP[0], RP[1], RP[2], RP[4], RP[5], RP[6], RP[8], RP[9], RP[10], RP[12], RP[13], RP[14]], JP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (153 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L4-L37) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   40779: (xx, px, gx) => {
+   40988: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => fP
+     });
+     var AP = RP(40997);
+     class fP {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     fP.Instances = [], fP.OnEnginesDisposedObservable = new AP.b, fP._LastCreatedScene = null, fP.UseFallbackTexture = !0, fP.FallbackTexture = ""
+   },
+   40984: (PP, JP, RP) => {
+ ... (18 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L9` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L40-L44) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L9)

```diff
-       g: () => wx
+       e: () => wP,
+       f: () => lP,
+       h: () => AP,
+       i: () => sP,
+       m: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L11-L14` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L46) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L11-L14)

```diff
-     var Zx = gx(40677),
-       Px = gx(40670),
-       Ux = gx(40700),
-       bx = gx(40711);
+     class AP {}
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L17` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L49) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L17)

```diff
-       return Math.pow(xx, Px.i)
+       PP.updateFlag = AP._UpdateFlagSeed++
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L20-L21` → after: `L52-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L52-L88) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L20-L21)

```diff
-     function fx(xx) {
-       return xx <= .04045 ? .0773993808 * xx : Math.pow(.947867299 * (xx + .055), 2.4)
+     function sP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const fP = PP.sGP(),
+         sP = JP.sGP(),
+         SP = fP[0],
+         GP = fP[1],
+         lP = fP[2],
+         wP = fP[3],
+         IP = fP[4],
+         gP = fP[5],
+         jP = fP[6],
+         vP = fP[7],
+         yP = fP[8],
+         zP = fP[9],
+         pP = fP[10],
+         xP = fP[11],
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L24-L25` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L91-L93) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L24-L25)

```diff
-     function zx(xx) {
-       return Math.pow(xx, Px.f)
+     function SP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       sP(PP, JP, RP.sGP(), AP), fP(RP)
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L28-L29` → after: `L96-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L96-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L96-L162) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L28-L29)

```diff
-     function kx(xx) {
-       return xx <= .0031308 ? 12.92 * xx : 1.055 * Math.pow(xx, .41666) - .055
+     function GP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const AP = PP.sGP();
+       JP[RP] = AP[0], JP[RP + 1] = AP[1], JP[RP + 2] = AP[2], JP[RP + 3] = AP[3], JP[RP + 4] = AP[4], JP[RP + 5] = AP[5], JP[RP + 6] = AP[6], JP[RP + 7] = AP[7], JP[RP + 8] = AP[8], JP[RP + 9] = AP[9], JP[RP + 10] = AP[10], JP[RP + 11] = AP[11], JP[RP + 12] = AP[12], JP[RP + 13]  … [truncated]
+     }
+ 
+     function lP(PP, JP) {
+       const RP = wP(PP, JP.sGP());
+       return RP && fP(JP), RP
+     }
+ 
+     function wP(PP, JP) {
+       const RP = PP.sGP(),
+         AP = RP[0],
+         fP = RP[1],
+         sP = RP[2],
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L34-L36` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L187-L188) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L34-L36)

```diff
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = xx, this.g = px, this.b = gx
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = PP, this.y = JP
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L39` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L191) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L39)

```diff
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+         return `{X: ${this.x} Y: ${this.y}}`
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L42` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L194) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L42)

```diff
-         return "Color3"
+         return "Vector2"
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L45-L46` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L197-L198) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L45-L46)

```diff
-         let xx = 255 * this.r | 0;
-         return xx = 397 * xx ^ 255 * this.g, xx = 397 * xx ^ 255 * this.b, xx
+         let PP = IP(this.x);
+         return PP = 397 * PP ^ IP(this.y), PP
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L50` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L202) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L50)

```diff
-         return xx[px] = this.r, xx[px + 1] = this.g, xx[px + 2] = this.b, this
+         return PP[JP] = this.x, PP[JP + 1] = this.y, this
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L56-L58` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L208-L209) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L56-L58)

```diff
-       toColor4() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         return new ax(this.r, this.g, this.b, xx)
+       sGP() {
+         return [this.x, this.y]
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L60-L61` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L211-L212) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L60-L61)

```diff
-       dbx() {
-         return [this.r, this.g, this.b]
+       Wk(PP) {
+         return this.x = PP.x, this.y = PP.y, this
```

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L63-L64` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L214-L215) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L63-L64)

```diff
-       toLuminance() {
-         return .3 * this.r + .59 * this.g + .11 * this.b
+       nAP(PP, JP) {
+         return this.x = PP, this.y = JP, this
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L66-L67` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L217-L218) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L66-L67)

```diff
-       multiply(xx) {
-         return new sx(this.r * xx.r, this.g * xx.g, this.b * xx.b)
+       set(PP, JP) {
+         return this.nAP(PP, JP)
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L69-L70` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L220-L221) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L69-L70)

```diff
-       multiplyToRef(xx, px) {
-         return px.r = this.r * xx.r, px.g = this.g * xx.g, px.b = this.b * xx.b, px
+       BRP(PP) {
+         return this.nAP(PP, PP)
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L72-L73` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L223-L224) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L72-L73)

```diff
-       multiplyInPlace(xx) {
-         return this.r *= xx.r, this.g *= xx.g, this.b *= xx.b, this
+       add(PP) {
+         return new gP(this.x + PP.x, this.y + PP.y)
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L75-L76` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L226-L227) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L75-L76)

```diff
-       multiplyByFloats(xx, px, gx) {
-         return new sx(this.r * xx, this.g * px, this.b * gx)
+       addToRef(PP, JP) {
+         return JP.x = this.x + PP.x, JP.y = this.y + PP.y, JP
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L78-L79` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L229-L230) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L78-L79)

```diff
-       divide(xx) {
-         throw new ReferenceError("Can not divide a color")
+       addInPlace(PP) {
+         return this.x += PP.x, this.y += PP.y, this
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L81-L82` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L232-L233) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L81-L82)

```diff
-       divideToRef(xx, px) {
-         throw new ReferenceError("Can not divide a color")
+       addInPlaceFromFloats(PP, JP) {
+         return this.x += PP, this.y += JP, this
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L84-L85` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L235-L236) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L84-L85)

```diff
-       divideInPlace(xx) {
-         throw new ReferenceError("Can not divide a color")
+       addVector3(PP) {
+         return new gP(this.x + PP.x, this.y + PP.y)
```

#### 23. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L87-L88` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L238-L239) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L87-L88)

```diff
-       minimizeInPlace(xx) {
-         return this.minimizeInPlaceFromFloats(xx.r, xx.g, xx.b)
+       subtract(PP) {
+         return new gP(this.x - PP.x, this.y - PP.y)
```

#### 24. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L90-L91` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L241-L242) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L90-L91)

```diff
-       maximizeInPlace(xx) {
-         return this.maximizeInPlaceFromFloats(xx.r, xx.g, xx.b)
+       subtractToRef(PP, JP) {
+         return JP.x = this.x - PP.x, JP.y = this.y - PP.y, JP
```

#### 25. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L93-L94` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L244-L245) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L93-L94)

```diff
-       minimizeInPlaceFromFloats(xx, px, gx) {
-         return this.r = Math.min(xx, this.r), this.g = Math.min(px, this.g), this.b = Math.min(gx, this.b), this
+       DIP(PP) {
+         return this.x -= PP.x, this.y -= PP.y, this
```

#### 26. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L96-L97` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L247-L248) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L96-L97)

```diff
-       maximizeInPlaceFromFloats(xx, px, gx) {
-         return this.r = Math.max(xx, this.r), this.g = Math.max(px, this.g), this.b = Math.max(gx, this.b), this
+       multiplyInPlace(PP) {
+         return this.x *= PP.x, this.y *= PP.y, this
```

#### 27. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L99-L100` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L250-L251) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L99-L100)

```diff
-       floorToRef(xx) {
-         throw new ReferenceError("Can not floor a color")
+       multiply(PP) {
+         return new gP(this.x * PP.x, this.y * PP.y)
```

#### 28. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L102-L103` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L253-L254) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L102-L103)

```diff
-       floor() {
-         throw new ReferenceError("Can not floor a color")
+       multiplyToRef(PP, JP) {
+         return JP.x = this.x * PP.x, JP.y = this.y * PP.y, JP
```

#### 29. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L105-L106` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L256-L257) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L105-L106)

```diff
-       fractToRef(xx) {
-         throw new ReferenceError("Can not fract a color")
+       multiplyByFloats(PP, JP) {
+         return new gP(this.x * PP, this.y * JP)
```

#### 30. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L108-L109` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L259-L260) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L108-L109)

```diff
-       fract() {
-         throw new ReferenceError("Can not fract a color")
+       divide(PP) {
+         return new gP(this.x / PP.x, this.y / PP.y)
```

#### 31. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L111-L112` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L262-L266) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L111-L112)

```diff
-       equals(xx) {
-         return xx && this.r === xx.r && this.g === xx.g && this.b === xx.b
+       divideToRef(PP, JP) {
+         return JP.x = this.x / PP.x, JP.y = this.y / PP.y, JP
+       }
+       divideInPlace(PP) {
+         return this.x = this.x / PP.x, this.y = this.y / PP.y, this
```

#### 32. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L114-L115` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L268-L269) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L114-L115)

```diff
-       equalsFloats(xx, px, gx) {
-         return this.rzx(xx, px, gx)
+       minimizeInPlace(PP) {
+         return this.minimizeInPlaceFromFloats(PP.x, PP.y)
```

#### 33. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L117-L118` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L271-L272) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L117-L118)

```diff
-       rzx(xx, px, gx) {
-         return this.r === xx && this.g === px && this.b === gx
+       maximizeInPlace(PP) {
+         return this.maximizeInPlaceFromFloats(PP.x, PP.y)
```

#### 34. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L120-L122` → after: `L274-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L274-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L274-L284) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L120-L122)

```diff
-       equalsWithEpsilon(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px.e;
-         return (0, Ux.WithinEpsilon)(this.r, xx.r, px) && (0, Ux.WithinEpsilon)(this.g, xx.g, px) && (0, Ux.WithinEpsilon)(this.b, xx.b, px)
+       minimizeInPlaceFromFloats(PP, JP) {
+         return this.x = Math.min(PP, this.x), this.y = Math.min(JP, this.y), this
+       }
+       maximizeInPlaceFromFloats(PP, JP) {
+         return this.x = Math.max(PP, this.x), this.y = Math.max(JP, this.y), this
+       }
+       subtractFromFloats(PP, JP) {
+         return new gP(this.x - PP, this.y - JP)
+       }
+       subtractFromFloatsToRef(PP, JP, RP) {
+         return RP.x = this.x - PP, RP.y = this.y - JP, RP
```

#### 35. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L125` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L287) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L125)

```diff
-         throw new ReferenceError("Can not negate a color")
+         return new gP(-this.x, -this.y)
```

#### 36. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L128` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L290) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L128)

```diff
-         throw new ReferenceError("Can not negate a color")
+         return this.x *= -1, this.y *= -1, this
```

#### 37. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L131-L134` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L293) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L131-L134)

```diff
-         throw new ReferenceError("Can not negate a color")
-       }
-       scale(xx) {
-         return new sx(this.r * xx, this.g * xx, this.b * xx)
+         return PP.x = -this.x, PP.y = -this.y, PP
```

#### 38. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L137` → after: `L296-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L296-L299) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L137)

```diff
-         return this.r *= xx, this.g *= xx, this.b *= xx, this
+         return this.x *= PP, this.y *= PP, this
+       }
+       scale(PP) {
+         return new gP(this.x * PP, this.y * PP)
```

#### 39. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L140` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L302) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L140)

```diff
-         return px.r = this.r * xx, px.g = this.g * xx, px.b = this.b * xx, px
+         return JP.x = this.x * PP, JP.y = this.y * PP, JP
```

#### 40. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L143-L149` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L305) · [Before (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L143-L149)

```diff
-         return px.r += this.r * xx, px.g += this.g * xx, px.b += this.b * xx, px
-       }
-       clampToRef() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           gx = arguments.length > 2 ? arguments[2] : void 0;
-         return gx.r = (0, Ux.Clamp)(this.r, xx, px), gx.g = (0, Ux.Clamp)(this.g, xx, px), gx.b = (0, Ux.Clamp)(this.b, xx, px), gx
+         return JP.x += this.x * PP, JP.y += this.y * PP, JP
```

#### 41. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L151-L152` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L307-L308) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L151-L152)

```diff
-       add(xx) {
-         return new sx(this.r + xx.r, this.g + xx.g, this.b + xx.b)
+       equals(PP) {
+         return PP && this.x === PP.x && this.y === PP.y
```

#### 42. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L154-L155` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L310-L312) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L154-L155)

```diff
-       addInPlace(xx) {
-         return this.r += xx.r, this.g += xx.g, this.b += xx.b, this
+       equalsWithEpsilon(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.e;
+         return PP && (0, GP.WithinEpsilon)(this.x, PP.x, JP) && (0, GP.WithinEpsilon)(this.y, PP.y, JP)
```

#### 43. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L157-L158` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L314-L315) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L157-L158)

```diff
-       addInPlaceFromFloats(xx, px, gx) {
-         return this.r += xx, this.g += px, this.b += gx, this
+       GgP(PP, JP) {
+         return this.x === PP && this.y === JP
```

#### 44. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L160-L161` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L317-L318) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L160-L161)

```diff
-       addToRef(xx, px) {
-         return px.r = this.r + xx.r, px.g = this.g + xx.g, px.b = this.b + xx.b, px
+       floor() {
+         return new gP(Math.floor(this.x), Math.floor(this.y))
```

#### 45. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L163-L164` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L320-L321) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L163-L164)

```diff
-       subtract(xx) {
-         return new sx(this.r - xx.r, this.g - xx.g, this.b - xx.b)
+       floorToRef(PP) {
+         return PP.x = Math.floor(this.x), PP.y = Math.floor(this.y), PP
```

#### 46. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L166-L167` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L323-L324) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L166-L167)

```diff
-       subtractToRef(xx, px) {
-         return px.r = this.r - xx.r, px.g = this.g - xx.g, px.b = this.b - xx.b, px
+       fract() {
+         return new gP(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
```

#### 47. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L169-L170` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L326-L327) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L169-L170)

```diff
-       wzx(xx) {
-         return this.r -= xx.r, this.g -= xx.g, this.b -= xx.b, this
+       fractToRef(PP) {
+         return PP.x = this.x - Math.floor(this.x), PP.y = this.y - Math.floor(this.y), PP
```

#### 48. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L172-L173` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L329-L330) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L172-L173)

```diff
-       subtractFromFloats(xx, px, gx) {
-         return new sx(this.r - xx, this.g - px, this.b - gx)
+       rotate(PP) {
+         return this.rotateToRef(PP, new gP)
```

#### 49. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L175-L176` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L332-L335) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L175-L176)

```diff
-       subtractFromFloatsToRef(xx, px, gx, Zx) {
-         return Zx.r = this.r - xx, Zx.g = this.g - px, Zx.b = this.b - gx, Zx
+       rotateToRef(PP, JP) {
+         const RP = Math.cos(PP),
+           AP = Math.sin(PP);
+         return JP.x = RP * this.x - AP * this.y, JP.y = AP * this.x + RP * this.y, JP
```

#### 50. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L178-L179` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L337-L338) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L178-L179)

```diff
-       clone() {
-         return new sx(this.r, this.g, this.b)
+       length() {
+         return Math.sqrt(this.x * this.x + this.y * this.y)
```

#### 51. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L181-L182` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L340-L341) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L181-L182)

```diff
-       iJ(xx) {
-         return this.r = xx.r, this.g = xx.g, this.b = xx.b, this
+       lengthSquared() {
+         return this.x * this.x + this.y * this.y
```

#### 52. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L184-L185` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L343-L344) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L184-L185)

```diff
-       Egx(xx, px, gx) {
-         return this.r = xx, this.g = px, this.b = gx, this
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 53. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L187-L215` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L346-L347) · [Before (L187-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L187-L215)

```diff
-       set(xx, px, gx) {
-         return this.Egx(xx, px, gx)
-       }
-       dgx(xx) {
-         return this.r = this.g = this.b = xx, this
-       }
-       toHexString() {
-         const xx = Math.round(255 * this.r),
-           px = Math.round(255 * this.g),
-           gx = Math.round(255 * this.b);
-         return "#" + (0, Ux.ToHex)(xx) + (0, Ux.ToHex)(px) + (0, Ux.ToHex)(gx)
-       }
-       fromHexString(xx) {
-         return "#" !== xx.substring(0, 1) || 7 !== xx.length || (this.r = parseInt(xx.substring(1, 3), 16) / 255, this.g = parseInt(xx.substring(3, 5), 16) / 255, this.b = parseInt(xx.substring(5, 7), 16) / 255), this
-       }
-       toHSV() {
- ... (13 more removed lines; see GitHub link above)
+       normalizeFromLength(PP) {
+         return 0 === PP || 1 === PP ? this : this.scaleInPlace(1 / PP)
```

#### 54. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L217-L218` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L349) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L217-L218)

```diff
-       toLinearSpace() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       normalizeToNew() {
```

#### 55. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L220` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L351) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L220)

```diff
-         return this.toLinearSpaceToRef(px, xx), px
+         return this.normalizeToRef(PP), PP
```

#### 56. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L222-L223` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L353-L355) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L222-L223)

```diff
-       toLinearSpaceToRef(xx) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = fx(this.r), xx.g = fx(this.g), xx.b = fx(this.b)) : (xx.r = Fx(this.r), xx.g = Fx(this.g), xx.b = Fx(this.b)), this
+       normalizeToRef(PP) {
+         const JP = this.length();
+         return 0 === JP || 1 === JP ? (PP.x = this.x, PP.y = this.y, PP) : this.scaleToRef(1 / JP, PP)
```

#### 57. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L225-L228` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L357-L358) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L225-L228)

```diff
-       toGammaSpace() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const px = new sx;
-         return this.toGammaSpaceToRef(px, xx), px
+       clone() {
+         return new gP(this.x, this.y)
```

#### 58. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L230-L231` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L360-L361) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L230-L231)

```diff
-       toGammaSpaceToRef(xx) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = kx(this.r), xx.g = kx(this.g), xx.b = kx(this.b)) : (xx.r = zx(this.r), xx.g = zx(this.g), xx.b = zx(this.b)), this
+       dot(PP) {
+         return this.x * PP.x + this.y * PP.y
```

#### 59. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L233-L246` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L363-L364) · [Before (L233-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L233-L246)

```diff
-       static HSVtoRGBToRef(xx, px, gx, Zx) {
-         const Px = gx * px,
-           Ux = xx / 60,
-           bx = Px * (1 - Math.abs(Ux % 2 - 1));
-         let Fx = 0,
-           fx = 0,
-           zx = 0;
-         Ux >= 0 && Ux <= 1 ? (Fx = Px, fx = bx) : Ux >= 1 && Ux <= 2 ? (Fx = bx, fx = Px) : Ux >= 2 && Ux <= 3 ? (fx = Px, zx = bx) : Ux >= 3 && Ux <= 4 ? (fx = bx, zx = Px) : Ux >= 4 && Ux <= 5 ? (Fx = bx, zx = Px) : Ux >= 5 && Ux <= 6 && (Fx = Px, zx = bx);
-         const kx = gx - Px;
-         return Zx.r = Fx + kx, Zx.g = fx + kx, Zx.b = zx + kx, Zx
-       }
-       static FromHSV(xx, px, gx) {
-         const Zx = new sx(0, 0, 0);
-         return sx.HSVtoRGBToRef(xx, px, gx, Zx), Zx
+       static Zero() {
+         return new gP(0, 0)
```

#### 60. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L248-L249` → after: `L366-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L366-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L366-L380) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L248-L249)

```diff
-       static FromHexString(xx) {
-         return new sx(0, 0, 0).fromHexString(xx)
+       static One() {
+         return new gP(1, 1)
+       }
+       static Random() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new gP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
+       }
+       static RandomToRef() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return (arguments.length > 2 ? arguments[2] : void 0).nAP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
+       }
+       static get ZeroReadOnly() {
+         return gP._ZeroReadOnly
```

#### 61. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L253` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L384) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L253)

```diff
-         return new sx(xx[px], xx[px + 1], xx[px + 2])
+         return new gP(PP[JP], PP[JP + 1])
```

#### 62. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L255-L258` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L386-L387) · [Before (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L255-L258)

```diff
-       static FromArrayToRef(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           gx = arguments.length > 2 ? arguments[2] : void 0;
-         gx.r = xx[px], gx.g = xx[px + 1], gx.b = xx[px + 2]
+       static FromArrayToRef(PP, JP, RP) {
+         return RP.x = PP[JP], RP.y = PP[JP + 1], RP
```

#### 63. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L260-L261` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L389-L390) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L260-L261)

```diff
-       static FromInts(xx, px, gx) {
-         return new sx(xx / 255, px / 255, gx / 255)
+       static FromFloatsToRef(PP, JP, RP) {
+         return RP.nAP(PP, JP), RP
```

#### 64. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L263-L265` → after: `L392-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L392-L397) · [Before (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L263-L265)

```diff
-       static Lerp(xx, px, gx) {
-         const Zx = new sx(0, 0, 0);
-         return sx.LerpToRef(xx, px, gx, Zx), Zx
+       static CatmullRom(PP, JP, RP, AP, fP) {
+         const sP = fP * fP,
+           SP = fP * sP,
+           GP = .5 * (2 * JP.x + (-PP.x + RP.x) * fP + (2 * PP.x - 5 * JP.x + 4 * RP.x - AP.x) * sP + (-PP.x + 3 * JP.x - 3 * RP.x + AP.x) * SP),
+           lP = .5 * (2 * JP.y + (-PP.y + RP.y) * fP + (2 * PP.y - 5 * JP.y + 4 * RP.y - AP.y) * sP + (-PP.y + 3 * JP.y - 3 * RP.y + AP.y) * SP);
+         return new gP(GP, lP)
```

#### 65. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L267-L268` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L399-L405) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L267-L268)

```diff
-       static LerpToRef(xx, px, gx, Zx) {
-         Zx.r = xx.r + (px.r - xx.r) * gx, Zx.g = xx.g + (px.g - xx.g) * gx, Zx.b = xx.b + (px.b - xx.b) * gx
+       static ClampToRef(PP, JP, RP, AP) {
+         return AP.x = (0, GP.Clamp)(PP.x, JP.x, RP.x), AP.y = (0, GP.Clamp)(PP.y, JP.y, RP.y), AP
+       }
+       static Clamp(PP, JP, RP) {
+         const AP = (0, GP.Clamp)(PP.x, JP.x, RP.x),
+           fP = (0, GP.Clamp)(PP.y, JP.y, RP.y);
+         return new gP(AP, fP)
```

#### 66. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L277-L280` → after: `L414-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L414-L416) · [Before (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L277-L280)

```diff
-           ax = xx.r * Fx + gx.r * fx + px.r * zx + Zx.r * kx,
-           wx = xx.g * Fx + gx.g * fx + px.g * zx + Zx.g * kx,
-           Nx = xx.b * Fx + gx.b * fx + px.b * zx + Zx.b * kx;
-         return new sx(ax, wx, Nx)
+           jP = PP.x * GP + RP.x * lP + JP.x * wP + AP.x * IP,
+           vP = PP.y * GP + RP.y * lP + JP.y * wP + AP.y * IP;
+         return new gP(jP, vP)
```

#### 67. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L283-L284` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L419) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L283-L284)

```diff
-         const Ux = sx.Black();
-         return this.Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux), Ux
+         return this.Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, new gP)
```

#### 68. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L288` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L423) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L288)

```diff
-         Ux.r = 6 * (bx - Px) * xx.r + (3 * bx - 4 * Px + 1) * px.r + 6 * (-bx + Px) * gx.r + (3 * bx - 2 * Px) * Zx.r, Ux.g = 6 * (bx - Px) * xx.g + (3 * bx - 4 * Px + 1) * px.g + 6 * (-bx + Px) * gx.g + (3 * bx - 2 * Px) * Zx.g, Ux.b = 6 * (bx - Px) * xx.b + (3 * bx - 4 * Px + 1 … [truncated]
+         return sP.x = 6 * (SP - fP) * PP.x + (3 * SP - 4 * fP + 1) * JP.x + 6 * (-SP + fP) * RP.x + (3 * SP - 2 * fP) * AP.x, sP.y = 6 * (SP - fP) * PP.y + (3 * SP - 4 * fP + 1) * JP.y + 6 * (-SP + fP) * RP.y + (3 * SP - 2 * fP) * AP.y, sP
```

#### 69. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L290-L291` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L425-L426) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L290-L291)

```diff
-       static Red() {
-         return new sx(1, 0, 0)
+       static Lerp(PP, JP, RP) {
+         return gP.LerpToRef(PP, JP, RP, new gP)
```

#### 70. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L293-L294` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L428-L429) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L293-L294)

```diff
-       static Green() {
-         return new sx(0, 1, 0)
+       static LerpToRef(PP, JP, RP, AP) {
+         return AP.x = PP.x + (JP.x - PP.x) * RP, AP.y = PP.y + (JP.y - PP.y) * RP, AP
```

#### 71. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L296-L297` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L431-L432) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L296-L297)

```diff
-       static Blue() {
-         return new sx(0, 0, 1)
+       static Dot(PP, JP) {
+         return PP.x * JP.x + PP.y * JP.y
```

#### 72. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L299-L300` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L434-L435) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L299-L300)

```diff
-       static Black() {
-         return new sx(0, 0, 0)
+       static Normalize(PP) {
+         return gP.NormalizeToRef(PP, new gP)
```

#### 73. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L302-L303` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L437-L438) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L302-L303)

```diff
-       static get BlackReadOnly() {
-         return sx._BlackReadOnly
+       static NormalizeToRef(PP, JP) {
+         return PP.normalizeToRef(JP), JP
```

#### 74. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L305-L306` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L440-L443) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L305-L306)

```diff
-       static White() {
-         return new sx(1, 1, 1)
+       static Minimize(PP, JP) {
+         const RP = PP.x < JP.x ? PP.x : JP.x,
+           AP = PP.y < JP.y ? PP.y : JP.y;
+         return new gP(RP, AP)
```

#### 75. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L308-L309` → after: `L445-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L445-L448) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L308-L309)

```diff
-       static Purple() {
-         return new sx(.5, 0, .5)
+       static Maximize(PP, JP) {
+         const RP = PP.x > JP.x ? PP.x : JP.x,
+           AP = PP.y > JP.y ? PP.y : JP.y;
+         return new gP(RP, AP)
```

#### 76. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L311-L312` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L450-L451) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L311-L312)

```diff
-       static Magenta() {
-         return new sx(1, 0, 1)
+       static Transform(PP, JP) {
+         return gP.TransformToRef(PP, JP, new gP)
```

#### 77. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L314-L315` → after: `L453-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L453-L457) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L314-L315)

```diff
-       static Yellow() {
-         return new sx(1, 1, 0)
+       static TransformToRef(PP, JP, RP) {
+         const AP = JP.m,
+           fP = PP.x * AP[0] + PP.y * AP[4] + AP[12],
+           sP = PP.x * AP[1] + PP.y * AP[5] + AP[13];
+         return RP.x = fP, RP.y = sP, RP
```

#### 78. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L317-L318` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L459-L464) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L317-L318)

```diff
-       static Gray() {
-         return new sx(.5, .5, .5)
+       static PointInTriangle(PP, JP, RP, AP) {
+         const fP = .5 * (-RP.y * AP.x + JP.y * (-RP.x + AP.x) + JP.x * (RP.y - AP.y) + RP.x * AP.y),
+           sP = fP < 0 ? -1 : 1,
+           SP = (JP.y * AP.x - JP.x * AP.y + (AP.y - JP.y) * PP.x + (JP.x - AP.x) * PP.y) * sP,
+           GP = (JP.x * RP.y - JP.y * RP.x + (JP.y - RP.y) * PP.x + (RP.x - JP.x) * PP.y) * sP;
+         return SP > 0 && GP > 0 && SP + GP < 2 * fP * sP
```

#### 79. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L320-L321` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L466-L467) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L320-L321)

```diff
-       static Teal() {
-         return new sx(0, 1, 1)
+       static Distance(PP, JP) {
+         return Math.sqrt(gP.DistanceSquared(PP, JP))
```

#### 80. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L323-L324` → after: `L469-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L469-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L469-L486) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L323-L324)

```diff
-       static Random() {
-         return new sx(Math.random(), Math.random(), Math.random())
+       static DistanceSquared(PP, JP) {
+         const RP = PP.x - JP.x,
+           AP = PP.y - JP.y;
+         return RP * RP + AP * AP
+       }
+       static Center(PP, JP) {
+         return gP.CenterToRef(PP, JP, new gP)
+       }
+       static CenterToRef(PP, JP, RP) {
+         return RP.nAP((PP.x + JP.x) / 2, (PP.y + JP.y) / 2)
+       }
+       static DistanceOfPointFromSegment(PP, JP, RP) {
+         const AP = gP.DistanceSquared(JP, RP);
+         if (0 === AP) return gP.Distance(PP, JP);
+         const fP = RP.subtract(JP),
+           sP = Math.max(0, Math.min(1, gP.Dot(PP.subtract(JP), fP) / AP)),
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L327` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L489) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L327)

```diff
-     sx._V8PerformanceHack = new sx(.5, .5, .5), sx._BlackReadOnly = sx.Black();
+     gP._V8PerformanceHack = new gP(.5, .5), gP._ZeroReadOnly = gP.Zero();
```

#### 82. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L332-L334` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L512-L523) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L332-L334)

```diff
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = xx, this.g = px, this.b = gx, this.a = Zx
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this._isDirty = !0, this._x = PP, this._y = JP, this._z = RP
+       }
+       toString() {
+         return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
+       }
+       getClassName() {
+         return "Cy"
+       }
+       getHashCode() {
+         let PP = IP(this._x);
+         return PP = 397 * PP ^ IP(this._y), PP = 397 * PP ^ IP(this._z), PP
```

#### 83. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L336-L337` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L525-L526) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L336-L337)

```diff
-       dbx() {
-         return [this.r, this.g, this.b, this.a]
+       sGP() {
+         return [this._x, this._y, this._z]
```

#### 84. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L341` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L530) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L341)

```diff
-         return xx[px] = this.r, xx[px + 1] = this.g, xx[px + 2] = this.b, xx[px + 3] = this.a, this
+         return PP[JP] = this._x, PP[JP + 1] = this._y, PP[JP + 2] = this._z, this
```

#### 85. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L345` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L534) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L345)

```diff
-         return this.r = xx[px], this.g = xx[px + 1], this.b = xx[px + 2], this.a = xx[px + 3], this
+         return jP.FromArrayToRef(PP, JP, this), this
```

#### 86. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L347-L348` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L536-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L536-L543) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L347-L348)

```diff
-       equals(xx) {
-         return xx && this.r === xx.r && this.g === xx.g && this.b === xx.b && this.a === xx.a
+       toQuaternion() {
+         return yP.RotationYawPitchRoll(this._y, this._x, this._z)
+       }
+       addInPlace(PP) {
+         return this._x += PP._x, this._y += PP._y, this._z += PP._z, this._isDirty = !0, this
+       }
+       addInPlaceFromFloats(PP, JP, RP) {
+         return this._x += PP, this._y += JP, this._z += RP, this._isDirty = !0, this
```

#### 87. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L351` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L546) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L351)

```diff
-         return new ax(this.r + xx.r, this.g + xx.g, this.b + xx.b, this.a + xx.a)
+         return new jP(this._x + PP._x, this._y + PP._y, this._z + PP._z)
```

#### 88. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L354-L357` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L549) · [Before (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L354-L357)

```diff
-         return px.r = this.r + xx.r, px.g = this.g + xx.g, px.b = this.b + xx.b, px.a = this.a + xx.a, px
-       }
-       addInPlace(xx) {
-         return this.r += xx.r, this.g += xx.g, this.b += xx.b, this.a += xx.a, this
+         return JP._x = this._x + PP._x, JP._y = this._y + PP._y, JP._z = this._z + PP._z, JP._isDirty = !0, JP
```

#### 89. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L359-L360` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L551-L552) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L359-L360)

```diff
-       addInPlaceFromFloats(xx, px, gx, Zx) {
-         return this.r += xx, this.g += px, this.b += gx, this.a += Zx, this
+       DIP(PP) {
+         return this._x -= PP._x, this._y -= PP._y, this._z -= PP._z, this._isDirty = !0, this
```

#### 90. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L363` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L555) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L363)

```diff
-         return new ax(this.r - xx.r, this.g - xx.g, this.b - xx.b, this.a - xx.a)
+         return new jP(this._x - PP._x, this._y - PP._y, this._z - PP._z)
```

#### 91. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L366` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L558) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L366)

```diff
-         return px.r = this.r - xx.r, px.g = this.g - xx.g, px.b = this.b - xx.b, px.a = this.a - xx.a, px
+         return this.subtractFromFloatsToRef(PP._x, PP._y, PP._z, JP)
```

#### 92. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L368-L369` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L560-L561) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L368-L369)

```diff
-       wzx(xx) {
-         return this.r -= xx.r, this.g -= xx.g, this.b -= xx.b, this.a -= xx.a, this
+       subtractFromFloats(PP, JP, RP) {
+         return new jP(this._x - PP, this._y - JP, this._z - RP)
```

#### 93. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L371-L372` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L563-L564) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L371-L372)

```diff
-       subtractFromFloats(xx, px, gx, Zx) {
-         return new ax(this.r - xx, this.g - px, this.b - gx, this.a - Zx)
+       subtractFromFloatsToRef(PP, JP, RP, AP) {
+         return AP._x = this._x - PP, AP._y = this._y - JP, AP._z = this._z - RP, AP._isDirty = !0, AP
```

#### 94. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L374-L375` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L566-L567) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L374-L375)

```diff
-       subtractFromFloatsToRef(xx, px, gx, Zx, Px) {
-         return Px.r = this.r - xx, Px.g = this.g - px, Px.b = this.b - gx, Px.a = this.a - Zx, Px
+       By() {
+         return new jP(-this._x, -this._y, -this._z)
```

#### 95. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L377-L378` → after: `L569-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L569-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L569-L573) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L377-L378)

```diff
-       scale(xx) {
-         return new ax(this.r * xx, this.g * xx, this.b * xx, this.a * xx)
+       negateInPlace() {
+         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       }
+       negateToRef(PP) {
+         return PP._x = -1 * this._x, PP._y = -1 * this._y, PP._z = -1 * this._z, PP._isDirty = !0, PP
```

#### 96. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L381` → after: `L576-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L576-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L576-L579) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L381)

```diff
-         return this.r *= xx, this.g *= xx, this.b *= xx, this.a *= xx, this
+         return this._x *= PP, this._y *= PP, this._z *= PP, this._isDirty = !0, this
+       }
+       scale(PP) {
+         return new jP(this._x * PP, this._y * PP, this._z * PP)
```

#### 97. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L384` → after: `L582-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L582-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L582-L611) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L384)

```diff
-         return px.r = this.r * xx, px.g = this.g * xx, px.b = this.b * xx, px.a = this.a * xx, px
+         return JP._x = this._x * PP, JP._y = this._y * PP, JP._z = this._z * PP, JP._isDirty = !0, JP
+       }
+       getNormalToRef(PP) {
+         const JP = this.length();
+         let RP = Math.acos(this._y / JP);
+         const AP = Math.atan2(this._z, this._x);
+         RP > Math.PI / 2 ? RP -= Math.PI / 2 : RP += Math.PI / 2;
+         const fP = JP * Math.sin(RP) * Math.cos(AP),
+           sP = JP * Math.cos(RP),
+           SP = JP * Math.sin(RP) * Math.sin(AP);
+         return PP.set(fP, sP, SP), PP
+       }
+       applyRotationQuaternionToRef(PP, JP) {
+         const RP = this._x,
+           AP = this._y,
+           fP = this._z,
+ ... (14 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L387` → after: `L614-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L614-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L614-L631) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L387)

```diff
-         return px.r += this.r * xx, px.g += this.g * xx, px.b += this.b * xx, px.a += this.a * xx, px
+         return JP._x += this._x * PP, JP._y += this._y * PP, JP._z += this._z * PP, JP._isDirty = !0, JP
+       }
+       projectOnPlane(PP, JP) {
+         return this.projectOnPlaneToRef(PP, JP, new jP)
+       }
+       projectOnPlaneToRef(PP, JP, RP) {
+         const AP = PP.normal,
+           fP = PP.d,
+           sP = pP.Cy[0];
+         this.subtractToRef(JP, sP), sP.normalize();
+         const SP = jP.Dot(sP, AP);
+         if (Math.abs(SP) < 1e-10) RP.BRP(1 / 0);
+         else {
+           const PP = -(jP.Dot(JP, AP) + fP) / SP,
+             GP = sP.scaleInPlace(PP);
+           JP.addToRef(GP, RP)
+ ... (2 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L389-L393` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L633-L634) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L389-L393)

```diff
-       clampToRef() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           gx = arguments.length > 2 ? arguments[2] : void 0;
-         return gx.r = (0, Ux.Clamp)(this.r, xx, px), gx.g = (0, Ux.Clamp)(this.g, xx, px), gx.b = (0, Ux.Clamp)(this.b, xx, px), gx.a = (0, Ux.Clamp)(this.a, xx, px), gx
+       equals(PP) {
+         return PP && this._x === PP._x && this._y === PP._y && this._z === PP._z
```

#### 100. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L395-L396` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L636-L638) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L395-L396)

```diff
-       multiply(xx) {
-         return new ax(this.r * xx.r, this.g * xx.g, this.b * xx.b, this.a * xx.a)
+       equalsWithEpsilon(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.e;
+         return PP && (0, GP.WithinEpsilon)(this._x, PP._x, JP) && (0, GP.WithinEpsilon)(this._y, PP._y, JP) && (0, GP.WithinEpsilon)(this._z, PP._z, JP)
```

#### 101. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L398-L399` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L640-L641) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L398-L399)

```diff
-       multiplyToRef(xx, px) {
-         return px.r = this.r * xx.r, px.g = this.g * xx.g, px.b = this.b * xx.b, px.a = this.a * xx.a, px
+       GgP(PP, JP, RP) {
+         return this._x === PP && this._y === JP && this._z === RP
```

#### 102. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L402` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L644) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L402)

```diff
-         return this.r *= xx.r, this.g *= xx.g, this.b *= xx.b, this.a *= xx.a, this
+         return this._x *= PP._x, this._y *= PP._y, this._z *= PP._z, this._isDirty = !0, this
```

#### 103. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L404-L405` → after: `L646-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L646-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L646-L653) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L404-L405)

```diff
-       multiplyByFloats(xx, px, gx, Zx) {
-         return new ax(this.r * xx, this.g * px, this.b * gx, this.a * Zx)
+       multiply(PP) {
+         return this.multiplyByFloats(PP._x, PP._y, PP._z)
+       }
+       multiplyToRef(PP, JP) {
+         return JP._x = this._x * PP._x, JP._y = this._y * PP._y, JP._z = this._z * PP._z, JP._isDirty = !0, JP
+       }
+       multiplyByFloats(PP, JP, RP) {
+         return new jP(this._x * PP, this._y * JP, this._z * RP)
```

#### 104. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L408` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L656) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L408)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return new jP(this._x / PP._x, this._y / PP._y, this._z / PP._z)
```

#### 105. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L411` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L659) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L411)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return JP._x = this._x / PP._x, JP._y = this._y / PP._y, JP._z = this._z / PP._z, JP._isDirty = !0, JP
```

#### 106. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L414` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L662) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L414)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return this._x = this._x / PP._x, this._y = this._y / PP._y, this._z = this._z / PP._z, this._isDirty = !0, this
```

#### 107. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L417` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L665) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L417)

```diff
-         return this.r = Math.min(this.r, xx.r), this.g = Math.min(this.g, xx.g), this.b = Math.min(this.b, xx.b), this.a = Math.min(this.a, xx.a), this
+         return this.minimizeInPlaceFromFloats(PP._x, PP._y, PP._z)
```

#### 108. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L420` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L668) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L420)

```diff
-         return this.r = Math.max(this.r, xx.r), this.g = Math.max(this.g, xx.g), this.b = Math.max(this.b, xx.b), this.a = Math.max(this.a, xx.a), this
+         return this.maximizeInPlaceFromFloats(PP._x, PP._y, PP._z)
```

#### 109. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L422-L423` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L670-L671) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L422-L423)

```diff
-       minimizeInPlaceFromFloats(xx, px, gx, Zx) {
-         return this.r = Math.min(xx, this.r), this.g = Math.min(px, this.g), this.b = Math.min(gx, this.b), this.a = Math.min(Zx, this.a), this
+       minimizeInPlaceFromFloats(PP, JP, RP) {
+         return PP < this._x && (this.x = PP), JP < this._y && (this.y = JP), RP < this._z && (this.z = RP), this
```

#### 110. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L425-L426` → after: `L673-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L673-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L673-L686) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L425-L426)

```diff
-       maximizeInPlaceFromFloats(xx, px, gx, Zx) {
-         return this.r = Math.max(xx, this.r), this.g = Math.max(px, this.g), this.b = Math.max(gx, this.b), this.a = Math.max(Zx, this.a), this
+       maximizeInPlaceFromFloats(PP, JP, RP) {
+         return PP > this._x && (this.x = PP), JP > this._y && (this.y = JP), RP > this._z && (this.z = RP), this
+       }
+       isNonUniformWithinEpsilon(PP) {
+         const JP = Math.abs(this._x),
+           RP = Math.abs(this._y);
+         if (!(0, GP.WithinEpsilon)(JP, RP, PP)) return !0;
+         const AP = Math.abs(this._z);
+         return !(0, GP.WithinEpsilon)(JP, AP, PP) || !(0, GP.WithinEpsilon)(RP, AP, PP)
+       }
+       get isNonUniform() {
+         const PP = Math.abs(this._x);
+         if (PP !== Math.abs(this._y)) return !0;
+         return PP !== Math.abs(this._z)
```

#### 111. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L429` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L689) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L429)

```diff
-         throw new ReferenceError("Can not floor a color")
+         return PP._x = Math.floor(this._x), PP._y = Math.floor(this._y), PP._z = Math.floor(this._z), PP._isDirty = !0, PP
```

#### 112. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L432` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L692) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L432)

```diff
-         throw new ReferenceError("Can not floor a color")
+         return new jP(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
```

#### 113. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L435` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L695) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L435)

```diff
-         throw new ReferenceError("Can not fract a color")
+         return PP._x = this._x - Math.floor(this._x), PP._y = this._y - Math.floor(this._y), PP._z = this._z - Math.floor(this._z), PP._isDirty = !0, PP
```

#### 114. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L438` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L698) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L438)

```diff
-         throw new ReferenceError("Can not fract a color")
+         return new jP(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
```

#### 115. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L440-L441` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L700-L701) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L440-L441)

```diff
-       kI() {
-         throw new ReferenceError("Can not negate a color")
+       length() {
+         return Math.sqrt(this.lengthSquared())
```

#### 116. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L443-L444` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L703-L704) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L443-L444)

```diff
-       negateInPlace() {
-         throw new ReferenceError("Can not negate a color")
+       lengthSquared() {
+         return this._x * this._x + this._y * this._y + this._z * this._z
```

#### 117. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L446-L447` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L706-L707) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L446-L447)

```diff
-       negateToRef(xx) {
-         throw new ReferenceError("Can not negate a color")
+       get hasAZeroComponent() {
+         return this._x * this._y * this._z === 0
```

#### 118. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L449-L451` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L709-L710) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L449-L451)

```diff
-       equalsWithEpsilon(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px.e;
-         return (0, Ux.WithinEpsilon)(this.r, xx.r, px) && (0, Ux.WithinEpsilon)(this.g, xx.g, px) && (0, Ux.WithinEpsilon)(this.b, xx.b, px) && (0, Ux.WithinEpsilon)(this.a, xx.a, px)
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 119. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L453-L454` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L712-L715) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L453-L454)

```diff
-       rzx(xx, px, gx, Zx) {
-         return this.r === xx && this.g === px && this.b === gx && this.a === Zx
+       reorderInPlace(PP) {
+         if ("xyz" === (PP = PP.toLowerCase())) return this;
+         const JP = pP.Cy[0].Wk(this);
+         return this.x = JP[PP[0]], this.y = JP[PP[1]], this.z = JP[PP[2]], this
```

#### 120. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L456-L457` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L717-L718) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L456-L457)

```diff
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
+       rotateByQuaternionToRef(PP, JP) {
+         return PP.toRotationMatrix(pP.Matrix[0]), jP.TransformCoordinatesToRef(this, pP.Matrix[0], JP), JP
```

#### 121. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L459-L460` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L720-L721) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L459-L460)

```diff
-       getClassName() {
-         return "Color4"
+       rotateByQuaternionAroundPointToRef(PP, JP, RP) {
+         return this.subtractToRef(JP, pP.Cy[0]), pP.Cy[0].rotateByQuaternionToRef(PP, pP.Cy[0]), JP.addToRef(pP.Cy[0], RP), RP
```

#### 122. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L462-L464` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L723-L734) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L462-L464)

```diff
-       getHashCode() {
-         let xx = 255 * this.r | 0;
-         return xx = 397 * xx ^ 255 * this.g, xx = 397 * xx ^ 255 * this.b, xx = 397 * xx ^ 255 * this.a, xx
+       cross(PP) {
+         return jP.CrossToRef(this, PP, new jP)
+       }
+       normalizeFromLength(PP) {
+         return 0 === PP || 1 === PP ? this : this.scaleInPlace(1 / PP)
+       }
+       normalizeToNew() {
+         return this.normalizeToRef(new jP)
+       }
+       normalizeToRef(PP) {
+         const JP = this.length();
+         return 0 === JP || 1 === JP ? (PP._x = this._x, PP._y = this._y, PP._z = this._z, PP._isDirty = !0, PP) : this.scaleToRef(1 / JP, PP)
```

#### 123. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L467` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L737) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L467)

```diff
-         return (new ax).iJ(this)
+         return new jP(this._x, this._y, this._z)
```

#### 124. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L470` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L740) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L470)

```diff
-         return this.r = xx.r, this.g = xx.g, this.b = xx.b, this.a = xx.a, this
+         return this.nAP(PP._x, PP._y, PP._z)
```

#### 125. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L472-L473` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L742-L743) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L472-L473)

```diff
-       Egx(xx, px, gx, Zx) {
-         return this.r = xx, this.g = px, this.b = gx, this.a = Zx, this
+       nAP(PP, JP, RP) {
+         return this._x = PP, this._y = JP, this._z = RP, this._isDirty = !0, this
```

#### 126. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L475-L476` → after: `L745-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L745-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L745-L804) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L475-L476)

```diff
-       set(xx, px, gx, Zx) {
-         return this.Egx(xx, px, gx, Zx)
+       set(PP, JP, RP) {
+         return this.nAP(PP, JP, RP)
+       }
+       BRP(PP) {
+         return this._x = this._y = this._z = PP, this._isDirty = !0, this
+       }
+       static GetClipFactor(PP, JP, RP, AP) {
+         const fP = jP.Dot(PP, RP);
+         return (fP - AP) / (fP - jP.Dot(JP, RP))
+       }
+       static GetAngleBetweenVectors(PP, JP, RP) {
+         const AP = PP.normalizeToRef(pP.Cy[1]),
+           fP = JP.normalizeToRef(pP.Cy[2]);
+         let sP = jP.Dot(AP, fP);
+         sP = (0, GP.Clamp)(sP, -1, 1);
+         const SP = Math.acos(sP),
+ ... (44 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L478-L479` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L806-L808) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L478-L479)

```diff
-       dgx(xx) {
-         return this.r = this.g = this.b = this.a = xx, this
+       static FromArray(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new jP(PP[JP], PP[JP + 1], PP[JP + 2])
```

#### 128. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L481-L488` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L810-L811) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L481-L488)

```diff
-       toHexString() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const px = Math.round(255 * this.r),
-           gx = Math.round(255 * this.g),
-           Zx = Math.round(255 * this.b);
-         if (xx) return "#" + (0, Ux.ToHex)(px) + (0, Ux.ToHex)(gx) + (0, Ux.ToHex)(Zx);
-         const Px = Math.round(255 * this.a);
-         return "#" + (0, Ux.ToHex)(px) + (0, Ux.ToHex)(gx) + (0, Ux.ToHex)(Zx) + (0, Ux.ToHex)(Px)
+       static FromFloatArray(PP, JP) {
+         return jP.FromArray(PP, JP)
```

#### 129. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L490-L491` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L813-L814) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L490-L491)

```diff
-       fromHexString(xx) {
-         return "#" !== xx.substring(0, 1) || 9 !== xx.length && 7 !== xx.length || (this.r = parseInt(xx.substring(1, 3), 16) / 255, this.g = parseInt(xx.substring(3, 5), 16) / 255, this.b = parseInt(xx.substring(5, 7), 16) / 255, 9 === xx.length && (this.a = parseInt(xx.substrin … [truncated]
+       static FromArrayToRef(PP, JP, RP) {
+         return RP._x = PP[JP], RP._y = PP[JP + 1], RP._z = PP[JP + 2], RP._isDirty = !0, RP
```

#### 130. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L493-L496` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L816-L817) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L493-L496)

```diff
-       toLinearSpace() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const px = new ax;
-         return this.toLinearSpaceToRef(px, xx), px
+       static FromFloatArrayToRef(PP, JP, RP) {
+         return jP.FromArrayToRef(PP, JP, RP)
```

#### 131. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L498-L499` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L819-L820) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L498-L499)

```diff
-       toLinearSpaceToRef(xx) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = fx(this.r), xx.g = fx(this.g), xx.b = fx(this.b)) : (xx.r = Fx(this.r), xx.g = Fx(this.g), xx.b = Fx(this.b)), xx.a = this.a, this
+       static FromFloatsToRef(PP, JP, RP, AP) {
+         return AP.nAP(PP, JP, RP), AP
```

#### 132. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L501-L504` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L822-L823) · [Before (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L501-L504)

```diff
-       toGammaSpace() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const px = new ax;
-         return this.toGammaSpaceToRef(px, xx), px
+       static Zero() {
+         return new jP(0, 0, 0)
```

#### 133. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L506-L507` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L825-L826) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L506-L507)

```diff
-       toGammaSpaceToRef(xx) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = kx(this.r), xx.g = kx(this.g), xx.b = kx(this.b)) : (xx.r = zx(this.r), xx.g = zx(this.g), xx.b = zx(this.b)), xx.a = this.a, this
+       static One() {
+         return new jP(1, 1, 1)
```

#### 134. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L509-L510` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L828-L829) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L509-L510)

```diff
-       static FromHexString(xx) {
-         return "#" !== xx.substring(0, 1) || 9 !== xx.length && 7 !== xx.length ? new ax(0, 0, 0, 0) : new ax(0, 0, 0, 1).fromHexString(xx)
+       static Up() {
+         return new jP(0, 1, 0)
```

#### 135. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L512-L513` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L831-L832) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L512-L513)

```diff
-       static Lerp(xx, px, gx) {
-         return ax.LerpToRef(xx, px, gx, new ax)
+       static get UpReadOnly() {
+         return jP._UpReadOnly
```

#### 136. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L515-L516` → after: `L834-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L834-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L834-L933) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L515-L516)

```diff
-       static LerpToRef(xx, px, gx, Zx) {
-         return Zx.r = xx.r + (px.r - xx.r) * gx, Zx.g = xx.g + (px.g - xx.g) * gx, Zx.b = xx.b + (px.b - xx.b) * gx, Zx.a = xx.a + (px.a - xx.a) * gx, Zx
+       static get DownReadOnly() {
+         return jP._DownReadOnly
+       }
+       static get RightReadOnly() {
+         return jP._RightReadOnly
+       }
+       static get LeftReadOnly() {
+         return jP._LeftReadOnly
+       }
+       static get LeftHandedForwardReadOnly() {
+         return jP._LeftHandedForwardReadOnly
+       }
+       static get RightHandedForwardReadOnly() {
+         return jP._RightHandedForwardReadOnly
+       }
+       static get LeftHandedBackwardReadOnly() {
+ ... (84 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L525-L529` → after: `L942-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L942-L945) · [Before (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L525-L529)

```diff
-           sx = xx.r * Fx + gx.r * fx + px.r * zx + Zx.r * kx,
-           wx = xx.g * Fx + gx.g * fx + px.g * zx + Zx.g * kx,
-           Nx = xx.b * Fx + gx.b * fx + px.b * zx + Zx.b * kx,
-           lx = xx.a * Fx + gx.a * fx + px.a * zx + Zx.a * kx;
-         return new ax(sx, wx, Nx, lx)
+           gP = PP._x * GP + RP._x * lP + JP._x * wP + AP._x * IP,
+           vP = PP._y * GP + RP._y * lP + JP._y * wP + AP._y * IP,
+           yP = PP._z * GP + RP._z * lP + JP._z * wP + AP._z * IP;
+         return new jP(gP, vP, yP)
```

#### 138. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L537` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L953) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L537)

```diff
-         Ux.r = 6 * (bx - Px) * xx.r + (3 * bx - 4 * Px + 1) * px.r + 6 * (-bx + Px) * gx.r + (3 * bx - 2 * Px) * Zx.r, Ux.g = 6 * (bx - Px) * xx.g + (3 * bx - 4 * Px + 1) * px.g + 6 * (-bx + Px) * gx.g + (3 * bx - 2 * Px) * Zx.g, Ux.b = 6 * (bx - Px) * xx.b + (3 * bx - 4 * Px + 1 … [truncated]
+         return sP._x = 6 * (SP - fP) * PP._x + (3 * SP - 4 * fP + 1) * JP._x + 6 * (-SP + fP) * RP._x + (3 * SP - 2 * fP) * AP._x, sP._y = 6 * (SP - fP) * PP._y + (3 * SP - 4 * fP + 1) * JP._y + 6 * (-SP + fP) * RP._y + (3 * SP - 2 * fP) * AP._y, sP._z = 6 * (SP - fP) * PP._z + ( … [truncated]
```

#### 139. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L539-L541` → after: `L955-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L955-L957) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L539-L541)

```diff
-       static FromColor3(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new ax(xx.r, xx.g, xx.b, px)
+       static Lerp(PP, JP, RP) {
+         const AP = new jP(0, 0, 0);
+         return jP.LerpToRef(PP, JP, RP, AP), AP
```

#### 140. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L543-L545` → after: `L959-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L959-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L959-L2166) · [Before (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L543-L545)

```diff
-       static FromArray(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new ax(xx[px], xx[px + 1], xx[px + 2], xx[px + 3])
+       static LerpToRef(PP, JP, RP, AP) {
+         return AP._x = PP._x + (JP._x - PP._x) * RP, AP._y = PP._y + (JP._y - PP._y) * RP, AP._z = PP._z + (JP._z - PP._z) * RP, AP._isDirty = !0, AP
+       }
+       static Dot(PP, JP) {
+         return PP._x * JP._x + PP._y * JP._y + PP._z * JP._z
+       }
+       dot(PP) {
+         return this._x * PP._x + this._y * PP._y + this._z * PP._z
+       }
+       static Cross(PP, JP) {
+         const RP = new jP;
+         return jP.CrossToRef(PP, JP, RP), RP
+       }
+       static CrossToRef(PP, JP, RP) {
+         const AP = PP._y * JP._z - PP._z * JP._y,
+           fP = PP._z * JP._x - PP._x * JP._z,
+ ... (1192 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L547-L550` → after: `L2168-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2168-L2169) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L547-L550)

```diff
-       static FromArrayToRef(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           gx = arguments.length > 2 ? arguments[2] : void 0;
-         gx.r = xx[px], gx.g = xx[px + 1], gx.b = xx[px + 2], gx.a = xx[px + 3]
+       By() {
+         return this.negateToRef(new zP)
```

#### 142. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L552-L553` → after: `L2171-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2171-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2171-L2174) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L552-L553)

```diff
-       static FromInts(xx, px, gx, Zx) {
-         return new ax(xx / 255, px / 255, gx / 255, Zx / 255)
+       negateInPlace() {
+         const PP = this._m;
+         for (let JP = 0; JP < 16; JP++) PP[JP] = -PP[JP];
+         return this.markAsUpdated(), this
```

#### 143. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L555-L562` → after: `L2176-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2176-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2176-L2264) · [Before (L555-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L555-L562)

```diff
-       static CheckColors4(xx, px) {
-         if (xx.length === 3 * px) {
-           const px = [];
-           for (let gx = 0; gx < xx.length; gx += 3) {
-             const Zx = gx / 3 * 4;
-             px[Zx] = xx[gx], px[Zx + 1] = xx[gx + 1], px[Zx + 2] = xx[gx + 2], px[Zx + 3] = 1
-           }
-           return px
+       negateToRef(PP) {
+         const JP = this._m,
+           RP = PP._m;
+         for (let AP = 0; AP < 16; AP++) RP[AP] = -JP[AP];
+         return PP.markAsUpdated(), PP
+       }
+       equals(PP) {
+         const JP = PP;
+         if (!JP) return !1;
+         if ((this._isIdentity || JP._isIdentity) && !this._isIdentityDirty && !JP._isIdentityDirty) return this._isIdentity && JP._isIdentity;
+         const RP = this.m,
+           AP = JP.m;
+         return RP[0] === AP[0] && RP[1] === AP[1] && RP[2] === AP[2] && RP[3] === AP[3] && RP[4] === AP[4] && RP[5] === AP[5] && RP[6] === AP[6] && RP[7] === AP[7] && RP[8] === AP[8] && RP[9] === AP[9] && RP[10] === AP[10] && RP[11] === AP[11] && RP[12] === AP[12] && RP[13] === A … [truncated]
+       }
+       equalsWithEpsilon(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+ ... (73 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L567` → after: `L2736-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2736-L2738) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L567)

```diff
-     ax._V8PerformanceHack = new ax(.5, .5, .5, .5);
+     zP._IdentityReadOnly = zP.Identity();
+     class pP {}
+     pP.Cy = (0, fP.e)(11, jP.Zero), pP.Matrix = (0, fP.e)(2, zP.Identity), pP.Quaternion = (0, fP.e)(3, yP.Zero);
```

#### 145. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L569` → after: `L2740-L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2740-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2740-L2741) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L569)

```diff
-     wx.Color3 = (0, Zx.d)(3, sx.Black), wx.Color4 = (0, Zx.d)(3, (() => new ax(0, 0, 0, 0)));
+     xP.Vector2 = (0, fP.e)(3, gP.Zero), xP.Cy = (0, fP.e)(13, jP.Zero), xP.Vector4 = (0, fP.e)(3, vP.Zero), xP.Quaternion = (0, fP.e)(3, yP.Zero), xP.Matrix = (0, fP.e)(8, zP.Identity);
+     const LP = zP.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
```

#### 146. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L587` → after: `L2766-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2766-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2766-L2780) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L587)

```diff
-       }), (0, bx.f)("BABYLON.Color3", sx), (0, bx.f)("BABYLON.Color4", ax))
+       }), Object.defineProperties(yP.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(zP.prototype, {
+         dimension: {
+           value: [4, 4]
+         },
+         rank: {
+           value: 2
+         }
+       }), (0, wP.f)("BABYLON.Vector2", gP), (0, wP.f)("BABYLON.Vector3", jP), (0, wP.f)("BABYLON.Vector4", vP), (0, wP.f)("BABYLON.Matrix", zP))
```

#### 147. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L590` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2783) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L590)

```diff
-   40670: (xx, px, gx) => {
+   40997: (PP, JP, RP) => {
```

#### 148. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L592-L594` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2785) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L592-L594)

```diff
-       e: () => Ux,
-       f: () => Zx,
-       i: () => Px
+       b: () => SP
```

#### 149. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L596-L754` → after: `L2787-L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2787-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2787-L2800) · [Before (L596-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L596-L754)

```diff
-     const Zx = 1 / 2.2,
-       Px = 2.2;
-     Math.sqrt(5);
-     let Ux = .001
-   },
-   40700: (xx, px, gx) => {
-     function Zx(xx) {
-       return parseInt(xx.toString().replace(/\W/g, ""))
-     }
- 
-     function Px(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(xx - px) <= gx
-     }
- 
-     function Ux(xx, px, gx) {
- ... (143 more removed lines; see GitHub link above)
+     const AP = "undefined" !== typeof WeakRef;
+     class fP {
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0,
+           AP = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(PP, JP, RP, AP)
+       }
+       initialize(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0,
+           AP = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = PP, this.skipNextObservers = JP, this.target = RP, this.currentTarget = AP, this
+       }
```

#### 150. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L756-L758` → after: `L2802-L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2802-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2802-L2810) · [Before (L756-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L756-L758)

```diff
- 
-     function Px(xx, px) {
-       return Zx(xx, px)
+     class sP {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = PP, this.mask = JP, this.scope = RP, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+       }
+       remove() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._remove && this._remove(PP)
+       }
```

#### 151. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L760-L774` → after: `L2812-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2812-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2812-L2836) · [Before (L760-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L760-L774)

```diff
-     gx.d(px, {
-       d: () => Zx,
-       f: () => Px,
-       g: () => bx
-     });
-     const Ux = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function bx(xx, px) {
-       const gx = Ux.map((gx => function(xx, px, gx) {
-         const Zx = xx[px];
-         if ("function" !== typeof Zx) return null;
-         const Px = function() {
-           const Zx = xx.length,
-             Ux = Px.previous.apply(xx, arguments);
-           return gx(px, Zx), Ux
+     class SP {
+       static FromPromise(PP, JP) {
+         const RP = new SP;
+         return PP.then((PP => {
+           RP.notifyObservers(PP)
+         })).catch((PP => {
+           if (!JP) throw PP;
+           JP.notifyObservers(PP)
+         })), RP
+       }
+       get observers() {
+         return this._observers
+       }
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = JP, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new fP(0), PP && (this._onObserverAdded = PP)
+ ... (9 more added lines; see GitHub link above)
```

#### 152. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L776-L780` → after: `L2838-L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2838-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2838-L2855) · [Before (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L776-L780)

```diff
-         return Zx.next = Px, Px.previous = Zx, xx[px] = Px, () => {
-           const gx = Px.previous;
-           if (!gx) return;
-           const Zx = Px.next;
-           Zx ? (gx.next = Zx, Zx.previous = gx) : (gx.next = void 0, xx[px] = gx), Px.next = void 0, Px.previous = void 0
+         return fP._remove = function() {
+           let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const JP = SP.deref();
+           JP && (PP ? JP.remove(fP) : JP._remove(fP))
+         }, fP
+       }
+       addOnce(PP) {
+         return this.add(PP, void 0, void 0, void 0, !0)
+       }
+       remove(PP) {
+         if (!PP) return !1;
+         PP._remove = null;
+         return -1 !== this._observers.indexOf(PP) && (this._deferUnregister(PP), !0)
+       }
+       removeCallback(PP, JP) {
+         for (let RP = 0; RP < this._observers.length; RP++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L782-L784` → after: `L2857-L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2857-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/298.js#L2857-L2915) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/298.js#L782-L784)

```diff
-       }(xx, gx, px)));
-       return () => {
-         for (const xx of gx) xx?.()
+         return !1
+       }
+       _deferUnregister(PP) {
+         PP._willBeUnregistered || (this._numObserversMarkedAsDeleted++, PP.unregisterOnNextCall = !1, PP._willBeUnregistered = !0, setTimeout((() => {
+           this._remove(PP)
+         }), 0))
+       }
+       _remove(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!PP) return !1;
+         const RP = this._observers.indexOf(PP);
+         return -1 !== RP && (JP && this._numObserversMarkedAsDeleted--, this._observers.splice(RP, 1), !0)
+       }
+       makeObserverTopPriority(PP) {
+         this._remove(PP, !1), this._observers.unshift(PP)
+       }
+ ... (43 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   40687: (xx, px, gx) => {
+   41088: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L6)

```diff
-       b: () => Px
+       c: () => gP,
+       g: () => jP,
+       h: () => zP,
+       i: () => vP
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L11-L30) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L8)

```diff
-     var Zx = gx(40693);
+     var AP = RP(40981),
+       fP = RP(40976),
+       sP = RP(41003),
+       SP = RP(41014);
+ 
+     function GP(PP) {
+       return Math.pow(PP, fP.j)
+     }
+ 
+     function lP(PP) {
+       return PP <= .04045 ? .0773993808 * PP : Math.pow(.947867299 * (PP + .055), 2.4)
+     }
+ 
+     function wP(PP) {
+       return Math.pow(PP, fP.h)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10-L17` → after: `L32-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L32-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L32-L588) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L10-L17)

```diff
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     Px.Instances = [], Px.OnEnginesDisposedObservable = new Zx.d, Px._LastCreatedScene = null, Px.UseFallbackTexture = !0, Px.FallbackTexture = ""
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = PP, this.g = JP, this.b = RP
+       }
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+       }
+       getClassName() {
+         return "Color3"
+       }
+       getHashCode() {
+         let PP = 255 * this.r | 0;
+         return PP = 397 * PP ^ 255 * this.g, PP = 397 * PP ^ 255 * this.b, PP
+       }
+ ... (541 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L590) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L19)

```diff
-   42396: (xx, px, gx) => {
+   40976: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L592-L594) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L21)

```diff
-       d: () => Ux
+       e: () => sP,
+       h: () => AP,
+       j: () => fP
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L23-L60` → after: `L596-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L596-L599) · [Before (L23-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L23-L60)

```diff
-     var Zx = gx(42401);
-     const Px = (xx, px, gx) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : gx && "object" === typeof xx ? {
-       ...xx
-     } : null : xx.clone(px) : null;
-     class Ux {
-       static DeepCopy(xx, px, gx, Ux) {
-         let bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Fx = function(xx) {
-           const px = [];
-           do {
-             const gx = Object.getOwnPropertyNames(xx);
-             for (const xx of gx) - 1 === px.indexOf(xx) && px.push(xx)
-           } while (xx = Object.getPrototypeOf(xx));
-           return px
-         }(xx);
-         for (const zx of Fx) {
- ... (22 more removed lines; see GitHub link above)
+     const AP = 1 / 2.2,
+       fP = 2.2;
+     Math.sqrt(5);
+     let sP = .001
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L62-L70` → after: `L601-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L601-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L601-L747) · [Before (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L62-L70)

```diff
-   41539: (xx, px, gx) => {
-     function Zx() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
-         const px = 16 * Math.random() | 0;
-         return ("x" === xx ? px : 3 & px | 8).toString(16)
-       }))
-     }
-     gx.d(px, {
-       d: () => Zx
+   41003: (PP, JP, RP) => {
+     function AP(PP) {
+       return parseInt(PP.toString().replace(/\W/g, ""))
+     }
+ 
+     function fP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(PP - JP) <= RP
+     }
+ 
+     function sP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return PP < JP - AP || PP > RP + AP
+     }
+ 
+     function SP(PP, JP) {
+ ... (131 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L73` → after: `L750-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L750-L759) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L73)

```diff
-   42401: (xx, px, gx) => {
+   40981: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       const RP = [];
+       for (let AP = 0; AP < PP; ++AP) RP.push(JP());
+       return RP
+     }
+ 
+     function fP(PP, JP) {
+       return AP(PP, JP)
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L75` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L761-L763) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L75)

```diff
-       c: () => Zx
+       b: () => AP,
+       e: () => fP,
+       g: () => SP
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L77-L142` → after: `L765-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L765-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L765-L786) · [Before (L77-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L77-L142)

```diff
-     class Zx {
-       static _CheckLimit(xx, px) {
-         let gx = Zx._LogLimitOutputs[xx];
-         return gx ? gx.current++ : (gx = {
-           limit: px,
-           current: 1
-         }, Zx._LogLimitOutputs[xx] = gx), gx.current <= gx.limit
-       }
-       static _GenerateLimitMessage(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const gx = Zx._LogLimitOutputs[xx];
-         if (!gx || !Zx.MessageLimitReached) return;
-         const Px = this._Levels[px];
-         gx.current === gx.limit && Zx[Px.name](Zx.MessageLimitReached.replace(/%LIMIT%/g, "" + gx.limit).replace(/%TYPE%/g, Px.name ?? ""))
-       }
-       static _AddLogEntry(xx) {
- ... (50 more removed lines; see GitHub link above)
+     const sP = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function SP(PP, JP) {
+       const RP = sP.map((RP => function(PP, JP, RP) {
+         const AP = PP[JP];
+         if ("function" !== typeof AP) return null;
+         const fP = function() {
+           const AP = PP.length,
+             sP = fP.previous.apply(PP, arguments);
+           return RP(JP, AP), sP
+         };
+         return AP.next = fP, fP.previous = AP, PP[JP] = fP, () => {
+           const RP = fP.previous;
+           if (!RP) return;
+           const AP = fP.next;
+           AP ? (RP.next = AP, AP.previous = RP) : (RP.next = void 0, PP[JP] = RP), fP.next = void 0, fP.previous = void 0
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L144` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L788) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L144)

```diff
-   40693: (xx, px, gx) => {
+   41014: (PP, JP, RP) => {
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L146-L292` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/299.js#L790) · [Before (L146-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/299.js#L146-L292)

```diff
-       d: () => bx
-     });
-     const Zx = "undefined" !== typeof WeakRef;
-     class Px {
-       constructor(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           gx = arguments.length > 2 ? arguments[2] : void 0,
-           Zx = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(xx, px, gx, Zx)
-       }
-       initialize(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           gx = arguments.length > 2 ? arguments[2] : void 0,
-           Zx = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = xx, this.skipNextObservers = px, this.target = gx, this.currentTarget = Zx, this
-       }
- ... (131 more removed lines; see GitHub link above)
+       c: () => sP,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L12` → after: `L4-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/300.js#L4-L148) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/300.js#L4-L12)

```diff
-   40742: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Fx,
-       g: () => bx,
-       h: () => Px
-     });
-     const Zx = 1024,
-       Px = 16,
-       Ux = 36e4;
+   40988: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => fP
+     });
+     var AP = RP(40997);
+     class fP {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     fP.Instances = [], fP.OnEnginesDisposedObservable = new AP.b, fP._LastCreatedScene = null, fP.UseFallbackTexture = !0, fP.FallbackTexture = ""
+   },
+   42694: (PP, JP, RP) => {
+ ... (129 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L15-L35` → after: `L151-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L151-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/300.js#L151-L185) · [Before (L15-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/300.js#L15-L35)

```diff
-         this.boneCount = xx, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scale = new Float64Array(3 * xx).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let xx = 0; xx < this.boneCount; xx++)
-           if (0 !== this.touched[xx])
-             for (let px = 3 * xx; px < 3 * xx + 3; px++) {
-               const xx = this.rotation[px],
-                 gx = this.position[px],
-                 bx = this.scale[px];
-               xx >= -36e4 && xx <= Ux || (this.rotation[px] = fx(xx, Ux)), gx >= -1024 && gx <= Zx || (this.position[px] = fx(gx, Zx)), bx >= -Px && bx <= Px || (this.scale[px] = fx(bx, Px, 1))
-             }
-       }
-       reset() {
-         for (let xx = 0; xx < this.boneCount; xx++)
-           if (0 !== this.touched[xx]) {
-             this.touched[xx] = 0;
- ... (5 more removed lines; see GitHub link above)
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0,
+           AP = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(PP, JP, RP, AP)
+       }
+       initialize(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0,
+           AP = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = PP, this.skipNextObservers = JP, this.target = RP, this.currentTarget = AP, this
+       }
+     }
+     class sP {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = PP, this.mask = JP, this.scope = RP, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L37-L54` → after: `L187-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L187-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/300.js#L187-L216) · [Before (L37-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/300.js#L37-L54)

```diff
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Arra … [truncated]
-       }
-       touch(xx, px, gx) {
-         0 === this.touched[xx] && (this.touched[xx] = 1, this.touchedBones[this.touchedCount++] = xx), this.boneWeight[xx] += px, gx && (this.overrides[xx] = 1)
-       }
-       applyTo(xx, px, gx) {
-         let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let Px = 0; Px < this.touchedCount; Px++) {
-           const Ux = this.touchedBones[Px],
-             bx = this.boneWeight[Ux];
-           if (gx || 1 === this.overrides[Ux]) {
-             const gx = px * Math.min(1, bx);
-             for (let px = 3 * Ux; px < 3 * Ux + 3; px++) xx.rotation[px] += (this.rotation[px] / bx - xx.rotation[px]) * gx, xx.position[px] += (this.position[px] / bx - xx.position[px]) * gx, xx.scale[px] += (1 + this.scaleDelta[px] / bx - xx.scale[px]) * gx
-           } else {
-             const gx = Zx && bx > 1 ? px / bx : px;
-             for (let px = 3 * Ux; px < 3 * Ux + 3; px++) xx.rotation[px] += this.rotation[px] * gx, xx.position[px] += this.position[px] * gx, xx.scale[px] *= 1 + this.scaleDelta[px] * gx
- ... (2 more removed lines; see GitHub link above)
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = JP, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new fP(0), PP && (this._onObserverAdded = PP)
+       }
+       add(PP) {
+         let JP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           RP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (!PP) return null;
+         const fP = new sP(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
+         fP.unregisterOnNextCall = RP, JP ? this._observers.unshift(fP) : this._observers.push(fP), this._onObserverAdded && this._onObserverAdded(fP), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(fP, this._lastNotifiedValue);
+         const SP = AP ? new WeakRef(this) : {
+           deref: () => this
+         };
+         return fP._remove = function() {
+           let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const JP = SP.deref();
+           JP && (PP ? JP.remove(fP) : JP._remove(fP))
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L58-L61` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/300.js#L259-L261) · [Before (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/300.js#L58-L61)

```diff
-         for (let xx = 0; xx < this.touchedCount; xx++) {
-           const px = this.touchedBones[xx];
-           this.touched[px] = 0, this.overrides[px] = 0, this.boneWeight[px] = 0;
-           for (let xx = 3 * px; xx < 3 * px + 3; xx++) this.rotation[xx] = 0, this.position[xx] = 0, this.scaleDelta[xx] = 0
+         for (; this._observers.length;) {
+           const PP = this._observers.pop();
+           PP && (PP._remove = null)
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L63-L65` → after: `L263-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L263-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/300.js#L263-L295) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/300.js#L63-L65)

```diff
-         this.touchedCount = 0
-       }
-     }
+         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
+       }
+       cleanLastNotifiedState() {
+         this._hasNotified = !1, this._lastNotifiedValue = void 0
+       }
+       clone() {
+         const PP = new SP;
+         return PP._observers = this._observers.slice(0), PP
+       }
+       hasSpecificMask() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
+         for (const JP of this._observers)
+           if (JP.mask & PP || JP.mask === PP) return !0;
+         return !1
+       }
+     }
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L68-L80` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/300.js#L298-L299) · [Before (L68-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/300.js#L68-L80)

```diff
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(xx) ? gx : Math.min(px, Math.max(-px, xx))
-     }
-   },
-   40735: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => fx,
-       g: () => Fx
-     });
-     var Zx = gx(40724),
-       Px = gx(488),
-       Ux = gx(2355),
-       bx = gx(40742);
+       AP[PP] = JP
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L83-L390` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/300.js#L302-L303) · [Before (L83-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/300.js#L83-L390)

```diff
-       if ("NP" in xx) return Lx.createAnimationScript(xx);
-       return new kx(xx).createAnimationScript()
-     }
- 
-     function fx(xx, px, gx, Px) {
-       const Ux = xx.NP <= 0 ? 1 : px + gx * Math.max(0, Px) / xx.NP;
-       return xx.lP === Zx.n.LoopOnLastFrame ? Ux % 1 : xx.lP === Zx.n.NoLoop && Ux >= 1 ? null : Math.min(1, Ux)
-     }
-     class zx {
-       createAnimationScript(xx) {
-         const {
-           NP: px,
-           loop: gx,
-           IP: Zx
-         } = xx;
-         return {
- ... (292 more removed lines; see GitHub link above)
+       return AP[PP]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   40777: (xx, px, gx) => {
+   41043: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/301.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/301.js#L6-L7)

```diff
-       Color3: () => Zx.b,
-       b: () => Zx.c
+       c: () => GP,
+       f: () => SP,
+       h: () => fP
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L10` → after: `L10-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L10-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/301.js#L10-L390) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/301.js#L9-L10)

```diff
-     var Zx = gx(40779);
-     (0, Zx.d)()
+     const AP = 1024,
+       fP = 16,
+       sP = 36e4;
+     class SP {
+       constructor(PP) {
+         this.boneCount = PP, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * PP), this.position = new Float64Array(3 * PP), this.scale = new Float64Array(3 * PP).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let PP = 0; PP < this.boneCount; PP++)
+           if (0 !== this.touched[PP])
+             for (let JP = 3 * PP; JP < 3 * PP + 3; JP++) {
+               const PP = this.rotation[JP],
+                 RP = this.position[JP],
+                 SP = this.scale[JP];
+               PP >= -36e4 && PP <= sP || (this.rotation[JP] = lP(PP, sP)), RP >= -1024 && RP <= AP || (this.position[JP] = lP(RP, AP)), SP >= -fP && SP <= fP || (this.scale[JP] = lP(SP, fP, 1))
+             }
+ ... (365 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/302.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/302.js#L4-L7)

```diff
-   67623: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       DEVTOOLS_SHADERS: () => Ux,
-       registerDevtoolsShader: () => bx
+   41084: (PP, JP, RP) => {
+     RP.d(JP, {
+       Color3: () => AP.c,
+       c: () => AP.g
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L9-L280` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/302.js#L9-L10) · [Before (L9-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/302.js#L9-L280)

```diff
-     var Zx = gx(43975),
-       Px = gx(40791);
-     const Ux = {
-       devtoolsNormal: function(xx) {
-         return {
-           vertex: `\n\t\t\t${(0,Px.i)(xx,"position","vec3")}\n\t\t\t${(0,Px.i)(xx,"normal","vec3")}\n\t\t\t${(0,Px.Ab)(xx,"worldViewProjection","mat4")}\n\t\t\t${(0,Px.Ab)(xx,"world","mat4")}\n\t\t\t${(0,Px.Gb)(xx,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Px.Hb)(xx,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,Px.Gb)(xx,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Px.V)(xx,`\n\t\t\t\t\n\t\t\t\t${(0,Px.A)(xx,"vec3","normalColor",`abs(${(0,Px.W)(xx,"vNormal")})`)}\n\t\t\t\t${(0,Px.O)(xx)} = ${(0,Px.n)(xx,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsWhite: function(xx) {
-         return {
-           vertex: `\n\t\t\t${(0,Px.i)(xx,"position","vec3")}\n\t\t\t${(0,Px.Ab)(xx,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Px.Hb)(xx,`\n\t\t\t\t${(0,Px.m)(xx)} = ${(0,Px.Cb)(xx,"worldViewProjection")} * ${(0,Px.n)(xx,"vec4",(0,Px.Kb)(xx,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,Px.V)(xx,`\n\t\t\t\t${(0,Px.O)(xx)} = ${(0,Px.n)(xx,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsDepth: function(xx) {
- ... (256 more removed lines; see GitHub link above)
+     var AP = RP(41088);
+     (0, AP.h)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/303.js#L4-L40) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   45126: (xx, px, gx) => {
+   68249: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       DEVTOOLS_SHADERS: () => sP,
+       registerDevtoolsShader: () => SP
+     });
+     var AP = RP(44399),
+       fP = RP(41104);
+     const sP = {
+       devtoolsNormal: function(PP) {
+         return {
+           vertex: `\n\t\t\t${(0,fP.g)(PP,"position","vec3")}\n\t\t\t${(0,fP.g)(PP,"normal","vec3")}\n\t\t\t${(0,fP.Mb)(PP,"worldViewProjection","mat4")}\n\t\t\t${(0,fP.Mb)(PP,"world","mat4")}\n\t\t\t${(0,fP.Qb)(PP,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fP.Ub)(PP,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,fP.Qb)(PP,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fP.T)(PP,`\n\t\t\t\t\n\t\t\t\t${(0,fP.C)(PP,"vec3","normalColor",`abs(${(0,fP.X)(PP,"vNormal")})`)}\n\t\t\t\t${(0,fP.O)(PP)} = ${(0,fP.q)(PP,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(PP) {
+         return {
+ ... (21 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L42-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/303.js#L42-L78) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/303.js#L6)

```diff
-       noaDevTools: () => sx
+       $: () => kP,
+       A: () => gP,
+       Bb: () => BP,
+       C: () => IP,
+       F: () => hP,
+       Fb: () => qP,
+       Gb: () => nP,
+       I: () => rP,
+       Ib: () => wP,
+       L: () => sP,
+       Mb: () => xP,
+       Nb: () => mP,
+       O: () => NP,
+       Qb: () => pP,
+       S: () => oP,
+       T: () => ZP,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L251` → after: `L80-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L80-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/303.js#L80-L262) · [Before (L8-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/303.js#L8-L251)

```diff
-     var Zx = gx(41069),
-       Px = gx(41047),
-       Ux = gx(3009),
-       bx = gx(2157),
-       Fx = gx(44910);
- 
-     function fx(xx) {
-       const {
-         Ts: px
-       } = xx, gx = px.engine, Zx = {
-         width: gx.getRenderWidth(),
-         height: gx.getRenderHeight()
-       };
-       return {
-         canvas: gx.getRenderingCanvas(),
-         maxTextureSize: gx.getCaps().maxTextureSize,
- ... (228 more removed lines; see GitHub link above)
+     const AP = {
+       GLSL: 0,
+       WGSL: 1
+     };
+ 
+     function fP(PP) {
+       return PP === AP.WGSL
+     }
+ 
+     function sP(PP, JP, RP) {
+       return fP(PP) ? RP : JP
+     }
+     const SP = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+ ... (167 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L254` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/303.js#L265) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/303.js#L254)

```diff
-   44910: (xx, px, gx) => {
+   44399: (PP, JP, RP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L256-L258` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/303.js#L267) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/303.js#L256-L258)

```diff
-       d: () => Fx,
-       h: () => zx,
-       l: () => fx
+       c: () => AP
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L391-L604` → after: `L270-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L270-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/303.js#L270-L280) · [Before (L391-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/303.js#L391-L604)

```diff
-       constructor(xx, px) {
-         this.Is = xx, this.engine = px, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(xx, px) {
-         if (!px) return;
-         const gx = px.getProjectionMatrix().m,
-           bx = 0 === Ux && 0 === gx[15],
-           Fx = px.globalPosition,
-           {
-             engine: zx
-           } = this,
-           kx = bx ? (0, Px.b)(gx, zx.getRenderWidth(), zx.getRenderHeight()) : 0;
-         Fx.x === this.eyeX && Fx.y === this.eyeY && Fx.z === this.eyeZ && kx === this.focalPx && bx === this.culling || (this.epoch++, this.eyeX = Fx.x, this.eyeY = Fx.y, this.eyeZ = Fx.z, this.focalPx = kx, this.culling = bx);
-         const {
-           epoch: sx,
-           range: ax
- ... (198 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersRepository : AP.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersStore : AP.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.IncludesShadersStore : AP.IncludesShadersStoreWGSL
+       }
+     }
+     AP.ShadersRepository = "src/Shaders/", AP.ShadersStore = {}, AP.IncludesShadersStore = {}, AP.ShadersRepositoryWGSL = "src/ShadersWGSL/", AP.ShadersStoreWGSL = {}, AP.IncludesShadersStoreWGSL = {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L2)

```diff
- export const ids = [304, 305];
+ export const ids = [304];
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L4)

```diff
-   44358: (xx, px, gx) => {
+   45569: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L6-L7)

```diff
-       c: () => kx,
-       d: () => ax
+       noaDevTools: () => gP
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L9-L92` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L8-L12) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L9-L92)

```diff
-     var Zx = gx(44117),
-       Px = gx(44122),
-       Ux = gx(40666),
-       bx = gx(40779),
-       Fx = gx(44362),
-       fx = gx(44328),
-       zx = gx(40711);
-     let kx = (() => {
-         var xx;
-         let px, gx, fx = Fx.c,
-           zx = [],
-           kx = [],
-           sx = [],
-           ax = [];
-         return xx = class extends fx {
-           constructor(xx, px, gx, Px) {
- ... (68 more removed lines; see GitHub link above)
+     var AP = RP(41353),
+       fP = RP(41343),
+       sP = RP(3016),
+       SP = RP(2160),
+       GP = RP(45348);
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L94-L139` → after: `L14-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L14-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L14-L38) · [Before (L94-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L94-L139)

```diff
-     function ax() {
-       sx || (sx = !0, fx.b.AddNodeConstructor("Light_Type_3", ((xx, px) => () => new kx(xx, Ux.o.Zero(), px))), (0, zx.f)("BABYLON.HemisphericLight", kx))
-     }
-   },
-   41373: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Px
-     });
-     var Zx = gx(41376);
-     class Px {
-       static GetPlanes(xx) {
-         const px = [];
-         for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
-         return Px.GetPlanesToRef(xx, px), px
-       }
-       static GetNearPlaneToRef(xx, px) {
- ... (30 more removed lines; see GitHub link above)
+     function lP(PP) {
+       const {
+         og: JP
+       } = PP, RP = JP.engine, AP = {
+         width: RP.getRenderWidth(),
+         height: RP.getRenderHeight()
+       };
+       return {
+         canvas: RP.getRenderingCanvas(),
+         maxTextureSize: RP.getCaps().maxTextureSize,
+         mg: () => !PP.Ng,
+         resize: (PP, JP) => {
+           RP.setSize(PP, JP)
+         },
+         restoreSize: () => {
+           RP.setSize(AP.width, AP.height), JP.resize()
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L142-L224` → after: `L41-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L41-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L41-L229) · [Before (L142-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L142-L224)

```diff
-   },
-   41376: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Px
-     });
-     var Zx = gx(40666);
-     class Px {
-       constructor(xx, px, gx, Px) {
-         this.normal = new Zx.o(xx, px, gx), this.d = Px
-       }
-       dbx() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Px(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+     var wP = RP(36940);
+ 
+     function IP(PP, JP) {
+       let {
+         width: wP,
+         height: IP,
+         colouring: gP
+       } = JP;
+       const jP = "normals" === gP,
+         vP = "depth" === gP;
+       return new Promise((JP => {
+         try {
+           const yP = (0, sP.h)();
+           if (yP.og.jz) return "screenshot" !== PP || null !== gP ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void JP()) : void(0, GP.g)(lP(yP), wP, IP).finally(JP);
+           const zP = yP.og.engine,
+             pP = yP.og.YM(),
+ ... (173 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L226-L234` → after: `L231-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L231-L236) · [Before (L226-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L226-L234)

```diff
-     Px._TmpMatrix = Zx.b.Identity()
-   },
-   41721: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Zx
-     });
-     class Zx {
-       constructor(xx, px, gx, Zx) {
-         this.x = xx, this.y = px, this.width = gx, this.height = Zx
+     const gP = new class {
+       constructor() {
+         this.tools = wP.ALL_DEV_TOOLS
+       }
+       downloadScene(PP, JP) {
+         return IP(PP, JP)
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L236-L237` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L238-L242) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L236-L237)

```diff
-       toGlobal(xx, px) {
-         return new Zx(this.x * xx, this.y * px, this.width * xx, this.height * px)
+       async setAmbientLightIntensity(PP) {
+         const {
+           Color3: JP
+         } = await Promise.all([RP.e(299), RP.e(302)]).then((() => RP(41084)));
+         (0, sP.h)().og.YM().ambientColor = JP.FromArray([PP, PP, PP])
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L239-L240` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L244-L247) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L239-L240)

```diff
-       toGlobalToRef(xx, px, gx) {
-         return gx.x = this.x * xx, gx.y = this.y * px, gx.width = this.width * xx, gx.height = this.height * px, this
+       capturePhoto(PP, JP, RP) {
+         return function(PP, JP, RP, AP) {
+           return (0, GP.e)(lP(PP), JP, RP, AP)
+         }((0, sP.h)(), PP, JP, RP)
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L242-L243` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L249-L250) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L242-L243)

```diff
-       clone() {
-         return new Zx(this.x, this.y, this.width, this.height)
+       snapshotNextFrame() {
+         return (0, GP.k)(lP((0, sP.h)()))
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L247` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L254) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L247)

```diff
-   42396: (xx, px, gx) => {
+   45348: (PP, JP, RP) => {
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L249` → after: `L256-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L256-L258) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L249)

```diff
-       d: () => Ux
+       e: () => GP,
+       g: () => wP,
+       k: () => lP
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L251-L282` → after: `L260-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L260-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L260-L279) · [Before (L251-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L251-L282)

```diff
-     var Zx = gx(42401);
-     const Px = (xx, px, gx) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : gx && "object" === typeof xx ? {
-       ...xx
-     } : null : xx.clone(px) : null;
-     class Ux {
-       static DeepCopy(xx, px, gx, Ux) {
-         let bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Fx = function(xx) {
-           const px = [];
-           do {
-             const gx = Object.getOwnPropertyNames(xx);
-             for (const xx of gx) - 1 === px.indexOf(xx) && px.push(xx)
-           } while (xx = Object.getPrototypeOf(xx));
-           return px
-         }(xx);
-         for (const zx of Fx) {
- ... (16 more removed lines; see GitHub link above)
+     var AP = RP(2179);
+     const fP = 33177600,
+       sP = 3e4;
+     let SP = !1;
+ 
+     function GP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: GP = 1,
+         type: lP = "image/png",
+         quality: wP
+       } = AP;
+       return PP.mg() ? SP ? Promise.reject(new Error("A screenshot is already being taken")) : (SP = !0, new Promise(((AP, IP) => {
+         let gP, jP = 2,
+           vP = null;
+         const yP = () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L284` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L281) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L284)

```diff
-             Zx.c.Warn(fx.message)
+             console.error("A screenshot couldn't size the canvas back", RP)
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L287` → after: `L301-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L301-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L301-L330) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L287)

```diff
-       }
+         vP = PP.onFrameDrawn((() => {
+           if (jP--, jP > 0) return;
+           const {
+             canvas: JP
+           } = PP, RP = {
+             width: JP.width,
+             height: JP.height
+           };
+           try {
+             "toBlob" in JP ? JP.toBlob((PP => {
+               PP ? AP({
+                 blob: PP,
+                 ...RP
+               }) : IP(new Error("The canvas gave no image"))
+             }), lP, wP) : JP.convertToBlob({
+               type: lP,
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L289-L295` → after: `L332-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L332-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L332-L342) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L289-L295)

```diff
-   },
-   41539: (xx, px, gx) => {
-     function Zx() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
-         const px = 16 * Math.random() | 0;
-         return ("x" === xx ? px : 3 & px | 8).toString(16)
-       }))
+ 
+     function lP(PP) {
+       return PP.mg() ? new Promise(((JP, RP) => {
+         let AP;
+         const fP = PP.onFrameDrawn((() => {
+           fP(), clearTimeout(AP), createImageBitmap(PP.canvas).then(JP, RP)
+         }));
+         AP = setTimeout((() => {
+           fP(), RP(new Error("No frame was drawn to take"))
+         }), sP)
+       })) : Promise.reject(new Error("No game is drawing"))
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L297-L355` → after: `L344-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L344-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L344-L349) · [Before (L297-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L297-L355)

```diff
-     gx.d(px, {
-       d: () => Zx
-     })
-   },
-   42401: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Zx
-     });
-     class Zx {
-       static _CheckLimit(xx, px) {
-         let gx = Zx._LogLimitOutputs[xx];
-         return gx ? gx.current++ : (gx = {
-           limit: px,
-           current: 1
-         }, Zx._LogLimitOutputs[xx] = gx), gx.current <= gx.limit
-       }
- ... (43 more removed lines; see GitHub link above)
+     async function wP(PP, JP, RP) {
+       try {
+         const fP = await GP(PP, JP, RP);
+         (0, AP.e)(fP.blob, `bloxd-screenshot-${fP.width}x${fP.height}-${Date.now()}.png`)
+       } catch (fP) {
+         console.error("Error taking screenshot:", fP)
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L372-L381` → after: `L353-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L353-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L353-L357) · [Before (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L372-L381)

```diff
-   67610: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       CreateScreenshot: () => Qx,
-       CreateScreenshotAsync: () => Kx,
-       CreateScreenshotForFrameGraphAsync: () => Vx,
-       CreateScreenshotUsingRenderTarget: () => tx,
-       CreateScreenshotUsingRenderTargetAsync: () => Ox,
-       CreateScreenshotWithResizeAsync: () => Wx,
-       RegisterScreenshotTools: () => ux,
-       ScreenshotTools: () => Gx
+   41353: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => wP,
+       d: () => GP,
+       g: () => SP
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L383-L476` → after: `L359-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L359-L367) · [Before (L383-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L383-L476)

```diff
-     var Zx = gx(44572),
-       Px = gx(57253),
-       Ux = gx(57221),
-       bx = gx(44143),
-       Fx = gx(57230),
-       fx = gx(40687),
-       zx = gx(40666);
-     class kx extends Fx.g {
-       static _GetDefines(xx) {
-         if (!xx) return null;
-         return xx.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
-       }
-       _gatherImports(xx, px) {
-         xx ? (this._webGPUReady = !0, px.push(Promise.all([gx.e(735).then((() => gx(67847))), gx.e(736).then((() => gx(67849)))]))) : px.push(Promise.all([gx.e(737).then((() => gx(67858))), gx.e(738).then((() => gx(67860)))]))
-       }
-       constructor(xx) {
- ... (78 more removed lines; see GitHub link above)
+     var AP = RP(41350),
+       fP = RP(41361);
+     let sP = 0;
+ 
+     function SP(PP, JP) {
+       const RP = PP;
+       RP._noaFaceGroups = null !== JP && void 0 !== JP ? JP : null, RP._noaFaceEpoch = -1, RP._noaFaceMask = -1, RP._noaFaceCount = -1, RP._noaFaceMaterial = null;
+       const AP = PP.wW;
+       AP && 1 === AP.length && (AP[0].indexStart = 0, AP[0].indexCount = PP.getTotalIndices())
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L478-L494` → after: `L369-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L369-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L369-L377) · [Before (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L478-L494)

```diff
-     class dx extends vx {
-       static IsObjectListPass(xx) {
-         return void 0 !== xx.setObjectList
-       }
-       get objectList() {
-         return this._objectList
-       }
-       setObjectList(xx) {
-         this._objectList = xx
-       }
-       constructor(xx, px, gx, Zx) {
-         super(xx, px, gx), this._engine = Zx
-       }
-       _isValid() {
-         const xx = super._isValid();
-         return xx || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
- ... (1 more removed lines; see GitHub link above)
+ 
+     function GP(PP, JP) {
+       if (JP) {
+         sP++;
+         for (const JP of PP) {
+           const PP = JP._noaFaceGroups;
+           PP && SP(JP, PP)
+         }
+       } else sP = Math.max(0, sP - 1)
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L496-L549` → after: `L379-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L379-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L379-L386) · [Before (L496-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L496-L549)

```diff
-     class Yx extends vx {
-       static IsRenderPass(xx) {
-         return void 0 !== xx.setRenderTarget
-       }
-       get renderTarget() {
-         return this._renderTarget
-       }
-       get renderTargetDepth() {
-         return this._renderTargetDepth
-       }
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
-       }
-       constructor(xx, px, gx, Zx) {
-         super(xx, px, gx), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Zx
-       }
- ... (38 more removed lines; see GitHub link above)
+ 
+     function lP(PP, JP, RP) {
+       let fP = -1,
+         sP = 0;
+       for (let SP = 0; SP < AP.f; SP++) {
+         const RP = PP[SP],
+           GP = PP[SP + 1];
+         GP > RP && JP & 1 << AP.c[SP] && (fP < 0 && (fP = RP), sP = GP)
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L585-L628` → after: `L392-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L392-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L392-L432) · [Before (L585-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L585-L628)

```diff
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new qx.d, this.onBeforeTaskExecute = new qx.d, this.onAfterTaskExecute = new qx.d, this.name = xx, this._frameGraph = px, this._reset()
-       }
-       _reset() {
-         for (const xx of this._passes) xx._dispose();
-         for (const xx of this._passesDisabled) xx._dispose();
-         this._passes.length = 0, this._passesDisabled.length = 0
-       }
-       _addPass(xx, px) {
-         px ? this._passesDisabled.push(xx) : this._passes.push(xx)
-       }
-       _checkTask() {
-         let xx, px = null,
-           gx = null;
-         for (const Fx of this._passes) {
-           const Zx = Fx._isValid();
-           if (Zx) throw new Error(`Pass "${Fx.name}" is not valid. ${Zx}`);
- ... (28 more removed lines; see GitHub link above)
+         this.hg = PP, this.engine = JP, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       }
+       apply(PP, JP) {
+         if (!JP) return;
+         const RP = JP.getProjectionMatrix().m,
+           SP = 0 === sP && 0 === RP[15],
+           GP = JP.globalPosition,
+           {
+             engine: wP
+           } = this,
+           IP = SP ? (0, fP.e)(RP, wP.getRenderWidth(), wP.getRenderHeight()) : 0;
+         GP.x === this.eyeX && GP.y === this.eyeY && GP.z === this.eyeZ && IP === this.focalPx && SP === this.culling || (this.epoch++, this.eyeX = GP.x, this.eyeY = GP.y, this.eyeZ = GP.z, this.focalPx = IP, this.culling = SP);
+         const {
+           epoch: gP,
+           range: jP
+         } = this, vP = this.hg / 2, yP = vP * Math.sqrt(3), zP = PP.data, pP = PP.length;
+ ... (25 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L630-L688` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L434) · [Before (L630-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L630-L688)

```diff
-           if (gx !== bx && null !== bx) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
-           if (xx !== Zx && null !== Zx) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
-         }
-       }
-       _execute() {
-         const xx = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const px of xx) px._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
-         }
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
- ... (43 more removed lines; see GitHub link above)
+           JP && 0 === PP._noaFaceCount || (zP[xP++] = PP)
```

#### 24. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L690-L706` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L436) · [Before (L690-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L690-L706)

```diff
-         const Px = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
-         this._outputWidth = Px.size.width, this._outputHeight = Px.size.height;
-         const Ux = this._frameGraph.addRenderPass(this.name);
-         if (Ux.depthReadOnly = this.depthReadOnly, Ux.stencilReadOnly = this.stencilReadOnly, Ux.addDependencies(this.sourceTexture), Ux.setRenderTarget(this.outputTexture), Ux.setRenderTargetDepth(this.depthAttachmentTexture), Ux.setExecuteFunc((xx => {
-             xx.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && xx.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), px?.(xx), this.viewport && xx.setViewport(this.viewport), xx.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
-               void 0 !== this.sourceTexture && xx.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), gx?.(xx), this.postProcess.bind()
-             }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), xx.restoreDefaultFramebuffer(), xx.popDebugGroup()
-           })), !xx) {
-           const xx = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
-           xx.depthReadOnly = this.depthReadOnly, xx.stencilReadOnly = this.stencilReadOnly, xx.addDependencies(this.sourceTexture), xx.setRenderTarget(this.outputTexture), xx.setRenderTargetDepth(this.depthAttachmentTexture), xx.setExecuteFunc((xx => {
-             void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && xx.setViewport(this.viewport), xx.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
-           }))
-         }
-         return Ux
-       }
-       dispose() {
- ... (1 more removed lines; see GitHub link above)
+         PP.length = xP
```

#### 25. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L709-L722` → after: `L439-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L439-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L439-L450) · [Before (L709-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L709-L722)

```diff
-     class ox extends nx {
-       constructor(xx, px, gx) {
-         super(xx, px, gx || new kx(xx, px.engine))
-       }
-       getClassName() {
-         return "FrameGraphFXAATask"
-       }
-       record() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           px = arguments.length > 1 ? arguments[1] : void 0,
-           gx = arguments.length > 2 ? arguments[2] : void 0;
-         const Zx = super.record(xx, px, gx);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Zx
-       }
+   },
+   41343: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => lP,
+       d: () => GP
+     });
+     const AP = new WeakSet;
+     let fP = 0;
+     const sP = new Set;
+ 
+     function SP(PP, JP) {
+       PP._data = JP
```

#### 26. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L724-L731` → after: `L452-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L452-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L452-L455) · [Before (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L724-L731)

```diff
-     var Lx = gx(57256);
-     class Tx extends nx {
-       constructor(xx, px, gx) {
-         super(xx, px, gx || new Lx.f(xx, px.engine))
-       }
-       getClassName() {
-         return "FrameGraphPassTask"
-       }
+ 
+     function GP(PP) {
+       var JP, RP;
+       (null !== (JP = null === (RP = PP.getBuffer()) || void 0 === RP ? void 0 : RP.capacity) && void 0 !== JP ? JP : 0) > 0 && (AP.add(PP), 0 === fP ? SP(PP, null) : sP.add(PP))
```

#### 27. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L733-L797` → after: `L457-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L457-L468) · [Before (L733-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L733-L797)

```diff
-     var Cx = gx(44208),
-       Hx = gx(44288),
-       Bx = gx(44254),
-       ex = gx(44358),
-       Xx = gx(40779);
-     class yx {
-       getRenderCamera(xx) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let px;
-           return px = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, xx && px && px.isRigCamera ? px.rigParent : px
-         }
-       }
-       setRenderCamera(xx) {
-         this._renderCamera = xx
-       }
- ... (49 more removed lines; see GitHub link above)
+ 
+     function lP(PP) {
+       fP++;
+       for (const RP of function(PP) {
+           const JP = new Set;
+           for (const fP of PP) {
+             const PP = fP.geometry;
+             for (const fP of Object.values(null !== (RP = null === PP || void 0 === PP ? void 0 : PP.getVertexBuffers()) && void 0 !== RP ? RP : {})) {
+               var RP;
+               const PP = fP.getWrapperBuffer();
+               AP.has(PP) && JP.add(PP)
+             }
```

#### 28. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L799-L812` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L470-L476) · [Before (L799-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L799-L812)

```diff
-         })), this._originalPointerObserver && xx.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, gx || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((xx => {
-           this.shouldRender && xx == this.getRenderCamera() && this.render()
-         }))), this._sceneDisposeObserver = this.originalScene.sG.add((() => {
-           this.dispose()
-         })), this._updateCamera()
-       }
-       _notifyObservers(xx, px, gx) {
-         xx.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Hx.h(xx.type, xx.event, px), xx.type), this._lastPointerEvents[gx.pointerId] = !0)
-       }
-       render() {
-         if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
-           const xx = this.utilityLayerScene.activeCamera.pG(),
-             px = this.utilityLayerScene.activeCamera;
-           px._scene = this.utilityLayerScene, px.leftCamera && (px.leftCamera._scene = this.utilityLayerScene), px.rightCamera && (px.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), px._scene = xx, px.leftCamera && (px.leftCamera._scene = xx), px. … [truncated]
+           return JP
+         }(PP)) RP.getData() || wP(RP), sP.add(RP);
+       let JP = !0;
+       return () => {
+         if (JP && (JP = !1, fP--, 0 === fP)) {
+           for (const PP of sP) SP(PP, null);
+           sP.clear()
```

#### 29. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L847-L886` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L481-L486) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L847-L886)

```diff
-     function Qx(xx, px, gx, Zx) {
-       let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         bx = arguments.length > 6 ? arguments[6] : void 0,
-         Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: zx,
-         width: kx
-       } = Mx(xx, px, gx);
-       if (!zx || !kx) return void ax.c.Error("Invalid 'size' parameter !");
-       const sx = px.pG();
-       let Nx = sx.activeCamera !== px;
-       if (sx.frameGraph) {
-         const xx = Dx.FindMainObjectRenderer(sx.frameGraph);
-         xx && (Nx = xx.camera !== px)
- ... (24 more removed lines; see GitHub link above)
+     function wP(PP) {
+       const JP = PP.getBuffer();
+       if (!JP || !(JP.capacity > 0)) return;
+       const RP = PP._engine,
+         AP = new Uint8Array(JP.capacity);
+       RP.bindArrayBuffer(JP), RP._gl.getBufferSubData(RP._gl.ARRAY_BUFFER, 0, AP), RP._resetVertexBufferBinding(), SP(PP, AP)
```

#### 30. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L888-L898` → after: `L488-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L488-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L488-L513) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L888-L898)

```diff
-     async function Kx(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Px = arguments.length > 4 ? arguments[4] : void 0,
-         Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((fx, zx) => {
-         Qx(xx, px, gx, (xx => {
-           "undefined" !== typeof xx ? fx(xx) : zx(new Error("Data is undefined"))
-         }), Zx, Fx, Px, Ux, bx)
-       }))
+   },
+   41350: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP,
+       f: () => sP,
+       g: () => lP,
+       i: () => AP,
+       k: () => GP,
+       l: () => fP,
+       n: () => wP
+     });
+     const AP = 6,
+       fP = [0, 2, 4, 1, 3, 5, 0, 2],
+       sP = 6,
+       SP = [1, 0, 3, 2, 5, 4];
+     for (let IP = sP; IP < fP.length; IP++)
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L900-L911` → after: `L515-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L515-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L515-L531) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L900-L911)

```diff
-     async function Wx(xx, px, gx, Zx) {
-       let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Ux = arguments.length > 5 ? arguments[5] : void 0,
-         bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((Fx => {
-         Qx(xx, px, {
-           width: gx,
-           height: Zx
-         }, (() => {
-           Fx()
-         }), Px, !0, Ux, bx)
-       }))
+   },
+   41361: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP,
+       f: () => lP,
+       i: () => IP,
+       j: () => wP,
+       m: () => yP
+     });
+     var AP = RP(41350);
+     const fP = 1 / 16,
+       sP = 1 / 64,
+       SP = 2048;
+     AP.i;
+ 
+     function GP(PP, JP, RP) {
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L914-L986` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L534-L535) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L914-L986)

```diff
-     function tx(xx, px, Ux, bx) {
-       let Fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         zx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         kx = arguments.length > 7 ? arguments[7] : void 0,
-         wx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         cx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         vx = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         dx = arguments.length > 11 ? arguments[11] : void 0,
-         Yx = arguments.length > 12 ? arguments[12] : void 0,
-         qx = arguments.length > 13 ? arguments[13] : void 0,
-         hx = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         nx = arguments.length > 15 ? arguments[15] : void 0;
-       const ox = px.pG();
-       if (ox.frameGraph) return void Vx(ox.frameGraph, px, Ux, Fx, fx, zx, kx, dx, qx, !bx).then((xx => {
-         bx && bx(xx)
- ... (57 more removed lines; see GitHub link above)
+     function lP(PP, JP) {
+       return fP + sP * PP * PP / JP
```

#### 33. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L988-L1003` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L537-L540) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L988-L1003)

```diff
-     async function Ox(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         bx = arguments.length > 6 ? arguments[6] : void 0,
-         Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         zx = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         kx = arguments.length > 10 ? arguments[10] : void 0,
-         sx = arguments.length > 11 ? arguments[11] : void 0,
-         ax = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((wx, Nx) => {
-         tx(xx, px, gx, (xx => {
-           "undefined" !== typeof xx ? wx(xx) : Nx(new Error("Data is undefined"))
-         }), Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax)
-       }))
+ 
+     function wP(PP, JP, RP, fP, sP) {
+       const SP = AP.k;
+       return IP(PP[SP], PP[SP + 1], PP[SP + 2], PP[SP + 3], PP[SP + 4], PP[SP + 5], JP, RP, fP, sP)
```

#### 34. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1005-L1092` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L542-L544) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L1005-L1092)

```diff
-     async function Vx(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         bx = arguments.length > 6 ? arguments[6] : void 0,
-         Fx = arguments.length > 7 ? arguments[7] : void 0,
-         fx = arguments.length > 8 ? arguments[8] : void 0,
-         zx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         kx = arguments.length > 10 ? arguments[10] : void 0;
-       const sx = xx.engine,
-         ax = xx.textureManager,
-         {
-           height: wx,
-           width: lx,
-           finalWidth: Ix,
-           finalHeight: vx
- ... (72 more removed lines; see GitHub link above)
+ 
+     function IP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
+       return (SP <= PP - wP ? 0 : 1) | (SP >= JP + wP ? 0 : 2) | (GP <= RP - wP ? 0 : 4) | (GP >= AP + wP ? 0 : 8) | (lP <= fP - wP ? 0 : 16) | (lP >= sP + wP ? 0 : 32)
```

#### 35. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1095-L1109` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L564-L566) · [Before (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L1095-L1109)

```diff
-     function Mx(xx, px, gx) {
-       let Zx = 0,
-         Px = 0,
-         Ux = 0,
-         bx = 0;
-       if ("object" === typeof gx) {
-         const Fx = gx.precision ? Math.abs(gx.precision) : 1;
-         gx.width && gx.height ? (Zx = gx.height * Fx, Px = gx.width * Fx) : gx.width && !gx.height ? (Px = gx.width * Fx, Zx = Math.round(Px / xx.getAspectRatio(px))) : gx.height && !gx.width ? (Zx = gx.height * Fx, Px = Math.round(Zx * xx.getAspectRatio(px))) : (Px = Math.round( … [truncated]
-       } else isNaN(gx) || (Zx = gx, Px = gx, Ux = gx, bx = gx);
-       return Px && (Px = Math.floor(Px)), Zx && (Zx = Math.floor(Zx)), Ux && (Ux = Math.floor(Ux)), bx && (bx = Math.floor(bx)), {
-         height: 0 | Zx,
-         width: 0 | Px,
-         finalWidth: 0 | Ux,
-         finalHeight: 0 | bx
-       }
+     function vP(PP, JP) {
+       const RP = AP.g[JP];
+       return PP[RP + 1] - PP[RP]
```

#### 36. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1121-L1124` → after: `L569-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L569-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/304.js#L569-L603) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/304.js#L1121-L1124)

```diff
-     function ux() {
-       if (Sx) return;
-       Sx = !0;
-       wx.e.CreateScreenshot = Qx, wx.e.CreateScreenshotAsync = Kx, wx.e.CreateScreenshotUsingRenderTarget = tx, wx.e.CreateScreenshotUsingRenderTargetAsync = Ox
+     function yP(PP, JP, RP) {
+       let fP = 0;
+       for (let SP = 0; SP < AP.i; SP++) vP(PP, SP) > 0 && (fP |= 1 << SP);
+       if (0 === (JP &= fP)) return 0;
+       if (JP === fP) return RP[0] = 0, RP[1] = PP[AP.f], 1;
+       let sP = null,
+         GP = 1 / 0;
+       for (const wP of function(PP) {
+           let JP = jP[PP];
+           if (JP) return JP;
+           const RP = new Map,
+             AP = (PP, JP) => {
+               const AP = 4 * PP + JP.length / 2;
+               RP.has(AP) || RP.set(AP, {
+                 yJ: PP,
+                 windows: JP
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L2)

```diff
- export const ids = [305];
+ export const ids = [305, 306];
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L4-L98) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   41373: (xx, px, gx) => {
+   44805: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => IP,
+       f: () => jP
+     });
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40968),
+       SP = RP(41088),
+       GP = RP(44813),
+       lP = RP(44769),
+       wP = RP(41014);
+     let IP = (() => {
+         var PP;
+         let JP, RP, lP = GP.d,
+           wP = [],
+ ... (79 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L8` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L102) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L8)

```diff
-     var Zx = gx(41376);
+     var AP = RP(41688);
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L12` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L106) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L12)

```diff
-         for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L49` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L143) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L49)

```diff
-   41376: (xx, px, gx) => {
+   41688: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L51` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L145) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L51)

```diff
-       d: () => Px
+       b: () => fP
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L53` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L147) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L53)

```diff
-     var Zx = gx(40666);
+     var AP = RP(40968);
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L56` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L150) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L56)

```diff
-         this.normal = new Zx.o(xx, px, gx), this.d = Px
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L58` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L152) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L58)

```diff
-       dbx() {
+       sGP() {
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L105` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L199) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L105)

```diff
-         return wx = 0 !== ax ? 1 / ax : 0, this.normal.x = zx * wx, this.normal.y = kx * wx, this.normal.z = sx * wx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L108` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L202) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L108)

```diff
-         return Zx.o.Dot(this.normal, xx) <= px
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L111` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L205) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L111)

```diff
-         return Zx.o.Dot(xx, this.normal) + this.d
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L125` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L219) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L125)

```diff
-         return gx.normal.iJ(px), gx.normal.normalize(), gx.d = -xx.dot(gx.normal), gx
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L129` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L223) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L129)

```diff
-         return Zx.o.Dot(gx, px) + Px
+         return AP.s.Dot(RP, JP) + fP
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L132` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L226) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L132)

```diff
-     Px._TmpMatrix = Zx.b.Identity()
+     fP._TmpMatrix = AP.d.Identity()
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L134` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L228) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L134)

```diff
-   42396: (xx, px, gx) => {
+   42036: (PP, JP, RP) => {
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L136` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L230) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L136)

```diff
-       d: () => Ux
+       b: () => AP
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L138` → after: `L232-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L232-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L232-L251) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L138)

```diff
-     var Zx = gx(42401);
+     class AP {
+       constructor(PP, JP, RP, AP) {
+         this.x = PP, this.y = JP, this.width = RP, this.height = AP
+       }
+       toGlobal(PP, JP) {
+         return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
+       }
+       toGlobalToRef(PP, JP, RP) {
+         return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
+       }
+       clone() {
+         return new AP(this.x, this.y, this.width, this.height)
+       }
+     }
+   },
+   42694: (PP, JP, RP) => {
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L171` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L284) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L171)

```diff
-             Zx.c.Warn(fx.message)
+             AP.e.Warn(lP.message)
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L177` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L290) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L177)

```diff
-   41539: (xx, px, gx) => {
+   41835: (PP, JP, RP) => {
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L181` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L294) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L181)

```diff
-         return ("x" === xx ? px : 3 & px | 8).toString(16)
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L185` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L298) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L185)

```diff
-       d: () => Zx
+       e: () => AP
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L188` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L301) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L188)

```diff
-   42401: (xx, px, gx) => {
+   42702: (PP, JP, RP) => {
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L190` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L303) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L190)

```diff
-       c: () => Zx
+       e: () => AP
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L211` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L324) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L211)

```diff
-         const px = xx => xx < 10 ? "0" + xx : "" + xx,
+         const JP = PP => PP < 10 ? "0" + PP : "" + PP,
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L226` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/305.js#L339) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/305.js#L226)

```diff
-         const fx = `<div style='color:${bx.color}'>${Ux}</div><br>`;
+         const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L2)

```diff
- export const ids = [305, 306];
+ export const ids = [306];
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L16` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L4-L16)

```diff
-   67616: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       RegisterShaderMaterial: () => Zx.b,
-       ShaderMaterial: () => Zx.p,
-       ShaderMaterialCreateFromSnippetAsync: () => Zx.e,
-       ShaderMaterialParse: () => Zx.o,
-       ShaderMaterialParseFromFileAsync: () => Zx.g,
-       ShaderMaterialParseFromSnippetAsync: () => Zx.k
-     });
-     var Zx = gx(44567);
-     (0, Zx.b)()
-   },
-   41373: (xx, px, gx) => {
+   41681: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L20` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L8) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L20)

```diff
-     var Zx = gx(41376);
+     var AP = RP(41688);
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L24` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L12) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L24)

```diff
-         for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L61-L65` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L49-L53) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L61-L65)

```diff
-   41376: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Px
-     });
-     var Zx = gx(40666);
+   41688: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => fP
+     });
+     var AP = RP(40968);
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L68-L70` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L56-L58) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L68-L70)

```diff
-         this.normal = new Zx.o(xx, px, gx), this.d = Px
-       }
-       dbx() {
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
+       }
+       sGP() {
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L117` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L105) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L117)

```diff
-         return wx = 0 !== ax ? 1 / ax : 0, this.normal.x = zx * wx, this.normal.y = kx * wx, this.normal.z = sx * wx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L120` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L108) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L120)

```diff
-         return Zx.o.Dot(this.normal, xx) <= px
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L123` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L111) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L123)

```diff
-         return Zx.o.Dot(xx, this.normal) + this.d
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L137` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L125) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L137)

```diff
-         return gx.normal.iJ(px), gx.normal.normalize(), gx.d = -xx.dot(gx.normal), gx
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L141-L150` → after: `L129-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L129-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L129-L138) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L141-L150)

```diff
-         return Zx.o.Dot(gx, px) + Px
-       }
-     }
-     Px._TmpMatrix = Zx.b.Identity()
-   },
-   42396: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Ux
-     });
-     var Zx = gx(42401);
+         return AP.s.Dot(RP, JP) + fP
+       }
+     }
+     fP._TmpMatrix = AP.d.Identity()
+   },
+   42694: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => sP
+     });
+     var AP = RP(42702);
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L183` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L171) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L183)

```diff
-             Zx.c.Warn(fx.message)
+             AP.e.Warn(lP.message)
```

#### 13. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L189` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L177) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L189)

```diff
-   41539: (xx, px, gx) => {
+   41835: (PP, JP, RP) => {
```

#### 14. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L193` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L181) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L193)

```diff
-         return ("x" === xx ? px : 3 & px | 8).toString(16)
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
```

#### 15. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L197` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L185) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L197)

```diff
-       d: () => Zx
+       e: () => AP
```

#### 16. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L200-L202` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L188-L190) · [Before (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L200-L202)

```diff
-   42401: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Zx
+   42702: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
```

#### 17. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L223` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L211) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L223)

```diff
-         const px = xx => xx < 10 ? "0" + xx : "" + xx,
+         const JP = PP => PP < 10 ? "0" + PP : "" + PP,
```

#### 18. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L238` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/306.js#L226) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/306.js#L238)

```diff
-         const fx = `<div style='color:${bx.color}'>${Ux}</div><br>`;
+         const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/307.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/307.js#L2)

```diff
- export const ids = [307];
+ export const ids = [306, 307];
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L22` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/307.js#L4-L16) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/307.js#L4-L22)

```diff
-   44902: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx,
-       g: () => Ux
-     });
-     var Zx = gx(2751),
-       Px = gx(775);
- 
-     function Ux(xx, px) {
-       return null !== xx.gameSource && (0, Zx.n)(px, xx.gameSource)
-     }
- 
-     function bx(xx, px) {
-       if (null === xx.gameSource || "" === xx.gameSource || null === px) return !0;
-       const gx = (0, Px.l)(px) ? (0, Px.r)(px) : null;
-       return null !== gx && Ux(xx, gx)
- ... (3 more removed lines; see GitHub link above)
+   68234: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       RegisterShaderMaterial: () => AP.c,
+       ShaderMaterial: () => AP.s,
+       ShaderMaterialCreateFromSnippetAsync: () => AP.f,
+       ShaderMaterialParse: () => AP.q,
+       ShaderMaterialParseFromFileAsync: () => AP.i,
+       ShaderMaterialParseFromSnippetAsync: () => AP.m
+     });
+     var AP = RP(45017);
+     (0, AP.c)()
+   },
+   41681: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L26-L61` → after: `L20-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L20-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/307.js#L20-L162) · [Before (L26-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/307.js#L26-L61)

```diff
-     var Zx = gx(742),
-       Px = gx(44886),
-       Ux = gx(39619);
-     async function bx(xx) {
-       const px = await (0, Px.m)({
-         Helmet: gx(41589),
-         Chestplate: gx(41598),
-         Gauntlets: gx(41613),
-         Leggings: gx(41600),
-         Boots: gx(41606)
-       } [Zx.d[xx]]);
-       try {
-         return (0, Ux.r)(px)
-       } finally {
-         px.close()
-       }
- ... (20 more removed lines; see GitHub link above)
+     var AP = RP(41688);
+     class fP {
+       static GetPlanes(PP) {
+         const JP = [];
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
+         return fP.GetPlanesToRef(PP, JP), JP
+       }
+       static GetNearPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
+       }
+       static GetFarPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
+       }
+       static GetLeftPlaneToRef(PP, JP) {
+ ... (127 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L63-L75` → after: `L164-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L164-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/307.js#L164-L184) · [Before (L63-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/307.js#L63-L75)

```diff
-         }(bx, function(xx) {
-           return [xx >>> 16 & 255, xx >>> 8 & 255, 255 & xx]
-         }(px)), gx, Ux);
-         let fx;
-         try {
-           fx = await createImageBitmap(Fx, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           })
-         } catch (zx) {
-           throw new Px.e("decode", `grayscale armour ${Zx.d[xx]}`, {
-             cause: zx
-           })
+         }(PP);
+         for (const wP of GP) {
+           if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
+           if (wP.endsWith("Observable")) continue;
+           if (RP && -1 !== RP.indexOf(wP)) continue;
+           const GP = PP[wP],
+             IP = typeof GP;
+           if ("function" !== IP) try {
+             if ("object" === IP)
+               if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
+               else if (GP instanceof Array) {
+               if (JP[wP] = [], GP.length > 0)
+                 if ("object" == typeof GP[0])
+                   for (let PP = 0; PP < GP.length; PP++) {
+                     const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
+                   } else JP[wP] = GP.slice(0)
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L77-L173` → after: `L186-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L186-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/307.js#L186-L253) · [Before (L77-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/307.js#L77-L173)

```diff
-         return {
-           id: this.register(fx),
-           width: gx,
-           height: Ux
-         }
-       }
-       part(xx) {
-         const px = this.decoded.get(xx);
-         if (void 0 !== px) return px;
-         const gx = this.decode(xx).catch((px => {
-           throw this.decoded.delete(xx), px instanceof Px.e ? px : new Px.e("decode", `grayscale armour ${Zx.d[xx]}`, {
-             cause: px
-           })
-         }));
-         return this.decoded.set(xx, gx), gx
-       }
- ... (81 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   41835: (PP, JP, RP) => {
+     function AP() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
+         const JP = 16 * Math.random() | 0;
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
+       }))
+     }
+     RP.d(JP, {
+       e: () => AP
+     })
+   },
+   42702: (PP, JP, RP) => {
+     RP.d(JP, {
+ ... (52 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L175-L888` → after: `L255-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L255-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/307.js#L255-L269) · [Before (L175-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/307.js#L175-L888)

```diff
-           of this.loading.values()) Px.kind === kx.Glb && Px.word === xx && Zx.push(Px);
-         for (let Px = this.ready.length - 1; Px >= 0; Px--) {
-           const {
-             key: px,
-             id: gx
-           } = this.ready[Px];
-           px.kind === kx.Glb && px.word === xx && (this.ready.splice(Px, 1), null !== gx && (this.answered.delete(gx), this.release(gx)), Zx.push(px))
-         }
-         this.loadAgain(Zx)
-       }
-       onEvent(xx) {
-         if (this.DN) return;
-         const px = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
-         for (let gx = 0; gx + 8 <= xx.byteLength; gx += 8) {
-           const xx = px.getUint8(gx),
-             Zx = px.getUint32(gx + 4, !0);
- ... (698 more removed lines; see GitHub link above)
+       }
+     }
+     AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L4)

```diff
-   42174: (xx, px, gx) => {
+   45343: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L6-L7) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L6-L12)

```diff
-       d: () => fx,
-       f: () => bx,
-       i: () => Fx,
-       k: () => zx,
-       o: () => sx,
-       r: () => ax,
-       v: () => kx
+       c: () => SP,
+       g: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L14-L16` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L9-L10) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L14-L16)

```diff
-     const Zx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       Px = [0, 1, 2, 0, 2, 3],
-       Ux = [4, 5];
+     var AP = RP(2780),
+       fP = RP(779);
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L18-L19` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L12-L13) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L18-L19)

```diff
-     function bx(xx, px, gx, Zx, Px) {
-       for (let bx = 0; bx < 6; bx++) Ux.includes(bx) === Px && wx(xx, px, gx, Zx, bx)
+     function sP(PP, JP) {
+       return null !== PP.gameSource && (0, AP.l)(JP, PP.gameSource)
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L22-L23` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L16-L19) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L22-L23)

```diff
-     function Fx(xx, px, gx, Zx) {
-       for (let Px = 0; Px < 6; Px++) wx(xx, px, gx, Zx, Px)
+     function SP(PP, JP) {
+       if (null === PP.gameSource || "" === PP.gameSource || null === JP) return !0;
+       const RP = (0, fP.o)(JP) ? (0, fP.u)(JP) : null;
+       return null !== RP && sP(PP, RP)
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L25-L35` → after: `L21-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L21-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L21-L40) · [Before (L25-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L25-L35)

```diff
- 
-     function fx(xx, px, gx, Zx, Px) {
-       for (let Ux = 0; Ux < 3; Ux++) {
-         const [bx, fx] = [(Ux + 1) % 3, (Ux + 2) % 3];
-         for (const zx of [-1, 1])
-           for (const kx of [-1, 1]) {
-             const sx = [gx[0], gx[1], gx[2]];
-             sx[bx] += zx * Zx[bx] / 2, sx[fx] += kx * Zx[fx] / 2;
-             const ax = [Px, Px, Px];
-             ax[Ux] = Zx[Ux] + Px, Fx(xx, px, sx, ax)
-           }
+   },
+   45314: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => GP
+     });
+     var AP = RP(759),
+       fP = RP(45323),
+       sP = RP(39828);
+     async function SP(PP) {
+       const JP = await (0, fP.j)({
+         Helmet: RP(41903),
+         Chestplate: RP(41908),
+         Gauntlets: RP(41919),
+         Leggings: RP(41910),
+         Boots: RP(41916)
+       } [AP.c[PP]]);
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L38-L54` → after: `L43-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L43-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L43-L80) · [Before (L38-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L38-L54)

```diff
- 
-     function zx(xx, px, gx, Ux, bx) {
-       for (let Fx = 0; Fx < 6; Fx++)
-         for (const fx of [0, 1]) {
-           const [zx, kx, sx] = [fx + 2, fx + 1, (fx + 3) % 4], ax = xx.length / 3;
-           for (const [px, Px] of [
-               [fx, kx],
-               [zx, kx],
-               [zx, sx],
-               [fx, sx]
-             ])
-             for (let fx = 0; fx < 3; fx++) {
-               const zx = Zx[3 * (4 * Fx + px) + fx],
-                 kx = Zx[3 * (4 * Fx + Px) + fx];
-               xx.push((zx + (kx - zx) * bx) * Ux / 2 + gx[fx])
-             }
- ... (1 more removed lines; see GitHub link above)
+     const GP = new class {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP.o;
+         this.decode = PP, this.register = JP, this.decoded = new Map
+       }
+       warm() {
+         for (let PP = 0; PP < AP.c.length; PP++) this.part(PP).catch((JP => {
+           console.warn(`The grayscale armour ${AP.c[PP]} image didn't decode ahead of use`, JP)
+         }))
+       }
+       async load(PP, JP) {
+         const {
+           width: RP,
+           height: sP,
+           pixels: SP
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L72` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L83-L92) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L72)

```diff
-       return Ux
+       part(PP) {
+         const JP = this.decoded.get(PP);
+         if (void 0 !== JP) return JP;
+         const RP = this.decode(PP).catch((JP => {
+           throw this.decoded.delete(PP), JP instanceof fP.c ? JP : new fP.c("decode", `grayscale armour ${AP.c[PP]}`, {
+             cause: JP
+           })
+         }));
+         return this.decoded.set(PP, RP), RP
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L75-L83` → after: `L129-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L129-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L129-L145) · [Before (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L75-L83)

```diff
-     function sx(xx, px, gx) {
-       const Zx = px[0][0],
-         Px = [],
-         Ux = [];
-       for (const [bx, fx] of px) Fx(Px, Ux, [bx[0] - Zx[0], bx[1] - Zx[1], bx[2] - Zx[2]], fx);
-       return xx.createGameMesh({
-         positions: Px,
-         indices: Ux
-       }, gx, Zx)
+     function zP(PP) {
+       const JP = (0, AP.n)();
+       JP.catch((() => {}));
+       let fP = null;
+       return {
+         glbUrl: PP,
+         lifeformAtlasUrl: async PP => (await JP).lifeformAtlasUrl(PP),
+         armourAtlasUrl: async () => (await RP.e(263).then((() => RP(37343)))).armourAtlasUrl,
+         capeUrl: async PP => (await JP).capeUrl(PP),
+         attachmentImageUrl: async PP => (await JP).attachmentImageUrl(PP),
+         blockImageUrl: async PP => (await JP).blockImageUrl(PP),
+         groupAtlasUrl: async PP => (await JP).groupAtlasUrl(PP),
+         particleTextureUrl: async PP => (await JP).particleTextureUrl(PP),
+         particleItemUrl: async PP => (fP ??= RP.e(49).then((() => RP(58681))).catch((PP => {
+           throw fP = null, PP
+         })), (await fP).particleItemUrl(PP))
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L85-L93` → after: `L147-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L147-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L147-L301) · [Before (L85-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L85-L93)

```diff
- 
-     function ax(xx, px, gx, Zx) {
-       const Px = [],
-         Ux = [];
-       for (const [bx, fx, zx, kx, sx, ax] of px) Fx(Px, Ux, [kx + .5, sx + .5, ax + .5], [bx, fx, zx]);
-       return xx.createGameMesh({
-         positions: Px,
-         indices: Ux
-       }, gx, Zx)
+     class pP {
+       constructor(PP, JP) {
+         var RP, SP, GP, lP;
+         let wP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = PP, this.onFailure = JP, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+           (0, sP.r)(this, PP)
+         }, this.fetchFile = null !== (GP = wP.fetchFile) && void 0 !== GP ? GP : PP => (0, AP.i)(PP), this.greyscaleArmour = null !== (lP = wP.greyscaleArmour) && void 0 !== lP ? lP : fP.d
+       }
+       get waiting() {
+         return this.ready.length
+       }
+       get inFlight() {
+         return this.loading.size
+       }
+       glbWritten(PP, JP) {
+         this.glbWrittenImages.set(PP, TP(JP))
+ ... (139 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L96-L100` → after: `L304-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L304-L310) · [Before (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L96-L100)

```diff
-     function wx(xx, px, gx, Ux, bx) {
-       let [Fx, fx, zx] = gx, [kx, sx, ax] = Ux;
-       const wx = xx.length / 3;
-       for (let Px = 4 * bx; Px < 4 * bx + 4; Px++) xx.push(Zx[3 * Px] * kx / 2 + Fx, Zx[3 * Px + 1] * sx / 2 + fx, Zx[3 * Px + 2] * ax / 2 + zx);
-       for (const Zx of Px) px.push(wx + Zx)
+     function xP(PP) {
+       let {
+         kind: JP,
+         index: RP,
+         word: AP
+       } = PP;
+       return `${JP}:${RP}:${AP}`
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L568` → after: `L313-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L313-L316) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L568)

```diff
-     function Fx() {
+     function LP(PP, JP) {
+       if (null === PP) throw new sP.c("fetch", `no URL for image ${xP(JP)}`, {
+         cause: null
+       });
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L572-L584` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L320-L324) · [Before (L572-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L572-L584)

```diff
-     function fx(xx) {
-       bx = xx
-     }
-     const zx = {
-       11: "uraniumLine",
-       12: "centrifuge",
-       13: "reactorOnline",
-       14: "cryoCoolant",
-       15: "moreLasers"
-     };
- 
-     function kx() {
-       return bx ? Px.length : Ux
+     function HP(PP, JP, RP) {
+       var AP, fP, sP;
+       const SP = new Uint8Array(16),
+         GP = new DataView(SP.buffer);
+       return GP.setUint8(0, PP.kind), GP.setUint8(1, PP.index), GP.setUint8(2, JP), GP.setUint32(4, PP.word, !0), GP.setUint32(8, null !== (AP = null === RP || void 0 === RP ? void 0 : RP.id) && void 0 !== AP ? AP : 0, !0), GP.setUint16(12, Math.min(null !== (fP = null === RP ||  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L588-L589` → after: `L331-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L331-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L331-L351) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L588-L589)

```diff
-       var px, gx;
-       return null !== (px = null === (gx = Px[xx - 1]) || void 0 === gx ? void 0 : gx.reactorTier) && void 0 !== px ? px : 0
+       var JP;
+       const RP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
+       if (PP.byteLength < 20 || RP.getUint32(0, !0) !== ZP || RP.getUint32(16, !0) !== nP) return [];
+       let AP, fP = 20 + RP.getUint32(12, !0);
+       try {
+         AP = JSON.parse((new TextDecoder).decode(PP.subarray(20, fP)))
+       } catch {
+         return []
+       }
+       for (; fP + 8 <= PP.byteLength && RP.getUint32(fP + 4, !0) !== DP;) fP += 8 + RP.getUint32(fP, !0);
+       const sP = null !== (JP = AP.images) && void 0 !== JP ? JP : [];
+       if (0 === sP.length || fP + 8 > PP.byteLength) return sP.map((() => null));
+       const SP = PP.subarray(fP + 8, Math.min(PP.byteLength, fP + 8 + RP.getUint32(fP, !0)));
+       return sP.map((PP => {
+         var JP, RP, fP;
+         const sP = void 0 === PP.bufferView || null === (JP = AP.bufferViews) || void 0 === JP ? void 0 : JP[PP.bufferView];
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L592-L594` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L361-L362) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L592-L594)

```diff
-     function ax(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sx(xx) > 0;
-       return gx && !bx ? "hidden" : xx <= px ? "open" : gx ? px < 5 ? "hidden" : px < Ux ? "teaser" : "locked" : "locked"
+     function sP() {
+       (0, fP.d)() && (0, AP.l)()
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L604-L607` → after: `L434-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L434-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L434-L448) · [Before (L604-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L604-L607)

```diff
-         key: px[Zx],
-         params: {
-           [Zx]: gx ? String(Px) : Px
-         }
+         ...PP,
+         armourAtlasUrl: () => {
+           var RP, AP;
+           return null !== (RP = null === (AP = JP()) || void 0 === AP ? void 0 : AP.armourAtlasUrl()) && void 0 !== RP ? RP : PP.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: RP => lP(JP(), (PP => PP.LIFEFORM_ATLAS_PATHS[RP]), (() => PP.lifeformAtlasUrl(RP))),
+         groupAtlasUrl: RP => lP(JP(), (PP => PP.GROUP_ATLAS_PATHS[RP]), (() => PP.groupAtlasUrl(RP))),
+         particleItemUrl: AP => wP(JP(), (async () => {
+           const PP = await RP.e(49).then((() => RP(58681))).catch((() => null));
+           return (null === PP || void 0 === PP ? void 0 : PP.particleItemSprite(AP)) || null
+         }), (() => PP.particleItemUrl(AP))),
+         blockImageUrl: RP => wP(JP(), (async () => {
+           var PP, JP;
+           return null !== (PP = null === (JP = await GP()) || void 0 === JP ? void 0 : JP.blockImageName(RP)) && void 0 !== PP ? PP : null
+         }), (() => PP.blockImageUrl(RP)))
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L616-L617` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L452-L453) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L616-L617)

```diff
-     function lx(xx, px) {
-       return sx(xx) > 0 && px < Ux
+     function GP() {
+       return (0, fP.n)().catch((() => null))
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L620-L637` → after: `L456-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L456-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L456-L469) · [Before (L620-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L620-L637)

```diff
-     function Ix(xx) {
-       const px = sx(xx);
-       if (px > 0) return {
-         kind: "atomic",
-         n: px,
-         short: `A${px}`
-       };
-       const gx = function(xx) {
-         return xx >= 6 && xx <= 10 ? xx - 6 + 1 : 0
-       }(xx);
-       return gx > 0 ? {
-         kind: "stage",
-         n: gx,
-         short: `S${gx}`
-       } : {
-         kind: "tier",
- ... (2 more removed lines; see GitHub link above)
+     function lP(PP, JP, RP) {
+       return wP(PP, (async () => {
+         var PP;
+         const RP = await GP(),
+           AP = null === RP ? null : JP(RP),
+           fP = null !== (PP = null === AP || void 0 === AP ? void 0 : AP.slice(AP.lastIndexOf("/") + 1)) && void 0 !== PP ? PP : null;
+         return "Player_Atlas" === fP ? null : fP
+       }), RP)
+     }
+     async function wP(PP, JP, RP) {
+       if (null !== PP) {
+         const RP = await JP(),
+           AP = null === RP ? null : PP.textureUrl(RP);
+         if (null !== AP) return AP
```
