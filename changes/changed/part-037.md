# Changed — Bundle Modifications Report (Part 037 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `37 / 98` (**260** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 16. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L376-L377` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L475-L481) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L376-L377)

```diff
-       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
-         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
+       reshapedHalf(pp, op, gp, Zp, Tp) {
+         if (null !== Tp.half && kp(pp, op, gp, Zp, Tp)) return Tp.half;
+         for (const zp of ["right", "left"]) {
+           const [Op, Dp] = (0, Ap.i)(Tp.rot, zp), ap = Jp(pp, op + Op, gp, Zp + Dp);
+           if (null !== ap && ap.rot === Tp.rot && ap.half === Ap.q[zp]) return zp
+         }
+         return null
```

#### 17. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L379-L380` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L483-L485) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L379-L380)

```diff
-       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(xx) {
-         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== xx && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = xx, this._isDirty = !0)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = []
```

#### 18. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L382-L383` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L487-L490) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L382-L383)

```diff
-       get forceRGBA() {
-         return this._forceRGBA
+       handles(pp) {
+         var op;
+         const gp = null === (op = Zp.k[pp]) || void 0 === op ? void 0 : op.meta;
+         return void 0 !== gp && (0, Mp.d)(gp.rootName, Zp.k)
```

#### 19. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L385-L386` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L492-L493) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L385-L386)

```diff
-       set forceRGBA(xx) {
-         this._forceRGBA !== xx && (this._forceRGBA = xx, this._isDirty = !0)
+       affects() {
+         return !1
```

#### 20. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L388-L389` → after: `L495-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L495-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L495-L501) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L388-L389)

```diff
-       get forceR8() {
-         return this._forceR8
+       shape(pp, op, gp, Tp, zp, Op, Dp) {
+         if (Op) return zp;
+         const {
+           rootId: ap,
+           rootName: Bp
+         } = Zp.k[zp].meta;
+         return Dp ? (0, Zp.m)((0, Mp.h)(Bp)) : ap
```

#### 21. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L391-L392` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L503-L505) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L391-L392)

```diff
-       set forceR8(xx) {
-         this._forceR8 !== xx && (this._forceR8 = xx, this._isDirty = !0)
+     }, new np.e, new class {
+       constructor() {
+         this.reshapeOffsets = []
```

#### 22. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L394-L395` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L507-L508) · [Before (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L394-L395)

```diff
-       get forceRG8() {
-         return this._forceRG8
+       handles(pp) {
+         return null !== mp(pp)
```

#### 23. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L397-L398` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L510-L511) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L397-L398)

```diff
-       set forceRG8(xx) {
-         this._forceRG8 !== xx && (this._forceRG8 = xx, this._isDirty = !0)
+       affects() {
+         return !1
```

#### 24. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L400-L401` → after: `L513-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L513-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L513-L520) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L400-L401)

```diff
-       get bypassTranscoders() {
-         return this._bypassTranscoders
+       shape(pp, op, gp, Zp, Tp, zp, Op) {
+         const Dp = mp(Tp);
+         if (zp || null === Dp) return Tp;
+         const [ap, Bp] = Fp.d[Dp.rot], Ip = mp(pp(op + ap, gp, Zp + Bp)), lp = !Op && null !== Ip && Ip.root === Dp.root && Ip.rot === Dp.rot && !Ip.hingeRight;
+         return Wp({
+           ...Dp,
+           hingeRight: lp
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L403-L404` → after: `L522-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L522-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L522-L535) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L403-L404)

```diff
-       set bypassTranscoders(xx) {
-         this._bypassTranscoders !== xx && (this._bypassTranscoders = xx, this._isDirty = !0)
+     }];
+ 
+     function Gp(pp, op, gp, Zp, Tp) {
+       let zp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Op = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       for (const Dp of cp)
+         if (Dp.handles(Tp)) return Dp.shape(pp, op, gp, Zp, Tp, zp, Op);
+       return Tp
+     }
+ 
+     function wp(pp) {
+       for (const Zp of cp) {
+         var op, gp;
+         if (Zp.handles(pp)) return null !== (op = null === (gp = Zp.placedBy) || void 0 === gp ? void 0 : gp.call(Zp, pp)) && void 0 !== op ? op : null
```

#### 26. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L406-L419` → after: `L537-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L537-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L537-L560) · [Before (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L406-L419)

```diff
-       _getKTX2DecoderOptions() {
-         if (!this._isDirty) return this._ktx2DecoderOptions;
-         this._isDirty = !1;
-         const xx = {};
-         return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (xx.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (xx.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (xx.forceR8 = this._force … [truncated]
-           UASTC: {
-             transcodeFormat: [fx.BC1_RGB, fx.BC3_RGBA],
-             yes: {
-               transcodeFormat: fx.RGBA32,
-               engineFormat: 32856,
-               roundToMultiple4: !1
-             }
-           }
-         }), this._ktx2DecoderOptions = xx, xx
+       return null
+     }
+   },
+   44433: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Ap,
+       h: () => Vp,
+       l: () => dp
+     });
+     var Zp = gp(12357),
+       Tp = gp(12379),
+       zp = gp(12457),
+       Op = gp(44438),
+       Dp = gp(12451);
+     const ap = (0, Op.L)("pipe"),
+       Bp = (0, Op.L)("tank"),
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L421` → after: `L562-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L562-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L562-L647) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L421)

```diff
-     };
+     }
+     const jp = {
+         water: bp(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Op.c]),
+         cryo: bp(!1, [Op.c], [])
+       },
+       qp = new Set([...jp.water.roots, ...jp.cryo.roots]),
+       Cp = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+         py: [0, 1, 0],
+         pz: [0, 0, 1]
+       },
+       ip = Tp.h.map((pp => Cp[pp])),
+       Up = ip.map((pp => {
+ ... (70 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L424-L450` → after: `L650-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L650-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/343.js#L650-L686) · [Before (L424-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/343.js#L424-L450)

```diff
-         this.supportCascades = !1
-       }
-       loadCubeData(xx, Ex, Hx, Kx) {
-         if (Array.isArray(xx)) return;
-         Ex._invertVScale = !Ex.invertY;
-         const vx = Ex.bS(),
-           Bx = new rx(xx, 6),
-           ox = Zx(Bx.glInternalFormat);
-         null !== ox ? (Ex.format = ox, Ex._useSRGBBuffer = vx._getUseSRGBBuffer(!0, !Ex.generateMipMaps), Ex._gammaSpace = !0) : Ex.format = Bx.glInternalFormat;
-         const fx = Bx.numberOfMipmapLevels > 1 && Ex.generateMipMaps;
-         vx._unpackFlipY(!0), Bx.uploadLevels(Ex, Ex.generateMipMaps), Ex.width = Bx.pixelWidth, Ex.height = Bx.pixelHeight, vx._setCubeMapTextureParams(Ex, fx, Bx.numberOfMipmapLevels - 1), Ex.isReady = !0, Ex.onLoadedObservable.notifyObservers(Ex), Ex.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(xx, Ex, Hx, vx) {
-         if (rx.IsValid(xx)) {
-           Ex._invertVScale = !Ex.invertY;
-           const Kx = new rx(xx, 1),
- ... (11 more removed lines; see GitHub link above)
+         this.reshapeOffsets = ip
+       }
+       handles(pp) {
+         return null !== Vp(pp)
+       }
+       affects(pp) {
+         var op, gp;
+         return qp.has(null !== (op = null === (gp = Zp.k[pp]) || void 0 === gp ? void 0 : gp.meta.rootName) && void 0 !== op ? op : "")
+       }
+       placedBy(pp) {
+         var op;
+         return (null === (op = Zp.k[pp]) || void 0 === op ? void 0 : op.meta.rootName) === zp.b ? zp.c : null
+       }
+       shape(pp, op, gp, Tp, Dp, Bp) {
+         var Ip, lp, bp;
+         const jp = null !== (Ip = null === (lp = Zp.k[Dp]) || void 0 === lp ? void 0 : lp.name) && void 0 !== Ip ? Ip : "",
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/344.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/344.js#L4-L6)

```diff
-   54020: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       _TGATextureLoader: () => ox
+   44493: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => vp,
+       d: () => dp
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L8` → after: `L9-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/344.js#L9-L46) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/344.js#L8)

```diff
-     var Kx = Hx(41392);
+     var Zp = gp(42356),
+       Tp = gp(42358),
+       zp = gp(42143),
+       Op = gp(42311),
+       Dp = gp(42350),
+       ap = gp(42347),
+       Bp = gp(42190),
+       Ip = gp(42197),
+       lp = gp(42442),
+       bp = gp(42544),
+       jp = gp(42413);
+ 
+     function qp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Zp = op.width,
+         Tp = op.height;
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11-L24` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/344.js#L49-L54) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/344.js#L11-L24)

```diff
-       let Ex = 0;
-       return {
-         id_length: xx[Ex++],
-         colormap_type: xx[Ex++],
-         image_type: xx[Ex++],
-         colormap_index: xx[Ex++] | xx[Ex++] << 8,
-         colormap_length: xx[Ex++] | xx[Ex++] << 8,
-         colormap_size: xx[Ex++],
-         origin: [xx[Ex++] | xx[Ex++] << 8, xx[Ex++] | xx[Ex++] << 8],
-         width: xx[Ex++] | xx[Ex++] << 8,
-         height: xx[Ex++] | xx[Ex++] << 8,
-         pixel_size: xx[Ex++],
-         flags: xx[17]
-       }
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Zp = pp.getInternalTexture();
+       if (!Zp) return null;
+       const Tp = pp._readPixelsSync(op, gp);
+       return Tp ? qp(Tp, pp.getSize(), Zp.invertY) : null
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L27-L171` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/344.js#L538-L539) · [Before (L27-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/344.js#L27-L171)

```diff
-     function vx(xx, Ex) {
-       if (Ex.length < 19) return void Kx.d.Error("Unable to load TGA file - Not enough data to contain header");
-       let Hx = 18;
-       const vx = rx(Ex);
-       if (vx.id_length + Hx > Ex.length) return void Kx.d.Error("Unable to load TGA file - Not enough data");
-       Hx += vx.id_length;
-       let ox, fx = !1,
-         cx = !1,
-         Tx = !1;
-       switch (vx.image_type) {
-         case 9:
-           fx = !0;
-         case 1:
-           cx = !0;
-           break;
-         case 10:
- ... (129 more removed lines; see GitHub link above)
+     function vp() {
+       Vp || (Vp = !0, (0, ap.g)("BABYLON.Texture", dp), rp.d._TextureParser = dp.Parse)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L4-L7)

```diff
-   54025: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       ReadExrDataAsync: () => pE,
-       _ExrTextureLoader: () => TE
+   44590: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Ep
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L9-L104` → after: `L8-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L8-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L8-L68) · [Before (L9-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L9-L104)

```diff
-     var Kx = Hx(41392),
-       rx = Hx(41544),
-       vx = Hx(41617);
-     const Bx = 4,
-       ox = 4,
-       fx = 1,
-       cx = 2,
-       Tx = 8,
-       px = 65536,
-       hx = px >> 3,
-       Px = 14,
-       Zx = 65537,
-       jx = 1 << Px,
-       Yx = jx - 1,
-       Sx = 59,
-       dx = 63,
- ... (80 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(41080),
+       Dp = gp(1521),
+       ap = gp(1875),
+       Bp = gp(6706),
+       Ip = gp(43339),
+       lp = gp(441),
+       bp = gp(41056),
+       jp = gp(41077),
+       qp = gp(1620);
+     const Cp = (0, Zp.memo)((function(pp) {
+       let {
+         badge: op,
+         rarities: gp,
+ ... (45 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L106-L186` → after: `L70-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L70-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L70-L77) · [Before (L106-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L106-L186)

```diff
-             }
-             return Ex.value += 1, rx
-           }(xx, Ex, Kx);
-         case "chromaticities":
-           return function(xx, Ex) {
-             return {
-               redX: Dx(xx, Ex),
-               redY: Dx(xx, Ex),
-               greenX: Dx(xx, Ex),
-               greenY: Dx(xx, Ex),
-               blueX: Dx(xx, Ex),
-               blueY: Dx(xx, Ex),
-               whiteX: Dx(xx, Ex),
-               whiteY: Dx(xx, Ex)
-             }
-           }(xx, Ex);
- ... (65 more removed lines; see GitHub link above)
+             }, pp.key)))
+           })]
+         }), null !== Bp && (0, qp.jsx)("span", {
+           className: "AchievementCabinetBadgeCaption",
+           children: Bp
+         })]
+       })
+     }), ip);
```

#### 4. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L189-L212` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L80-L81) · [Before (L189-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L189-L212)

```diff
-       if (xx.getUint32(0, !0) != Ix) throw new Error("Incorrect OpenEXR format");
-       const Hx = xx.getUint8(4),
-         rx = xx.getUint8(5),
-         vx = {
-           singleTile: !!(2 & rx),
-           longName: !!(4 & rx),
-           deepFormat: !!(8 & rx),
-           multiPart: !!(16 & rx)
-         };
-       Ex.value = 8;
-       const Bx = {};
-       let ox = !0;
-       for (; ox;) {
-         const Hx = Rx(xx.buffer, Ex);
-         if (Hx) {
-           const rx = Rx(xx.buffer, Ex),
- ... (8 more removed lines; see GitHub link above)
+       let {
+         endsIn: gp = null,
```

#### 5. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L214-L217` → after: `L83-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L83-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L83-L98) · [Before (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L214-L217)

```diff
-       }
-     }
-     const yx = 32768,
-       Ux = 65535;
+       } = pp, {
+         endsIn: Tp = null,
+         ...zp
+       } = op;
+       return (0, lp.wd)(Zp, zp) && (0, lp.wd)(gp, Tp)
+     }
+     var Up = gp(1954),
+       rp = gp(1847),
+       dp = gp(43348),
+       Vp = gp(43356),
+       vp = gp(43363),
+       Sp = gp(43374),
+       Rp = gp(43381),
+       Fp = gp(43388),
+       Ap = gp(43396),
+       yp = gp(1607);
```

#### 6. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L219-L225` → after: `L100-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L100-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L100-L214) · [Before (L219-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L219-L225)

```diff
-     function kx(xx, Ex, Hx, Kx, rx) {
-       for (; Hx < xx;) Ex = Ex << 8 | nx(Kx, rx), Hx += 8;
-       return {
-         l: Ex >> (Hx -= xx) & (1 << xx) - 1,
-         c: Ex,
-         lc: Hx
-       }
+     function sp(pp) {
+       let {
+         badge: op,
+         snapshot: gp,
+         context: Tp,
+         shownKey: Op,
+         onShowTier: lp,
+         onClose: Cp,
+         nowMs: ip
+       } = pp;
+       const {
+         t: rp,
+         selectedLanguage: Rp
+       } = (0, Dp.D)(), Fp = (0, Ip.w)(op, Op), sp = (0, Ip.r)(op, Fp), np = null === Fp.unlockedAt, Xp = (0, jp.l)(rp, Fp), mp = np ? Fp : op.next, Wp = null === mp || null === mp.countsIn || mp.hidden ? null : (0, jp.j)(rp, mp.countsIn, mp.scope, mp.countsInMaxPerMinute), cp = T … [truncated]
+         after: Yp
+       } = (0, Bp.e)(Pp, "y", Fp.key), xp = (0, Zp.useRef)(!0);
+ ... (99 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L228-L232` → after: `L217-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L217-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L217-L236) · [Before (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L228-L232)

```diff
-     function Mx(xx, Ex, Hx, Kx) {
-       return {
-         c: xx = xx << 8 | nx(Hx, Kx),
-         lc: Ex += 8
-       }
+     function Jp(pp) {
+       let {
+         view: op
+       } = pp;
+       const {
+         t: gp,
+         selectedLanguage: Zp
+       } = (0, Dp.D)();
+       return null !== op.unlockedAt ? (0, qp.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: op.undated ? gp("achievements:earned") : gp("achievements:unlockedOn", {
+           date: (0, jp.d)(Zp.code, op.unlockedAt)
+         })
+       }) : op.hidden ? (0, qp.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: gp("achievements:secretProgress")
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L235-L252` → after: `L239-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L239-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L239-L288) · [Before (L235-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L235-L252)

```diff
-     function Jx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-       if (xx == Ex) {
-         if (Kx < 8) {
-           const xx = Mx(Hx, Kx, rx, vx);
-           Hx = xx.c, Kx = xx.lc
-         }
-         let xx = Hx >> (Kx -= 8);
-         if (xx = new Uint8Array([xx])[0], ox.value + xx > fx) return null;
-         const Ex = Bx[ox.value - 1];
-         for (; xx-- > 0;) Bx[ox.value++] = Ex
-       } else {
-         if (!(ox.value < fx)) return null;
-         Bx[ox.value++] = xx
-       }
-       return {
-         c: Hx,
- ... (2 more removed lines; see GitHub link above)
+     function Lp(pp) {
+       let {
+         view: op,
+         next: gp,
+         onPick: Zp
+       } = pp;
+       const {
+         t: Tp,
+         selectedLanguage: Op
+       } = (0, Dp.D)(), ap = null === op.unlockedAt, Bp = ap ? (0, jp.L)(Tp, Op.code, op.xp) : op.undated ? Tp("achievements:earned") : (0, jp.d)(Op.code, op.unlockedAt);
+       return (0, qp.jsxs)("button", {
+         type: "button",
+         className: zp()("AchievementCabinetTier", (0, Vp.h)(op.difficulty), {
+           Locked: ap,
+           Next: gp
+         }),
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L256-L289` → after: `L291-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L291-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L291-L311) · [Before (L256-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L256-L289)

```diff
-     function mx(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = Ex;
-       let ox = 0,
-         fx = 0;
-       for (; Kx <= rx; Kx++) {
-         if (Bx.value - Ex.value > Hx) return;
-         let cx = kx(6, ox, fx, xx, Bx);
-         const Tx = cx.l;
-         if (ox = cx.c, fx = cx.lc, vx[Kx] = Tx, Tx == dx) {
-           if (Bx.value - Ex.value > Hx) throw new Error("Error in HufUnpackEncTable");
-           cx = kx(8, ox, fx, xx, Bx);
-           let Tx = cx.l + Gx;
-           if (ox = cx.c, fx = cx.lc, Kx + Tx > rx + 1) throw new Error("Error in HufUnpackEncTable");
-           for (; Tx--;) vx[Kx++] = 0;
-           Kx--
-         } else if (Tx >= Sx) {
- ... (18 more removed lines; see GitHub link above)
+     function kp(pp) {
+       let {
+         text: op
+       } = pp;
+       return (0, qp.jsx)(rp.d, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, qp.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: op
+         }),
+         children: (0, qp.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": op,
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L293` → after: `L315-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L315-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L315-L347) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L293)

```diff
-       return 63 & xx
+       let {
+         badge: op,
+         snapshot: gp,
+         save: Tp
+       } = pp;
+       const {
+         t: zp
+       } = (0, Dp.D)(), [Bp, lp] = (0, Zp.useState)(!1), bp = (0, Rp.f)(), [jp, Cp] = (0, Zp.useState)(null), ip = pp => (0, Ip.b)(op, pp), dp = gp.showcase.some(ip), Vp = !dp && gp.showcase.length >= Op.h;
+       return (0, qp.jsxs)(qp.Fragment, {
+         children: [(0, qp.jsx)(rp.d, {
+           tooltipInner: zp("achievements:showcaseFull"),
+           hideTooltip: !Vp,
+           children: (0, qp.jsxs)(Up.Y, {
+             className: "AchievementCabinetDetailAction",
+             active: dp,
+             disabled: Vp || Bp || bp,
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L297` → after: `L351-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L351-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L351-L398) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L297)

```diff
-       return xx >> 6
+       let {
+         groups: op,
+         rarities: gp,
+         picked: Zp,
+         onPick: Tp,
+         dragProps: zp
+       } = pp;
+       const {
+         t: Op,
+         selectedLanguage: ap
+       } = (0, Dp.D)();
+       return (0, qp.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, qp.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: (0, qp.jsx)("span", {
+ ... (32 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L299-L361` → after: `L400-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L400-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L400-L449) · [Before (L299-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L299-L361)

```diff
- 
-     function Wx(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = Hx.value,
-         ox = Ax(Ex, Hx),
-         fx = Ax(Ex, Hx);
-       Hx.value += 4;
-       const cx = Ax(Ex, Hx);
-       if (Hx.value += 4, ox < 0 || ox >= Zx || fx < 0 || fx >= Zx) throw new Error("Wrong HUF_ENCSIZE");
-       const Tx = new Array(Zx),
-         px = new Array(jx);
-       ! function(xx) {
-         for (let Ex = 0; Ex < jx; Ex++) xx[Ex] = {}, xx[Ex].len = 0, xx[Ex].lit = 0, xx[Ex].p = null
-       }(px);
-       if (mx(xx, Hx, Kx - (Hx.value - Bx), ox, fx, Tx), cx > 8 * (Kx - (Hx.value - Bx))) throw new Error("Wrong hufUncompress");
-       ! function(xx, Ex, Hx, Kx) {
-         for (; Ex <= Hx; Ex++) {
- ... (47 more removed lines; see GitHub link above)
+     var Xp = gp(43401),
+       mp = gp(43343),
+       Wp = gp(43411);
+     const cp = (0, Zp.memo)((function(pp) {
+       let {
+         snapshot: op,
+         sets: gp,
+         onPick: Tp,
+         onCreatorGames: Op
+       } = pp;
+       const {
+         t: ap
+       } = (0, Dp.D)(), Ip = (0, Wp.d)(op), lp = (0, Zp.useRef)(null), bp = `${gp.map((pp=>pp.scope)).join()}/${Ip.length>0}`, {
+         before: Cp,
+         after: ip
+       } = (0, Bp.e)(lp, "x", bp), Up = (pp, op) => {
+ ... (34 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L363-L378` → after: `L451-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L451-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L451-L463) · [Before (L363-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L363-L378)

```diff
-               if (Ex == Bx.lit) throw new Error("HufDecode issues")
-             }
-           }
-         }
-         const Zx = 8 - rx & 7;
-         for (cx >>= Zx, Tx -= Zx; Tx > 0;) {
-           const xx = Ex[cx << Px - Tx & Yx];
-           if (!xx.len) throw new Error("HufDecode issues");
-           {
-             Tx -= xx.len;
-             const Ex = Jx(xx.lit, vx, cx, Tx, Hx, Kx, ox, fx, px);
-             Ex && (cx = Ex.c, Tx = Ex.lc)
-           }
-         }
-       }(Tx, px, xx, Hx, cx, fx, vx, rx, {
-         value: 0
+             }, pp.scope)
+           })), Ip.length > 0 && (0, qp.jsx)(wp, {
+             name: ap("achievements:creatorGames"),
+             count: ap("achievements:creatorUnlockedCount", {
+               count: Ip.reduce(((pp, op) => pp + op.unlocked), 0)
+             }),
+             mastered: !1,
+             onClick: Op
+           })]
+         }), ip && (0, qp.jsx)(Gp, {
+           direction: 1,
+           onClick: Up
+         })]
```

#### 14. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L380` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L465) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L380)

```diff
-     }
+     }));
```

#### 15. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L383` → after: `L468-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L468-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L468-L486) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L383)

```diff
-       return 65535 & xx
+       let {
+         direction: op,
+         onClick: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Dp.D)();
+       return (0, qp.jsx)("button", {
+         type: "button",
+         className: zp()("AchievementSetPickerArrow", op < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": Zp(op < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: pp => {
+           gp(op, pp.currentTarget)
+         },
+         children: (0, qp.jsx)(ap.e, {
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L387-L398` → after: `L490-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L490-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L490-L523) · [Before (L387-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L387-L398)

```diff
-       const Ex = ix(xx);
-       return Ex > 32767 ? Ex - 65536 : Ex
-     }
- 
-     function Nx(xx, Ex) {
-       const Hx = zx(xx),
-         Kx = zx(Ex),
-         rx = Hx + (1 & Kx) + (Kx >> 1);
-       return {
-         a: rx,
-         b: rx - Kx
-       }
+       let {
+         name: op,
+         count: gp,
+         toClaim: Zp = 0,
+         mastered: Tp,
+         onClick: Op
+       } = pp;
+       const {
+         t: ap,
+         selectedLanguage: Bp
+       } = (0, Dp.D)(), Ip = ap("achievements:toClaim", {
+         count: Zp.toLocaleString(Bp.code)
+       });
+       return (0, qp.jsxs)("div", {
+         ...(0, Up.fb)({
+           focusOnClick: !1
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L402-L456` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L531) · [Before (L402-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L402-L456)

```diff
-       const Hx = ix(xx),
-         Kx = ix(Ex),
-         rx = Hx - (Kx >> 1) & Ux;
-       return {
-         a: Kx + rx - yx & Ux,
-         b: rx
-       }
-     }
- 
-     function sx(xx, Ex, Hx, Kx, rx, vx, Bx) {
-       const ox = Bx < 16384,
-         fx = Hx > rx ? rx : Hx;
-       let cx, Tx, px = 1;
-       for (; px <= fx;) px <<= 1;
-       for (px >>= 1, cx = px, px >>= 1; px >= 1;) {
-         Tx = 0;
- ... (39 more removed lines; see GitHub link above)
+       return op.offsetHeight + (parseFloat(getComputedStyle(pp).rowGap) || 0)
```

#### 18. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L460-L481` → after: `L535-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L535-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L535-L562) · [Before (L460-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L460-L481)

```diff
-       return new DataView(xx.array.buffer, xx.offset.value, xx.size)
-     }
- 
-     function EE(xx) {
-       const Ex = xx.viewer.buffer.slice(xx.offset.value, xx.offset.value + xx.size),
-         Hx = new Uint8Array(function(xx) {
-           let Ex = xx.byteLength;
-           const Hx = [];
-           let Kx = 0;
-           const rx = new DataView(xx);
-           for (; Ex > 0;) {
-             const xx = rx.getInt8(Kx++);
-             if (xx < 0) {
-               const vx = -xx;
-               Ex -= vx + 1;
-               for (let xx = 0; xx < vx; xx++) Hx.push(rx.getUint8(Kx++))
- ... (6 more removed lines; see GitHub link above)
+       let {
+         snapshot: op,
+         context: gp,
+         openOnKey: Tp = null
+       } = pp;
+       const {
+         t: lp,
+         selectedLanguage: ip
+       } = (0, Dp.D)(), [Up, rp] = (0, Zp.useState)(null), dp = (0, Zp.useRef)(new Map), Vp = (0, Zp.useRef)(null), vp = (0, Zp.useRef)(null), Fp = (0, Zp.useRef)(null), Ap = (0, Zp.useRef)(null), Jp = (0, Zp.useRef)(null), Lp = (0, Sp.n)(op.shown.sets), kp = (0, Zp.useMemo)((() = … [truncated]
+         const [gp, Tp] = (0, Zp.useState)(null), zp = op && !1 !== gp, {
+           cabinet: Op,
+           column: Dp,
+           showcase: ap,
+           shelves: Bp
+         } = pp;
+         (0, Zp.useLayoutEffect)((() => {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L483-L518` → after: `L564-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L564-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L564-L577) · [Before (L483-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L483-L518)

```diff
-           return Hx
-         }(Ex)),
-         Kx = new Uint8Array(Hx.length);
-       return gx(Hx), Vx(Hx, Kx), new DataView(Kx.buffer)
-     }
- 
-     function HE(xx) {
-       const Ex = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
-         Hx = fflate.unzlibSync(Ex),
-         Kx = new Uint8Array(Hx.length);
-       return gx(Hx), Vx(Hx, Kx), new DataView(Kx.buffer)
-     }
- 
-     function KE(xx) {
-       const Ex = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
-         Hx = fflate.unzlibSync(Ex),
- ... (20 more removed lines; see GitHub link above)
+         }), [Op, Dp, ap, zp]);
+         const Ip = (0, Zp.useRef)(null);
+         return (0, Zp.useLayoutEffect)((() => {
+           if (null === gp) return;
+           const pp = Ip.current;
+           if (Ip.current = zp, !1 !== pp || !zp) return;
+           const op = Dp.current,
+             Zp = ap.current,
+             Tp = Bp.current,
+             Op = null === Tp || void 0 === Tp ? void 0 : Tp.querySelector(".AchievementCabinetBadge.Picked");
+           if (op && Zp && Tp && Op) {
+             const pp = Op.getBoundingClientRect(),
+               gp = Tp.getBoundingClientRect().top - pp.top;
+             gp > 0 && gp < Qp(op, Zp) + pp.height && (Tp.scrollTop -= gp)
```

#### 20. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L521-L716` → after: `L604-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L604-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L604-L621) · [Before (L521-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L521-L716)

```diff
-       return new DataView(rx.buffer)
-     }
- 
-     function rE(xx) {
-       const Ex = xx.viewer,
-         Hx = {
-           value: xx.offset.value
-         },
-         Kx = new Uint16Array(xx.width * xx.scanlineBlockSize * (xx.channels * xx.type)),
-         rx = new Uint8Array(hx);
-       let vx = 0;
-       const Bx = new Array(xx.channels);
-       for (let cx = 0; cx < xx.channels; cx++) Bx[cx] = {}, Bx[cx].start = vx, Bx[cx].end = Bx[cx].start, Bx[cx].nx = xx.width, Bx[cx].ny = xx.lines, Bx[cx].size = xx.type, vx += Bx[cx].nx * Bx[cx].ny * Bx[cx].size;
-       const ox = Qx(Ex, Hx),
-         fx = Qx(Ex, Hx);
-       if (fx >= hx) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
- ... (180 more removed lines; see GitHub link above)
+       })), [go, Zo] = (0, Zp.useState)(null !== Np), [To, zo] = (0, Zp.useState)((() => ({
+         withRecord: op.hasRecord,
+         key: null !== Np && void 0 !== Np ? Np : (0, Ip.o)(op, fp[0].badges)
+       })));
+       !To.withRecord && op.hasRecord && zo({
+         withRecord: !0,
+         key: null !== Np && void 0 !== Np ? Np : (0, Ip.o)(op, fp[0].badges)
+       }), (0, Zp.useEffect)((() => {
+         if (null === Np) return;
+         const pp = requestAnimationFrame((() => {
+           var pp;
+           const op = null === (pp = vp.current) || void 0 === pp ? void 0 : pp.querySelector(".AchievementCabinetBadge.Picked");
+           null === op || void 0 === op || op.scrollIntoView({
+             block: window.matchMedia(Hp).matches ? "start" : "nearest"
+           })
+         }));
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L718-L740` → after: `L623-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L623-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L623-L631) · [Before (L718-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L718-L740)

```diff
-       }
-     }
-     oE.DefaultOutputType = vE.HalfFloat, oE.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class TE {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(xx, Ex, Hx, Kx, rx) {
-         throw ".exr not supported in Cube."
-       }
-       loadData(xx, Ex, Hx) {
-         const rx = new DataView(xx.buffer),
-           vx = {
-             value: 0
-           },
-           Bx = lx(rx, vx);
- ... (7 more removed lines; see GitHub link above)
+       }), []);
+       const Oo = null !== Up && void 0 !== Up ? Up : To.key,
+         Do = null === Oo ? null : (0, Ip.f)(Kp, Oo),
+         ao = (0, Zp.useCallback)(((pp, op) => {
+           rp(pp), oo(null), Zo(!0), null !== op && window.matchMedia(Hp).matches && requestAnimationFrame((() => {
+             op.scrollIntoView({
+               block: "start",
+               behavior: "smooth"
+             })
```

#### 22. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L742-L771` → after: `L633-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L633-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/345.js#L633-L785) · [Before (L742-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/345.js#L742-L771)

```diff
-         })).catch((xx => {
-           Kx.d.Error("Failed to load EXR texture: ", xx)
-         }))
-       }
-     }
-     async function pE(xx) {
-       const Ex = new DataView(xx),
-         Hx = {
-           value: 0
-         },
-         rx = lx(Ex, Hx);
-       try {
-         const xx = await fE(rx, Ex, Hx, vE.Float);
-         return cE(xx, rx, Ex, Hx), xx.byteArray ? {
-           width: rx.dataWindow.xMax - rx.dataWindow.xMin + 1,
-           height: rx.dataWindow.yMax - rx.dataWindow.yMin + 1,
- ... (14 more removed lines; see GitHub link above)
+         }), []),
+         Bo = (0, Zp.useCallback)((pp => {
+           var op, gp, Zp;
+           const Tp = fp.find((op => op.set.scope === pp)).badges,
+             zp = null !== (op = (0, Ip.l)(Tp)) && void 0 !== op ? op : null === (gp = Tp[0]) || void 0 === gp ? void 0 : gp.key;
+           zp && (rp(zp), oo(null)), Zo(!1), null === (Zp = dp.current.get(pp)) || void 0 === Zp || Zp.scrollIntoView({
+             block: "start",
+             behavior: "smooth"
+           })
+         }), [fp]),
+         Io = (0, Zp.useCallback)((() => {
+           var pp;
+           Zo(!1), null === (pp = Vp.current) || void 0 === pp || pp.scrollIntoView({
+             block: "start",
+             behavior: "smooth"
+           })
+ ... (137 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/346.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/346.js#L4-L6)

```diff
-   54113: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
+   44598: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       LegacyShaderPackCategory: () => Lp
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L8-L11` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/346.js#L8-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/346.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "bakedVertexAnimation",
-       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     var Zp = gp(64),
+       Tp = gp(1954),
+       zp = gp(1521),
+       Op = gp(106),
+       Dp = gp(9287),
+       ap = gp(1064),
+       Bp = gp(5604),
+       Ip = gp(9314),
+       lp = gp(9303),
+       bp = gp(5617),
+       jp = gp(9309),
+       qp = gp(5626),
+       Cp = gp(9224),
+       ip = gp(9338),
+       Up = gp(43462),
+       rp = gp(9278),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L13-L14` → after: `L33-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/346.js#L33-L41) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/346.js#L13-L14)

```diff
-       name: rx,
-       shader: vx
+       none: "settings.shader_pack_preset.none",
+       low: "settings.shader_pack_preset.low",
+       high: "settings.shader_pack_preset.high",
+       ultra: "settings.shader_pack_preset.ultra",
+       custom: "settings.shader_pack_preset.custom"
+     };
+ 
+     function Jp(pp) {
+       return null !== pp && void 0 === pp.preset ? pp : null
```

#### 4. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L16-L395` → after: `L43-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L43-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/346.js#L43-L204) · [Before (L16-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/346.js#L16-L395)

```diff
-   },
-   54070: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "bakedVertexAnimationDeclaration",
-       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54064: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
- ... (364 more removed lines; see GitHub link above)
+ 
+     function Lp(pp) {
+       var op;
+       let {
+         setApplySettingsCallback: gp
+       } = pp;
+       const {
+         t: Lp
+       } = (0, zp.D)(), kp = (0, dp.c)(), [Mp, np] = (0, Zp.useState)(null), [Xp, mp] = (0, Zp.useState)(null), [Wp, cp] = (0, Zp.useState)(null), [Gp, wp] = (0, Zp.useState)(null), [Pp] = (0, Zp.useState)(ap.m), [Hp, Yp] = (0, Zp.useState)(!1), [xp, Qp] = (0, Zp.useState)(!0), [E … [truncated]
+         loading: Kp,
+         error: Np,
+         setError: po,
+         onFiles: oo
+       } = (0, rp.f)((async pp => {
+         const op = await (0, Dp.loadPageShaderPackCompiler)();
+         if (!op) return void po(Lp("shaderPack:compilerUnavailable"));
+ ... (146 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/347.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/347.js#L4-L6)

```diff
-   54047: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
+   44611: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       LegacyLobbyManageView: () => Jp
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L8-L12` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/347.js#L8-L26) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/347.js#L8-L12)

```diff
-     var Kx = Hx(41401);
-     Hx(54035), Hx(54039);
-     const rx = "defaultUboDeclaration",
-       vx = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     var Zp = gp(64),
+       Tp = gp(1981),
+       zp = gp(41785),
+       Op = gp(4260),
+       Dp = gp(4264),
+       ap = gp(43498),
+       Bp = gp(1396),
+       Ip = gp.n(Bp),
+       lp = gp(1521),
+       bp = gp(1875),
+       jp = gp(1962),
+       qp = gp(5366),
+       Cp = gp(4904),
+       ip = gp(43506);
+     var Up = gp(43510),
+       rp = gp(43530),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L14-L15` → after: `L28-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L28-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/347.js#L28-L87) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/347.js#L14-L15)

```diff
-       name: rx,
-       shader: vx
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
+         },
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
+         },
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
+         },
+         leaderboard: {
+           icon: "trophy",
+           title: "lobbyManage:leaderboard"
+         }
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L17-L28` → after: `L89-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L89-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/347.js#L89-L236) · [Before (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/347.js#L17-L28)

```diff
-   },
-   54081: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "mainUVVaryingDeclaration",
-       vx = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function yp(pp) {
+       var op;
+       const {
+         t: gp
+       } = (0, lp.D)(), {
+         pages: zp,
+         landing: Op
+       } = pp, Dp = (0, Zp.useRef)(null), ap = (0, Zp.useRef)(null), Bp = (0, Zp.useRef)(null), bp = (0, Zp.useRef)(new Map), [jp, Up] = (0, Zp.useState)(null), rp = (0, Zp.useRef)(jp), dp = (0, Zp.useRef)(0), [yp, sp] = (0, Zp.useState)(zp[0]), Jp = null !== jp && void 0 !== jp ? … [truncated]
+         const op = (0, Vp.b)((0, Vp.e)(pp.manage.state.rules, (pp => pp.value)));
+         return Math.max(1, Math.ceil(op.length / Rp))
+       })), np = kp.flatMap((pp => "rules" === pp ? Array(Mp).fill(pp) : [pp])), Xp = (0, ip.c)(1, np.length), mp = np.slice(0, Xp), Wp = new Set(mp), cp = Xp < np.length, Gp = cp ? mp.filter((pp => "rules" === pp)).length * Rp : 1 / 0, wp = (0, Zp.useRef)(pp.focusRequest);
+       wp.current = pp.focusRequest;
+       const Pp = pp => {
+           rp.current = pp, Up(pp)
+         },
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L30-L41` → after: `L238-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L238-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/347.js#L238-L243) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/347.js#L30-L41)

```diff
-   },
-   54039: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "meshUboDeclaration",
-       vx = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function sp(pp) {
+       return void 0 === (null === pp || void 0 === pp ? void 0 : pp.page) ? null : {
+         page: pp.page,
+         seq: pp.seq
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L43-L231` → after: `L245-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L245-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/347.js#L245-L275) · [Before (L43-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/347.js#L43-L231)

```diff
-   },
-   54035: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "sceneUboDeclaration",
-       vx = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54140: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
- ... (173 more removed lines; see GitHub link above)
+ 
+     function Jp(pp) {
+       let {
+         leaderboard: op
+       } = pp;
+       const gp = (0, ap.b)(),
+         Bp = (0, Dp.k)((0, zp.c)()),
+         Ip = (0, Op.n)(),
+         [lp, bp] = (0, Zp.useState)((() => sp(Ip))),
+         [jp, qp] = (0, Zp.useState)(null);
+       return (0, Zp.useEffect)((() => {
+         null === Ip && (0, Tp.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
+         })
+       }), []), (0, Zp.useEffect)((() => {
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/348.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/348.js#L4-L6)

```diff
-   54171: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
+   54241: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => Zp
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L13-L145` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/348.js#L9-L63) · [Before (L13-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/348.js#L13-L145)

```diff
-       name: rx,
-       shader: vx
-     }
-   },
-   54158: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragmentDeclaration",
-       vx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
- ... (117 more removed lines; see GitHub link above)
+       welcome: gp.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: gp.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: gp.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: gp.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: gp.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: gp.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: gp.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: gp.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: gp.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: gp.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: gp.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: gp.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: gp.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: gp.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: gp.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+       blocks_placed_10000: gp.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L4-L6)

```diff
-   54171: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
+   54597: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => Ko
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L8-L14` → after: `L8-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L8-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L8-L70) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragment",
-       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zp = gp(54599),
+       Tp = gp(54643),
+       zp = gp(54645),
+       Op = gp(64),
+       Dp = gp(79),
+       ap = gp(54669),
+       Bp = gp(54672),
+       Ip = gp(7392),
+       lp = gp(54674),
+       bp = gp(2552),
+       jp = gp(54680),
+       qp = gp(54693),
+       Cp = gp.n(qp),
+       ip = gp(54654),
+       Up = gp(54661),
+       rp = gp(1962),
+ ... (47 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L16-L27` → after: `L72-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L72-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L72-L115) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L16-L27)

```diff
-   },
-   54158: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragmentDeclaration",
-       vx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function Ep(pp, op) {
+       const gp = [],
+         Zp = [];
+       for (const [, Op] of pp) {
+         const pp = op - Op.lastMoved < Pp;
+         if (gp.push({
+             pos: Op.head,
+             decoration: Jp.c.widget({
+               widget: new Qp(Op.colour, Op.playerName, pp),
+               side: 1
+             })
+           }), Op.anchor !== Op.head) {
+           const pp = Math.min(Op.anchor, Op.head),
+             op = Math.max(Op.anchor, Op.head);
+           Zp.push({
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L29-L32` → after: `L117-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L117-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L117-L153) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L29-L32)

```diff
-   },
-   54185: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
+     const hp = sp.S.define({
+       create: () => ({
+         cursors: new Map,
+         wZ: Jp.c.none
+       }),
+       update(pp, op) {
+         let gp = pp.cursors,
+           Zp = !1;
+         if (op.docChanged) {
+           const pp = new Map;
+           for (const [Zp, Tp] of gp) pp.set(Zp, {
+             ...Tp,
+             anchor: op.changes.mapPos(Tp.anchor, 1),
+             head: op.changes.mapPos(Tp.head, 1)
+           });
+           gp = pp, Zp = !0
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L34-L40` → after: `L155-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L155-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L155-L175) · [Before (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L34-L40)

```diff
-     var Kx = Hx(41401);
-     const rx = "fogFragment",
-       vx = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     const tp = sp.O.define(),
+       ep = Jp.c.mark({
+         class: "CodeInsertFlash"
+       }),
+       fp = sp.S.define({
+         create: () => Jp.c.none,
+         update(pp, op) {
+           let gp = pp.map(op.changes);
+           for (const Zp of op.effects) Zp.is(tp) && (gp = Zp.value ? Jp.c.set(ep.range(Zp.value.from, Zp.value.to)) : Jp.c.none);
+           return gp
+         },
+         provide: pp => Jp.h.wZ.from(pp)
+       }),
+       Kp = sp.S.define({
+         create: () => !1,
+         update: (pp, op) => pp || void 0 !== op.annotation(sp.W.userEvent) && !op.annotation(sp.W.remote)
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L42-L53` → after: `L177-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L177-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L177-L251) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L42-L53)

```diff
-   },
-   54164: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragmentDeclaration",
-       vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     const oo = 3e4;
+ 
+     function go(pp, op) {
+       const gp = (0, Op.useRef)(null);
+       (0, Op.useEffect)((() => {
+         var pp;
+         (null === (pp = gp.current) || void 0 === pp ? void 0 : pp.path) !== op && (gp.current = null)
+       }), [op]);
+       const Zp = pp => {
+         var Zp;
+         const Tp = gp.current;
+         if (null === pp || void 0 === pp || !pp.dom.isConnected || !Tp || Tp.path !== op) return;
+         gp.current = null;
+         const {
+           Ol: Op
+         } = Tp;
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L55-L66` → after: `L253-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L253-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L253-L309) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L55-L66)

```diff
-   },
-   54055: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zo = gp(5225),
+       To = gp(1521);
+ 
+     function zo(pp, op) {
+       const {
+         t: gp
+       } = (0, To.D)();
+       (0, Rp.f)("CodeEditorInsertText", (Zp => {
+         let {
+           text: Tp,
+           focus: zp
+         } = Zp;
+         const Op = pp.current,
+           Dp = null !== Op && void 0 !== Op && Op.dom.isConnected ? function(pp, op) {
+             if (!po(pp)) return null;
+             const {
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L68-L79` → after: `L311-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L311-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L311-L523) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L68-L79)

```diff
-   },
-   54094: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "logDepthDeclaration",
-       vx = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Oo = gp(54638);
+     const Do = "#e45649",
+       ao = "#383a42",
+       Bo = "#696c77",
+       Io = "#986801",
+       bo = "#e5e5e6",
+       jo = "#fafafa",
+       qo = "#eaeaeb",
+       Co = "#526fff",
+       io = Jp.h.theme({
+         "&": {
+           color: ao,
+           backgroundColor: jo
+         },
+         ".cm-content": {
+           caretColor: Co
+ ... (197 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L81-L92` → after: `L525-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L525-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L525-L589) · [Before (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L81-L92)

```diff
-   },
-   54180: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "logDepthFragment",
-       vx = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function yo(pp, op, gp) {
+       const Zp = gp || "\n",
+         Tp = pp.getSourceFile(op);
+       (null === Tp || void 0 === Tp ? void 0 : Tp.text) !== Zp && (Tp && pp.deleteFile(op), pp.createFile(op, Zp))
+     }
+     const so = new WeakMap;
+ 
+     function Jo(pp, op) {
+       let gp;
+       const Zp = new Map;
+       return Tp => {
+         var zp, Op, Dp;
+         null === (zp = gp) || void 0 === zp || zp.disconnect(), gp = new ko;
+         const ap = gp.whenVisible,
+           Bp = pp.languageService.getCompletionsAtPosition(op, Tp.pos, {}),
+ ... (49 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L111-L118` → after: `L592-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L592-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L592-L795) · [Before (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L111-L118)

```diff
-         name: px,
-         shader: hx
-       },
-       Zx = "skyPixelShader",
-       jx = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
-     Kx.d.ShadersStore[Zx] || (Kx.d.ShadersStore[Zx] = jx);
-     const Yx = [rx.c, vx.e, Bx.e, ox.c, fx.d, cx.b, Tx.b, Px];
-     for (const dx of Yx) Kx.d.IncludesShadersStore[dx.name] || (Kx.d.IncludesShadersStore[dx.name] = dx.shader);
+       position: 80,
+       render(pp) {
+         const op = so.get(pp);
+         if (!op) return null;
+         const gp = document.createElement("span");
+         return gp.className = "cm-completionDetail", gp.textContent = op.knownType.get(op.typeKey) || "\xa0", op.whenVisible(gp, (() => {
+           const pp = op.details();
+           if (pp) {
+             const Zp = Cp().displayPartsToString(pp.displayParts);
+             op.knownType.set(op.typeKey, Zp), gp.textContent = Zp || "\xa0"
+           }
+         })), gp
+       }
+     };
+     class ko {
+       constructor() {
+ ... (188 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L120-L121` → after: `L797-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L797-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/349.js#L797-L1234) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/349.js#L120-L121)

```diff
-       name: Zx,
-       shader: jx
+       indentSize: 4,
+       tabSize: 4,
+       newLineCharacter: "\n",
+       convertTabsToSpaces: !0,
+       insertSpaceAfterCommaDelimiter: !0,
+       insertSpaceAfterSemicolonInForStatements: !0,
+       insertSpaceBeforeAndAfterBinaryOperators: !0,
+       insertSpaceAfterKeywordsInControlFlowStatements: !0,
+       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
+       insertSpaceBeforeFunctionParenthesis: !1,
+       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
+       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
+       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
+       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
+       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
+       insertSpaceAfterTypeAssertion: !1,
+ ... (422 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   54055: (xx, Ex, Hx) => {
+   54599: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6` → after: `L6-L4158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6-L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/350.js#L6-L4158) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/350.js#L6)

```diff
-       c: () => Bx
+       d: () => Wo,
+       f: () => so,
+       i: () => vo,
+       j: () => ap,
+       n: () => co,
+       o: () => Bp,
+       s: () => qo
+     });
+     var Zp = gp(54601),
+       Tp = gp(54607),
+       zp = gp(54629);
+     class Op {
+       constructor(pp, op, gp, Zp) {
+         this.state = pp, this.pos = op, this.explicit = gp, this.view = Zp, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(pp) {
+ ... (4137 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L11` → after: `L4160-L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4160-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/350.js#L4160-L4170) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/350.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     class Uo extends Op.q {
+       constructor(pp) {
+         super(), this.value = pp
+       }
+       eq(pp) {
+         return this.value == pp.value
+       }
+       toDOM(pp) {
+         return Co(pp, this.value)
+       }
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L13-L14` → after: `L4172-L4705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4172-L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/350.js#L4172-L4705) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/350.js#L13-L14)

```diff
-       name: rx,
-       shader: vx
+       openText: "\u2304",
+       closedText: "\u203a",
+       markerDOM: null,
+       domEventHandlers: {},
+       foldingChanged: () => !1
+     };
+     class Vo extends Op.l {
+       constructor(pp, op) {
+         super(), this.config = pp, this.open = op
+       }
+       eq(pp) {
+         return this.config == pp.config && this.open == pp.open
+       }
+       toDOM(pp) {
+         if (this.config.markerDOM) return this.config.markerDOM(this.open);
+         let op = document.createElement("span");
+ ... (518 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17-L19` → after: `L5227-L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5227-L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/350.js#L5227-L5394) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/350.js#L17-L19)

```diff
-   64884: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       rgbdDecodePixelShader: () => fx
+   54654: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Np,
+       i: () => Up,
+       l: () => po
+     });
+     var Zp = gp(54607),
+       Tp = gp(54601),
+       zp = gp(54620);
+     const Op = "function" == typeof String.prototype.normalize ? pp => pp.normalize("NFKD") : pp => pp;
+     class Dp {
+       constructor(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp.length,
+           Tp = arguments.length > 4 ? arguments[4] : void 0,
+           zp = arguments.length > 5 ? arguments[5] : void 0;
+ ... (152 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L29-L30` → after: `L5397-L17227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5397-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/350.js#L5397-L17227) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/350.js#L29-L30)

```diff
-       name: vx,
-       shader: Bx
+         highlightWordAroundCursor: !1,
+         minSelectionLength: 1,
+         maxMatches: 100,
+         wholeWords: !1
+       },
+       ip = Tp.t.define({
+         combine: pp => (0, Tp.gb)(pp, Cp, {
+           highlightWordAroundCursor: (pp, op) => pp || op,
+           minSelectionLength: Math.min,
+           maxMatches: Math.min
+         })
+       });
+ 
+     function Up(pp) {
+       let op = [Sp, vp];
+       return pp && op.push(ip.of(pp)), op
+ ... (11815 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/351.js#L4)

```diff
-   54055: (xx, Ex, Hx) => {
+   54601: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L6` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/351.js#L6-L28) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/351.js#L6)

```diff
-       c: () => Bx
+       e: () => vo,
+       i: () => Mp,
+       ChangeSet: () => np,
+       k: () => no,
+       n: () => Hp,
+       q: () => co,
+       t: () => Qp,
+       x: () => kp,
+       z: () => zo,
+       G: () => xo,
+       C: () => Qo,
+       K: () => wo,
+       O: () => Fo,
+       S: () => Np,
+       V: () => Cp,
+       W: () => Ao,
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L14` → after: `L30-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L30-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/351.js#L30-L1087) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/351.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     let Zp = [],
+       Tp = [];
+ 
+     function zp(pp) {
+       if (pp < 768) return !1;
+       for (let op = 0, gp = Zp.length;;) {
+         let zp = op + gp >> 1;
+         if (pp < Zp[zp]) gp = zp;
+         else {
+           if (!(pp >= Tp[zp])) return !0;
+           op = zp + 1
+         }
+         if (op == gp) return !1
+       }
+     }
+ 
+ ... (1042 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L16-L19` → after: `L1089-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/351.js#L1089-L1090) · [Before (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/351.js#L16-L19)

```diff
-   },
-   64906: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       rgbdEncodePixelShader: () => fx
+     const Kp = Qp.define({
+       static: !0
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L21-L27` → after: `L1092-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1092-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/351.js#L1092-L1137) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/351.js#L21-L27)

```diff
-     var Kx = Hx(41401),
-       rx = Hx(54055);
-     const vx = "rgbdEncodePixelShader",
-       Bx = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     Kx.d.ShadersStore[vx] || (Kx.d.ShadersStore[vx] = Bx);
-     const ox = [rx.c];
-     for (const cx of ox) Kx.d.IncludesShadersStore[cx.name] || (Kx.d.IncludesShadersStore[cx.name] = cx.shader);
+     class Np {
+       constructor(pp, op, gp, Zp, Tp) {
+         this.id = pp, this.createF = op, this.updateF = gp, this.compareF = Zp, this.spec = Tp, this.provides = void 0
+       }
+       static define(pp) {
+         let op = new Np(xp++, pp.create, pp.update, pp.compare || ((pp, op) => pp === op), pp);
+         return pp.provide && (op.provides = pp.provide(op)), op
+       }
+       create(pp) {
+         let op = pp.facet(Kp).find((pp => pp.field == this));
+         return ((null === op || void 0 === op ? void 0 : op.create) || this.createF)(pp)
+       }
+       slot(pp) {
+         let op = pp[this.id] >> 1;
+         return {
+           create: pp => (pp.values[op] = this.create(pp), 1),
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L29-L30` → after: `L1139-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1139-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/351.js#L1139-L2145) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/351.js#L29-L30)

```diff
-       name: vx,
-       shader: Bx
+       highest: To(0),
+       high: To(Zo),
+       default: To(go),
+       low: To(oo),
+       lowest: To(po)
+     };
+     class Oo {
+       constructor(pp, op) {
+         this.inner = pp, this.prec = op
+       }
+     }
+     class Do {
+       of(pp) {
+         return new ao(this, pp)
+       }
+       reconfigure(pp) {
+ ... (991 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L66` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/352.js#L4-L7) · [Before (L4-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/352.js#L4-L66)

```diff
-   54113: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "bakedVertexAnimation",
-       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54070: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
- ... (47 more removed lines; see GitHub link above)
+   54691: pp => {
+     function op(pp) {
+       var op = new Error("Cannot find module '" + pp + "'");
+       throw op.code = "MODULE_NOT_FOUND", op
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L69-L82` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/352.js#L11) · [Before (L69-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/352.js#L69-L82)

```diff
-   54083: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertexDeclaration",
-       vx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54124: (xx, Ex, Hx) => {
+   54761: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L86-L106` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/352.js#L16-L20) · [Before (L86-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/352.js#L86-L106)

```diff
-     var Kx = Hx(41401);
-     const rx = "fogVertex",
-       vx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54092: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogVertexDeclaration",
-       vx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
- ... (5 more removed lines; see GitHub link above)
+     const Zp = "Sends one question to the AI",
+       Tp = {
+         title: Zp,
+         "data-asks-ai": !0
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L108` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/352.js#L22) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/352.js#L108)

```diff
-   54075: (xx, Ex, Hx) => {
+   54669: (pp, op, gp) => {
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L112-L119` → after: `L26-L4344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L26-L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/352.js#L26-L4344) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/352.js#L112-L119)

```diff
-     var Kx = Hx(41401);
-     const rx = "instancesDeclaration",
-       vx = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
+     const Zp = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
+ 
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
+ ... (4303 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L121-L131` → after: `L4346-L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4346-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/352.js#L4346-L4349) · [Before (L121-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/352.js#L121-L131)

```diff
-   54100: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "instancesVertex",
-       vx = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+   54737: pp => {
+     function op(pp) {
+       var op = new Error("Cannot find module '" + pp + "'");
+       throw op.code = "MODULE_NOT_FOUND", op
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L134-L172` → after: `L4353-L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4353-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/352.js#L4353-L4360) · [Before (L134-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/352.js#L134-L172)

```diff
-   54129: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "vertexColorMixing",
-       vx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54367: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       colorVertexShader: () => dx
- ... (23 more removed lines; see GitHub link above)
+   54688: () => {},
+   54723: () => {},
+   54708: () => {},
+   54746: () => {},
+   54715: () => {},
+   54711: () => {},
+   54699: () => {},
+   54730: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L30` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/353.js#L4) · [Before (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/353.js#L4-L30)

```diff
-   54118: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertex",
-       vx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54083: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
- ... (11 more removed lines; see GitHub link above)
+   54674: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L34-L67` → after: `L8-L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/353.js#L8-L6410) · [Before (L34-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/353.js#L34-L67)

```diff
-     var Kx = Hx(41401);
-     const rx = "fogVertex",
-       vx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54092: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogVertexDeclaration",
-       vx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
- ... (18 more removed lines; see GitHub link above)
+     const Zp = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (6387 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L69` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/353.js#L6412) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/353.js#L69)

```diff
-   54131: (xx, Ex, Hx) => {
+   54672: (pp, op, gp) => {
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L71-L84` → after: `L6414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/353.js#L6414) · [Before (L71-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/353.js#L71-L84)

```diff
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "logDepthVertex",
-       vx = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   66687: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       particlesVertexShader: () => Px
+       b: () => Zp
```

#### 5. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L86-L101` → after: `L6416-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6416-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/353.js#L6416-L7378) · [Before (L86-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/353.js#L86-L101)

```diff
-     var Kx = Hx(41401),
-       rx = Hx(54083),
-       vx = Hx(54092),
-       Bx = Hx(54094),
-       ox = Hx(54118),
-       fx = Hx(54124),
-       cx = Hx(54131);
-     const Tx = "particlesVertexShader",
-       px = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
-     Kx.d.ShadersStore[Tx] || (Kx.d.ShadersStore[Tx] = px);
-     const hx = [rx.b, vx.c, Bx.e, ox.e, fx.d, cx.d];
-     for (const Zx of hx) Kx.d.IncludesShadersStore[Zx.name] || (Kx.d.IncludesShadersStore[Zx.name] = Zx.shader);
-     const Px = {
-       name: Tx,
-       shader: px
-     }
+     const Zp = String.raw`import type {
+ 	GameApi,
+ 	Console,
+ 	EntityId,
+ 	Pos,
+ 	LifeformId,
+ 	PlayerId,
+ 	PlayerDbId,
+ 	LifeformBodyPart,
+ 	PlayerAttemptDamageOtherPlayerOpts,
+ 	HittingSoundOverride,
+ 	DamageCause,
+ 	ItemName,
+ 	EnchantmentAttributes,
+ 	EnchantmentPerk,
+ 	EnchantmentTier,
+ ... (947 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/354.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   54118: (xx, Ex, Hx) => {
+   54680: (pp, op, gp) => {
+     function Zp() {
+       return Zp = Object.assign ? Object.assign.bind() : function(pp) {
+         for (var op = 1; op < arguments.length; op++) {
+           var gp = arguments[op];
+           for (var Zp in gp)({}).hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
+         }
+         return pp
+       }, Zp.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/354.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/354.js#L6)

```diff
-       e: () => Bx
+       e: () => bp,
+       h: () => Dp
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L100` → after: `L18-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L18-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/354.js#L18-L229) · [Before (L8-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/354.js#L8-L100)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertex",
-       vx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54083: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertexDeclaration",
-       vx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
- ... (77 more removed lines; see GitHub link above)
+     var Tp = !1;
+     try {
+       Tp = "undefined" !== typeof localStorage
+     } catch (qp) {}
+     var zp = "undefined" !== typeof process,
+       Op = Tp && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || zp && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(pp) {
+         return ""
+       };
+ ... (196 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L73` → after: `L4-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/355.js#L4-L125586) · [Before (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/355.js#L4-L73)

```diff
-   54171: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragment",
-       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54158: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
- ... (54 more removed lines; see GitHub link above)
+   54693: (pp, op, gp) => {
+     var Zp = "/index.js",
+       Tp = {};
+     (pp => {
+       var op = Object.defineProperty,
+         Tp = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (pp, gp) => {
+           for (var Zp in gp) op(pp, Zp, {
+             get: gp[Zp],
+             enumerable: !0
+           })
+         }),
+         zp = {};
+       Tp(zp, {
+         ANONYMOUS: () => E9,
+         AccessFlags: () => Bz,
+         AssertionLevel: () => Sg,
+ ... (125567 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4-L390` → after: `L4-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/356.js#L4-L79) · [Before (L4-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/356.js#L4-L390)

```diff
-   54271: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "bakedVertexAnimation",
-       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54225: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
- ... (371 more removed lines; see GitHub link above)
+   54972: (pp, op, gp) => {
+     gp.d(op, {
+       collectImportedWorldCodePluginNames: () => Bp
+     });
+     var Zp = gp(4234),
+       Tp = gp(41674),
+       zp = gp(54693),
+       Op = gp.n(zp);
+ 
+     function Dp(pp) {
+       return Op().isImportDeclaration(pp) && Op().isStringLiteral(pp.moduleSpecifier) && function(pp) {
+         const op = pp.importClause;
+         if (!op) return !0;
+         if (op.isTypeOnly) return !1;
+         const gp = op.namedBindings;
+         return !(gp && !Op().isNamespaceImport(gp)) || !!op.name || gp.elements.some((pp => !pp.isTypeOnly))
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L176` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/357.js#L4-L6) · [Before (L4-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/357.js#L4-L176)

```diff
-   54323: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragment",
-       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54316: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
- ... (157 more removed lines; see GitHub link above)
+   54764: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => Sp
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L178-L184` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/357.js#L8-L21) · [Before (L178-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/357.js#L178-L184)

```diff
-     var Kx = Hx(41401);
-     const rx = "objectIdFunctions",
-       vx = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zp = gp(64),
+       Tp = gp(7369),
+       zp = gp(2279),
+       Op = gp(1396),
+       Dp = gp.n(Op),
+       ap = gp(1954),
+       Bp = gp(1521),
+       Ip = gp(7337),
+       lp = gp(7354),
+       bp = gp(7360),
+       jp = gp(1620);
+ 
+     function qp(pp) {
+       return pp.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L186-L198` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/357.js#L23-L27) · [Before (L186-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/357.js#L186-L198)

```diff
-   },
-   54302: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     Hx(54299);
-     const rx = "prePassDeclaration",
-       vx = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     Ip.d.registerLanguage("javascript", lp.e), Ip.d.registerLanguage("typescript", bp.b);
+ 
+     function Cp(pp, op) {
+       const gp = qp(pp).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${op}" title="${gp}" aria-label="${gp}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L200-L211` → after: `L29-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L29-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/357.js#L29-L46) · [Before (L200-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/357.js#L200-L211)

```diff
-   },
-   54198: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "sceneUboDeclaration",
-       vx = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function ip(pp, op) {
+       const gp = [],
+         Zp = pp.toLowerCase(),
+         Tp = op.toLowerCase();
+       let zp = 0;
+       for (; zp < pp.length;) {
+         const Op = Zp.indexOf(Tp, zp);
+         if (-1 === Op) {
+           gp.push(pp.slice(zp));
+           break
+         }
+         Op > zp && gp.push(pp.slice(zp, Op)), gp.push((0, jp.jsx)("mark", {
+           className: "DocsHighlight",
+           children: pp.slice(Op, Op + op.length)
+         }, Op)), zp = Op + op.length
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L213-L238` → after: `L48-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L48-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/357.js#L48-L70) · [Before (L213-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/357.js#L213-L238)

```diff
-   },
-   54294: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       defaultPixelShaderWGSL: () => wE
-     });
-     var Kx = Hx(41401),
-       rx = Hx(54198),
-       vx = Hx(54201),
-       Bx = Hx(54207),
-       ox = Hx(54299),
-       fx = Hx(54302);
-     const cx = "oitDeclaration",
-       Tx = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[cx] || (Kx.d.IncludesShadersStoreWGSL[cx] = Tx);
-     const px = {
-       name: cx,
- ... (10 more removed lines; see GitHub link above)
+     var Up = gp(1875),
+       rp = gp(1847),
+       dp = gp(37784),
+       Vp = gp(37793);
+     const vp = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L240-L376` → after: `L72-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L72-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/357.js#L72-L423) · [Before (L240-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/357.js#L240-L376)

```diff
-       Sx = "ltcHelperFunctions",
-       dx = "fn LTCUv(N: vec3f,V: vec3f,roughness: f32)->vec2f {var LUTSIZE: f32=64.0;var LUTSCALE: f32=( LUTSIZE-1.0 )/LUTSIZE;var LUTBIAS:f32=0.5/LUTSIZE;var dotNV:f32=saturate( dot( N,V ) );var uv:vec2f=vec2f( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+LUTBIAS;return uv;}\nfn … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[Sx] || (Kx.d.IncludesShadersStoreWGSL[Sx] = dx);
-     const Gx = {
-         name: Sx,
-         shader: dx
-       },
-       ux = "clusteredLightingFunctions",
-       ax = "struct ClusteredLight {vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\nvLightDirection: vec4f,\nvLightFalloff: vec4f,}\nfn getClusteredLight(lightDataTexture: texture_2d<f32>,index: u32)->ClusteredLight {return ClusteredLight(\ntextureLoad(lightData … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[ux] || (Kx.d.IncludesShadersStoreWGSL[ux] = ax);
-     const Rx = {
-         name: ux,
-         shader: ax
-       },
-       tx = "clusteredLightingCompute",
-       Ax = "#if defined(CLUSTLIGHT{X}) && defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\nfn computeClusteredLighting{X}(\nlightDataTexture: texture_2d<f32>,\nviewDirectionW: vec3f,\nvNormal: vec3f,\nlightData: vec4f,\nsliceRange: vec2u,\nglossiness: f32\n)->lightingInfo {var re … [truncated]
- ... (121 more removed lines; see GitHub link above)
+       Sp = (0, Zp.memo)((function(pp) {
+         var op, gp, Op, lp, bp, Sp, Rp;
+         let {
+           popOutDocs: Fp,
+           hideDocs: Ap,
+           tutorialEnabled: yp
+         } = pp;
+         const [sp, Jp] = (0, Zp.useState)(Tp.b[0].id), Lp = (0, Zp.useRef)(null), kp = (0, Zp.useRef)(null), [Mp, np] = (0, Zp.useState)(""), [Xp, mp] = (0, Zp.useState)(0), [Wp, cp] = (0, Zp.useState)(null), [Gp, wp] = (0, Zp.useState)(!1), [Pp, Hp] = (0, Zp.useState)(160), Yp = … [truncated]
+         (0, Zp.useEffect)((() => {
+           tp && Mp.length > 0 && (np(""), hp((pp => pp + 1)))
+         }), [tp, Mp]);
+         const ep = Mp.length > 0,
+           fp = (0, Zp.useMemo)((() => function(pp) {
+             if (!pp) return [];
+             const op = pp.toLowerCase(),
+               gp = [];
+ ... (336 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/358.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/358.js#L4-L6)

```diff
-   54323: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
+   54964: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       openSeasonPassRewardsCreditedPopup: () => Op
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L8-L192` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/358.js#L8-L36) · [Before (L8-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/358.js#L8-L192)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragment",
-       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54316: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragmentDeclaration",
-       vx = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
- ... (169 more removed lines; see GitHub link above)
+     var Zp = gp(1840),
+       Tp = gp(1844),
+       zp = gp(1620);
+ 
+     function Op(pp) {
+       Zp.NotificationProvider.showCustomPopup({
+         body: op => (0, zp.jsx)(Tp.i, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: op
+           },
+           children: (0, zp.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L4)

```diff
-   54323: (xx, Ex, Hx) => {
+   54976: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L6)

```diff
-       c: () => Bx
+       ensureLocalBloxdTypes: () => Up
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L8-L14` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L8-L20) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragment",
-       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zp = gp(7392),
+       Tp = gp(54674),
+       zp = gp(54672),
+       Op = gp(41666),
+       Dp = gp(41674),
+       ap = gp(41682);
+     const Bp = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function Ip(pp) {
+       return pp.replace(/^\//, "")
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L16-L27` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L22-L24) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L16-L27)

```diff
-   },
-   54316: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragmentDeclaration",
-       vx = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function lp(pp) {
+       return Ip((0, Dp.s)(pp.name, "")).replace(/\/$/, "")
```

#### 5. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L29-L40` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L26-L28) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L29-L40)

```diff
-   },
-   54339: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragment",
-       vx = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function bp(pp) {
+       return pp.typesVfsPath.slice(pp.typesVfsPath.lastIndexOf("/") + 1)
```

#### 6. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L42-L53` → after: `L30-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L30-L35) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L42-L53)

```diff
-   },
-   54319: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragmentDeclaration",
-       vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function jp(pp) {
+       return JSON.stringify({
+         name: pp.specifier,
+         types: bp(pp)
+       }, null, "\t") + "\n"
```

#### 7. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L55-L66` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L37-L44) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L55-L66)

```diff
-   },
-   54214: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     async function qp(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const gp = [];
+       for await (const [Zp, Tp] of pp.entries()) {
+         const pp = op ? `${op}/${Zp}` : Zp;
+         "directory" !== Tp.kind ? gp.push(pp) : gp.push(...await qp(Tp, pp))
+       }
+       return gp
```

#### 8. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L68-L79` → after: `L46-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L46-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L46-L67) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L68-L79)

```diff
-   },
-   54252: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "logDepthDeclaration",
-       vx = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     async function Cp(pp, op, gp) {
+       const Zp = lp(op),
+         Tp = await (0, ap.g)(pp, Zp);
+       if (!Tp) return;
+       const zp = new Set([bp(op), "package.json"]);
+       if (gp)
+         for (const ap of Object.keys(op.files)) zp.add(ap);
+       const Op = await qp(Tp),
+         Dp = new Set;
+       for (const lp of Op) {
+         if (zp.has(lp)) continue;
+         await (0, ap.w)(pp, `${Zp}/${lp}`);
+         const op = lp.split("/");
+         for (let pp = 1; pp < op.length; pp++) Dp.add(op.slice(0, pp).join("/"))
+       }
+       const Bp = [...Dp].sort(((pp, op) => op.split("/").length - pp.split("/").length));
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L81-L92` → after: `L69-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L69-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L69-L94) · [Before (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L81-L92)

```diff
-   },
-   54332: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "logDepthFragment",
-       vx = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function ip(pp) {
+       const op = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const Zp of Object.values(Op.c)) op[Zp.specifier] = [`.${Zp.typesVfsPath}`];
+       const gp = [];
+       for (const Zp of pp)
+         for (const pp of Object.keys(Zp.files)) gp.push(Ip((0, Dp.s)(Zp.name, pp)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L94-L121` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/359.js#L96-L107) · [Before (L94-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/359.js#L94-L121)

```diff
-   },
-   66719: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       skyPixelShaderWGSL: () => Sx
-     });
-     var Kx = Hx(41401),
-       rx = Hx(54316),
-       vx = Hx(54252),
-       Bx = Hx(54319),
-       ox = Hx(54214),
-       fx = Hx(54323),
-       cx = Hx(54332),
-       Tx = Hx(54339);
-     const px = "imageProcessingCompatibility",
-       hx = "#ifdef IMAGEPROCESSINGPOSTPROCESS\nfragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb, vec3f(2.2)),fragmentOutputs.color.a);\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[px] || (Kx.d.IncludesShadersStoreWGSL[px] = hx);
- ... (12 more removed lines; see GitHub link above)
+     async function Up(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const gp = new Set(op.map((pp => pp.name))),
+         bp = Object.values(Op.c).flatMap((op => {
+           const Zp = Ip(op.typesVfsPath),
+             Tp = `${lp(op)}/package.json`;
+           return [...gp.has(op.name) ? Object.entries(op.files).map((gp => {
+             let [Zp, Tp] = gp;
+             return (0, ap.E)(pp, Ip((0, Dp.s)(op.name, Zp)), Tp)
+           })) : [], (0, ap.E)(pp, Zp, op.types), (0, ap.E)(pp, Tp, jp(op))]
+         }));
+       await Promise.all([(0, ap.E)(pp, "node_modules/@bloxd/index.d.ts", Zp.default), (0, ap.E)(pp, "node_modules/@bloxd/globals.d.ts", zp.b), (0, ap.E)(pp, "node_modules/@bloxd/lib.d.ts", Tp.d), (0, ap.E)(pp, "node_modules/@bloxd/package.json", Bp), (0, ap.E)(pp, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/360.js#L4)

```diff
-   54214: (xx, Ex, Hx) => {
+   55154: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L14` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/360.js#L8-L16) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/360.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zp = gp(42311),
+       Tp = gp(42337),
+       zp = gp(42304),
+       Op = gp(42319),
+       Dp = gp(42390);
+     class ap {
+       constructor(pp, op, gp, Zp) {
+         this.name = pp, this.worldAxisForNormal = op, this.worldAxisForFileX = gp, this.worldAxisForFileY = Zp
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L17-L19` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/360.js#L147-L149) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/360.js#L17-L19)

```diff
-   64882: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       rgbdDecodePixelShaderWGSL: () => fx
+   55146: (pp, op, gp) => {
+     gp.d(op, {
+       DDSTools: () => qp
```

#### 4. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L21-L30` → after: `L151-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L151-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/360.js#L151-L159) · [Before (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/360.js#L21-L30)

```diff
-     var Kx = Hx(41401),
-       rx = Hx(54214);
-     const vx = "rgbdDecodePixelShader",
-       Bx = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     Kx.d.ShadersStoreWGSL[vx] || (Kx.d.ShadersStoreWGSL[vx] = Bx);
-     const ox = [rx.b];
-     for (const cx of ox) Kx.d.IncludesShadersStoreWGSL[cx.name] || (Kx.d.IncludesShadersStoreWGSL[cx.name] = cx.shader);
-     const fx = {
-       name: vx,
-       shader: Bx
+     var Zp = gp(42337),
+       Tp = gp(42162),
+       zp = gp(55154),
+       Op = gp(42419);
+     const Dp = 131072,
+       ap = 131072;
+ 
+     function Bp(pp) {
+       return pp.charCodeAt(0) + (pp.charCodeAt(1) << 8) + (pp.charCodeAt(2) << 16) + (pp.charCodeAt(3) << 24)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/361.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/361.js#L2)

```diff
- export const ids = [361];
+ export const ids = [360, 361];
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/361.js#L4-L43) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/361.js#L4)

```diff
-   54214: (xx, Ex, Hx) => {
+   55168: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       _DDSTextureLoader: () => zp
+     });
+     var Zp = gp(42304),
+       Tp = gp(55146);
+     class zp {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(pp, op, gp, zp) {
+         const Op = op.kU();
+         let Dp, ap = !1,
+           Bp = 1e3;
+         if (Array.isArray(pp))
+           for (let Zp = 0; Zp < pp.length; Zp++) {
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L14` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/361.js#L47-L55) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/361.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "helperFunctions",
-       vx = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zp = gp(42311),
+       Tp = gp(42337),
+       zp = gp(42304),
+       Op = gp(42319),
+       Dp = gp(42390);
+     class ap {
+       constructor(pp, op, gp, Zp) {
+         this.name = pp, this.worldAxisForNormal = op, this.worldAxisForFileX = gp, this.worldAxisForFileY = Zp
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L17-L19` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/361.js#L186-L188) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/361.js#L17-L19)

```diff
-   64912: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       rgbdEncodePixelShaderWGSL: () => fx
+   55146: (pp, op, gp) => {
+     gp.d(op, {
+       DDSTools: () => qp
```

#### 5. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L21-L30` → after: `L190-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L190-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/361.js#L190-L198) · [Before (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/361.js#L21-L30)

```diff
-     var Kx = Hx(41401),
-       rx = Hx(54214);
-     const vx = "rgbdEncodePixelShader",
-       Bx = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     Kx.d.ShadersStoreWGSL[vx] || (Kx.d.ShadersStoreWGSL[vx] = Bx);
-     const ox = [rx.b];
-     for (const cx of ox) Kx.d.IncludesShadersStoreWGSL[cx.name] || (Kx.d.IncludesShadersStoreWGSL[cx.name] = cx.shader);
-     const fx = {
-       name: vx,
-       shader: Bx
+     var Zp = gp(42337),
+       Tp = gp(42162),
+       zp = gp(55154),
+       Op = gp(42419);
+     const Dp = 131072,
+       ap = 131072;
+ 
+     function Bp(pp) {
+       return pp.charCodeAt(0) + (pp.charCodeAt(1) << 8) + (pp.charCodeAt(2) << 16) + (pp.charCodeAt(3) << 24)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L4-L6)

```diff
-   54271: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
+   55183: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       _ENVTextureLoader: () => po
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8-L14` → after: `L8-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L8-L565) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "bakedVertexAnimation",
-       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zp = gp(42247),
+       Tp = gp(42311),
+       zp = gp(42337),
+       Op = gp(42304),
+       Dp = gp(42136),
+       ap = gp(42350),
+       Bp = (gp(42432), gp(42356)),
+       Ip = gp(42451),
+       lp = gp(42143),
+       bp = gp(42153),
+       jp = gp(42358),
+       qp = gp(42378),
+       Cp = gp(42347),
+       ip = gp(42199),
+       Up = gp(55185);
+     let rp = (() => {
+ ... (542 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16-L27` → after: `L567-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L567-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L567-L896) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L16-L27)

```diff
-   },
-   54225: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "bakedVertexAnimationDeclaration",
-       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var vp = gp(42162),
+       Sp = gp(44493),
+       Rp = gp(42488),
+       Fp = gp(42472),
+       Ap = gp(42505),
+       yp = gp(42328),
+       sp = gp(42197),
+       Jp = gp(42553);
+     class Lp {
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(pp) {
+         this._renderList !== pp && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), pp && (this._unObserveRenderList = (0, yp.f)(pp, this._renderListHasChanged)), this._renderList = pp)
+       }
+       get disableImageProcessing() {
+ ... (314 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L29-L40` → after: `L898-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L898-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L898-L1297) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L29-L40)

```diff
-   },
-   54222: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "bonesDeclaration",
-       vx = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     Lp.REFRESHRATE_RENDER_ONCE = 0, Lp.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Lp.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var kp = gp(42190);
+     class Mp extends Sp.d {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(pp) {
+         this._objectRenderer.renderListPredicate = pp
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(pp) {
+         this._objectRenderer.renderList = pp
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42-L53` → after: `L1299-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1299-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1299-L1317) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L42-L53)

```diff
-   },
-   54264: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "bonesVertex",
-       vx = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     Mp.REFRESHRATE_RENDER_ONCE = Lp.REFRESHRATE_RENDER_ONCE, Mp.REFRESHRATE_RENDER_ONEVERYFRAME = Lp.REFRESHRATE_RENDER_ONEVERYFRAME, Mp.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = Lp.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
+     Object.getOwnPropertyDescriptor(Mp.prototype, "noPrePassRenderer") || Object.defineProperty(Mp.prototype, "noPrePassRenderer", (0, kp.d)("RenderTargetTexture", "noPrePassRenderer"));
+     var np = gp(42145);
+     class Xp extends Up.f {
+       _gatherImports(pp, op) {
+         pp ? (this._webGPUReady = !0, op.push(Promise.all([gp.e(402).then((() => gp(66126)))]))) : op.push(Promise.all([gp.e(403).then((() => gp(66128)))])), super._gatherImports(pp, op)
+       }
+       constructor(pp) {
+         let op = arguments.length > 2 ? arguments[2] : void 0;
+         const gp = {
+           name: pp,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || np.c.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: Xp.FragmentUrl,
+           ...op
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L55-L66` → after: `L1319-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1319-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1319-L1358) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L55-L66)

```diff
-   },
-   54274: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertex",
-       vx = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     Xp.FragmentUrl = "pass";
+     class mp extends Up.f {
+       _gatherImports(pp, op) {
+         pp ? (this._webGPUReady = !0, op.push(Promise.all([gp.e(404).then((() => gp(66136)))]))) : op.push(Promise.all([gp.e(405).then((() => gp(66143)))])), super._gatherImports(pp, op)
+       }
+       constructor(pp) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: pp,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || np.c.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: mp.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L68-L79` → after: `L1360-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1360-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1360-L1430) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L68-L79)

```diff
-   },
-   54239: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertexDeclaration",
-       vx = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     mp.FragmentUrl = "passCube";
+     (() => {
+       var pp;
+       let op, gp = rp,
+         Zp = [];
+       pp = class extends gp {
+         get face() {
+           return this._effectWrapper.face
+         }
+         set face(pp) {
+           this._effectWrapper.face = pp
+         }
+         getClassName() {
+           return "PassCubePostProcess"
+         }
+         constructor(pp, op) {
+ ... (55 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L81-L92` → after: `L1432-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1432-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1432-L1439) · [Before (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L81-L92)

```diff
-   },
-   54277: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogVertex",
-       vx = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function Hp(pp) {
+       if (pp.version > 2) throw new Error(`Unsupported babylon environment map version "${pp.version}". Latest supported version is "2".`);
+       return 2 === pp.version ? pp : pp = {
+         ...pp,
+         version: 2,
+         imageType: Gp
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L94-L105` → after: `L1441-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1441-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1441-L1454) · [Before (L94-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L94-L105)

```diff
-   },
-   54244: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogVertexDeclaration",
-       vx = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function Yp(pp, op) {
+       const gp = (op = Hp(op)).specular;
+       let Zp = Math.log2(op.width);
+       if (Zp = Math.round(Zp) + 1, gp.mipmaps.length !== 6 * Zp) throw new Error(`Unsupported specular mipmaps number "${gp.mipmaps.length}"`);
+       const Tp = new Array(Zp);
+       for (let zp = 0; zp < Zp; zp++) {
+         Tp[zp] = new Array(6);
+         for (let Zp = 0; Zp < 6; Zp++) {
+           const Op = gp.mipmaps[6 * zp + Zp];
+           Tp[zp][Zp] = new Uint8Array(pp.buffer, pp.byteOffset + op.binaryDataPosition + Op.position, Op.length)
+         }
+       }
+       return Tp
```

#### 10. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L107-L118` → after: `L1456-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1456-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1456-L1665) · [Before (L107-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L107-L118)

```diff
-   },
-   54229: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "instancesDeclaration",
-       vx = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function xp(pp, op) {
+       op = Hp(op);
+       const gp = new Array(6),
+         Zp = op.irradiance?.irradianceTexture;
+       if (Zp) {
+         if (6 !== Zp.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Zp.faces.length}"`);
+         for (let Tp = 0; Tp < 6; Tp++) {
+           const zp = Zp.faces[Tp];
+           gp[Tp] = new Uint8Array(pp.buffer, pp.byteOffset + op.binaryDataPosition + zp.position, zp.length)
+         }
+       }
+       return gp
+     }
+ 
+     function Qp(pp, op, gp) {
+ ... (194 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L121` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1668) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L121)

```diff
-   54256: (xx, Ex, Hx) => {
+   55185: (pp, op, gp) => {
```

#### 12. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L123` → after: `L1670-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1670-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1670-L1671) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L123)

```diff
-       d: () => Bx
+       e: () => Bp,
+       f: () => Ip
```

#### 13. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L125-L128` → after: `L1673-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1673-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1673-L1677) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L125-L128)

```diff
-     var Kx = Hx(41401);
-     const rx = "instancesVertex",
-       vx = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     var Zp = gp(42482),
+       Tp = gp(42586),
+       zp = gp(42143),
+       Op = gp(42153),
+       Dp = gp(42693);
```

#### 14. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L130-L131` → after: `L1679-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1679-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1679-L1731) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L130-L131)

```diff
-       name: rx,
-       shader: vx
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class Bp {
+       constructor(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap;
+         this._fullscreenViewport = new Tp.c(0, 0, 1, 1);
+         const gp = op.positions ?? ap.positions,
+           zp = op.indices ?? ap.indices;
+         this.engine = pp, this._vertexBuffers = {
+           [Zp.i.PositionKind]: new Zp.i(pp, gp, Zp.i.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = pp.createIndexBuffer(zp), this._indexBufferLength = zp.length, this._onContextRestoredObserver = pp.Ugp.add((() => {
+           this._indexBuffer = pp.createIndexBuffer(zp);
+           for (const pp in this._vertexBuffers) {
+             this._vertexBuffers[pp]._rebuild()
+           }
+ ... (37 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L134` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1857) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L134)

```diff
-   54283: (xx, Ex, Hx) => {
+   55154: (pp, op, gp) => {
```

#### 16. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L136` → after: `L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1859) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L136)

```diff
-       e: () => Bx
+       b: () => Bp
```

#### 17. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L138-L144` → after: `L1861-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1861-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L1861-L1869) · [Before (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L138-L144)

```diff
-     var Kx = Hx(41401);
-     const rx = "vertexColorMixing",
-       vx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zp = gp(42311),
+       Tp = gp(42337),
+       zp = gp(42304),
+       Op = gp(42319),
+       Dp = gp(42390);
+     class ap {
+       constructor(pp, op, gp, Zp) {
+         this.name = pp, this.worldAxisForNormal = op, this.worldAxisForFileX = gp, this.worldAxisForFileY = Zp
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L147` → after: `L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L2000) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L147)

```diff
-   54360: (xx, Ex, Hx) => {
+   55187: (pp, op, gp) => {
```

#### 19. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L149` → after: `L2002-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2002-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L2002-L2008) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L149)

```diff
-       colorVertexShaderWGSL: () => dx
+       Dispose: () => rp,
+       DumpData: () => Up,
+       DumpDataAsync: () => ip,
+       DumpFramebuffer: () => Cp,
+       DumpTools: () => dp,
+       EncodeImageAsync: () => qp,
+       RegisterDumpTools: () => vp
```

#### 20. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L151-L167` → after: `L2010-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2010-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L2010-L2134) · [Before (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L151-L167)

```diff
-     var Kx = Hx(41401),
-       rx = Hx(54222),
-       vx = Hx(54225),
-       Bx = Hx(54239),
-       ox = Hx(54244),
-       fx = Hx(54229),
-       cx = Hx(54256),
-       Tx = Hx(54264),
-       px = Hx(54271),
-       hx = Hx(54274),
-       Px = Hx(54277),
-       Zx = Hx(54283);
-     const jx = "colorVertexShader",
-       Yx = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform view: mat4x4f;\n#endif\n#i … [truncated]
-     Kx.d.ShadersStoreWGSL[jx] || (Kx.d.ShadersStoreWGSL[jx] = Yx);
-     const Sx = [rx.d, vx.c, Bx.e, ox.b, fx.d, cx.d, Tx.c, px.d, hx.c, Px.d, Zx.e];
- ... (1 more removed lines; see GitHub link above)
+     var Zp = gp(42356),
+       Tp = gp(55185),
+       zp = gp(42436),
+       Op = gp(42337),
+       Dp = gp(42145),
+       ap = gp(42162),
+       Bp = gp(42413),
+       Ip = gp(42358);
+     let lp = null;
+     async function bp() {
+       return lp || (lp = async function() {
+         const pp = Dp.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
+         pp instanceof OffscreenCanvas && ap.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         const {
+           ThinEngine: op
+         } = await Promise.resolve().then((() => gp(42148)));
+ ... (109 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L169-L170` → after: `L2136-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L2136-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/362.js#L2136-L2146) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/362.js#L169-L170)

```diff
-       name: jx,
-       shader: Yx
+       DumpData: Up,
+       DumpDataAsync: ip,
+       DumpFramebuffer: Cp,
+       Dispose: rp
+     };
+     let Vp = !1;
+ 
+     function vp() {
+       if (Vp) return;
+       Vp = !0;
+       zp.f.DumpData = Up, zp.f.DumpDataAsync = ip, zp.f.DumpFramebuffer = Cp
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/363.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/363.js#L4-L6)

```diff
-   54274: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
+   55163: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       _IESTextureLoader: () => Dp
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/363.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/363.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertex",
-       vx = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zp = gp(42337);
+ 
+     function Tp(pp) {
+       return pp.split(" ").filter((pp => "" !== pp)).map((pp => parseFloat(pp)))
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16-L27` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/363.js#L13-L18) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/363.js#L16-L27)

```diff
-   },
-   54239: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertexDeclaration",
-       vx = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function zp(pp, op, gp) {
+       for (; gp.length !== op;) {
+         const op = Tp(pp.lines[pp.index++]);
+         gp.push(...op)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L29-L40` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/363.js#L20-L44) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/363.js#L29-L40)

```diff
-   },
-   54277: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogVertex",
-       vx = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function Op(pp, op, gp) {
+       let Tp = 0,
+         zp = 0,
+         Op = 0,
+         Dp = 0,
+         ap = 0,
+         Bp = 0;
+       for (let Zp = 0; Zp < pp.numberOfHorizontalAngles - 1; Zp++)
+         if (gp < pp.horizontalAngles[Zp + 1] || Zp === pp.numberOfHorizontalAngles - 2) {
+           zp = Zp, Op = pp.horizontalAngles[Zp], Dp = pp.horizontalAngles[Zp + 1];
+           break
+         } for (let Zp = 0; Zp < pp.numberOfVerticalAngles - 1; Zp++)
+         if (op < pp.verticalAngles[Zp + 1] || Zp === pp.numberOfVerticalAngles - 2) {
+           Tp = Zp, ap = pp.verticalAngles[Zp], Bp = pp.verticalAngles[Zp + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L42-L100` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/363.js#L46-L100) · [Before (L42-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/363.js#L42-L100)

```diff
-   },
-   54244: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogVertexDeclaration",
-       vx = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
-   },
-   54252: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
- ... (43 more removed lines; see GitHub link above)
+     class Dp {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(pp, op, gp) {
+         const Zp = function(pp) {
+           const op = {
+               lines: new TextDecoder("utf-8").decode(pp).split("\n"),
+               index: 0
+             },
+             gp = {
+               version: op.lines[0],
+               candelaValues: [],
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/364.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/364.js#L4-L6)

```diff
-   54274: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
+   55174: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       _BasisTextureLoader: () => rp
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L8-L11` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/364.js#L8-L135) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/364.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertex",
-       vx = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     var Zp, Tp = gp(42436),
+       zp = gp(42162),
+       Op = gp(44493),
+       Dp = gp(42136);
+ 
+     function ap() {
+       const pp = 0,
+         op = 1,
+         gp = 2,
+         Zp = 3,
+         Tp = 6,
+         zp = 8,
+         Op = 9,
+         Dp = 10,
+         ap = 14;
+       let Bp = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L13-L100` → after: `L137-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L137-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/364.js#L137-L284) · [Before (L13-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/364.js#L13-L100)

```diff
-       name: rx,
-       shader: vx
-     }
-   },
-   54239: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneVertexDeclaration",
-       vx = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
-     }
- ... (72 more removed lines; see GitHub link above)
+       JSModuleURL: `${Tp.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${Tp.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let Ip = null,
+       lp = null,
+       bp = 0;
+     const jp = async () => (Ip || (Ip = new Promise(((pp, op) => {
+       lp ? pp(lp) : Tp.f.LoadFileAsync(Tp.f.GetBabylonScriptURL(Bp.WasmModuleURL)).then((gp => {
+         if ("function" !== typeof URL) return op("Basis transcoder requires an environment with a URL constructor");
+         const Zp = URL.createObjectURL(new Blob([`(${ap})()`], {
+           type: "application/javascript"
+         }));
+         lp = new Worker(Zp), async function(pp, op, gp) {
+           return await new Promise(((Zp, zp) => {
+             const Op = op => {
+               "init" === op.data.action ? (pp.removeEventListener("message", Op), Zp(pp)) : "error" === op.data.action && zp(op.data.error || "error initializing worker")
+ ... (132 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/365.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/365.js#L4-L6)

```diff
-   54323: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx
+   55189: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       _HDRTextureLoader: () => Ip
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/365.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/365.js#L8-L14)

```diff
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragment",
-       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+     var Zp = gp(42311);
+     class Tp {
+       static ConvertPanoramaToCubemap(pp, op, gp, Zp) {
+         let Tp, zp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Op = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!pp) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (pp.length != op * gp * 3) {
+           if (pp.length != op * gp * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           Tp = 4
+         } else Tp = 3;
+         return {
+           front: this.CreateCubemapTexture(Zp, this.FACE_FRONT, pp, op, gp, zp, Op, Tp),
+           back: this.CreateCubemapTexture(Zp, this.FACE_BACK, pp, op, gp, zp, Op, Tp),
+           left: this.CreateCubemapTexture(Zp, this.FACE_LEFT, pp, op, gp, zp, Op, Tp),
+           right: this.CreateCubemapTexture(Zp, this.FACE_RIGHT, pp, op, gp, zp, Op, Tp),
+           up: this.CreateCubemapTexture(Zp, this.FACE_UP, pp, op, gp, zp, Op, Tp),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/365.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/365.js#L16-L27)

```diff
-   },
-   54316: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "clipPlaneFragmentDeclaration",
-       vx = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function zp(pp, op, gp, Zp, Tp, zp) {
+       Tp > 0 ? (Tp = function(pp, op) {
+         return op > 1023 ? pp * Math.pow(2, 1023) * Math.pow(2, op - 1023) : op < -1074 ? pp * Math.pow(2, -1074) * Math.pow(2, op + 1074) : pp * Math.pow(2, op)
+       }(1, Tp - 136), pp[zp + 0] = op * Tp, pp[zp + 1] = gp * Tp, pp[zp + 2] = Zp * Tp) : (pp[zp + 0] = 0, pp[zp + 1] = 0, pp[zp + 2] = 0)
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/365.js#L82-L86) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/365.js#L29-L40)

```diff
-   },
-   54339: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragment",
-       vx = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function Op(pp, op) {
+       let gp, Zp = "";
+       for (let Tp = op; Tp < pp.length - op && (gp = String.fromCharCode(pp[Tp]), "\n" != gp); Tp++) Zp += gp;
+       return Zp
```

#### 5. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/365.js#L88-L109) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/365.js#L42-L53)

```diff
-   },
-   54319: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(41401);
-     const rx = "fogFragmentDeclaration",
-       vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
-     const Bx = {
-       name: rx,
-       shader: vx
+ 
+     function Dp(pp) {
+       let op = Op(pp, 0);
+       if ("#" != op[0] || "?" != op[1]) throw "Bad HDR Format.";
+       let gp = !1,
+         Zp = !1,
+         Tp = 0;
+       do {
+         Tp += op.length + 1, op = Op(pp, Tp), "FORMAT=32-bit_rle_rgbe" == op ? Zp = !0 : 0 == op.length && (gp = !0)
+       } while (!gp);
+       if (!Zp) throw "HDR Bad header format, unsupported FORMAT";
+       Tp += op.length + 1, op = Op(pp, Tp);
+       const zp = /^-Y (.*) \+X (.*)$/g.exec(op);
+       if (!zp || zp.length < 3) throw "HDR Bad header format, no size";
+       const Dp = parseInt(zp[2]),
+         ap = parseInt(zp[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L55-L72` → after: `L111-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L111-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/365.js#L111-L171) · [Before (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/365.js#L55-L72)

```diff
-   },
-   54365: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       colorPixelShaderWGSL: () => px
-     });
-     var Kx = Hx(41401),
-       rx = Hx(54316),
-       vx = Hx(54319),
-       Bx = Hx(54323),
-       ox = Hx(54339);
-     const fx = "colorPixelShader",
-       cx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
-     Kx.d.ShadersStoreWGSL[fx] || (Kx.d.ShadersStoreWGSL[fx] = cx);
-     const Tx = [rx.d, vx.d, Bx.c, ox.b];
-     for (const hx of Tx) Kx.d.IncludesShadersStoreWGSL[hx.name] || (Kx.d.IncludesShadersStoreWGSL[hx.name] = hx.shader);
-     const px = {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function ap(pp, op) {
+       return function(pp, op) {
+         let gp = op.height;
+         const Zp = op.width;
+         let Tp, Op, Dp, ap, Ip, lp, bp, jp, qp = op.dataPosition;
+         const Cp = new ArrayBuffer(4 * Zp),
+           ip = new Uint8Array(Cp),
+           Up = new ArrayBuffer(op.width * op.height * 4 * 3),
+           rp = new Float32Array(Up);
+         for (; gp > 0;) {
+           if (Tp = pp[qp++], Op = pp[qp++], Dp = pp[qp++], ap = pp[qp++], 2 != Tp || 2 != Op || 128 & Dp || op.width < 8 || op.width > 32767) return Bp(pp, op);
+           if ((Dp << 8 | ap) != Zp) throw "HDR Bad header format, wrong scan line width";
+           for (lp = 0, jp = 0; jp < 4; jp++)
+             for (bp = (jp + 1) * Zp; lp < bp;)
+               if (Tp = pp[qp++], Op = pp[qp++], Tp > 128) {
+ ... (45 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/366.js#L4-L115) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   54356: (xx, Ex, Hx) => {
-     function Kx(xx) {
-       return Math.floor(xx / 8)
+   55198: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       _KTXTextureLoader: () => Cp
+     });
+     var Zp = gp(42162);
+     class Tp {
+       constructor(pp, op) {
+         if (this.data = pp, this.isInvalid = !1, !Tp.IsValid(pp)) return this.isInvalid = !0, void Zp.c.Error("texture missing KTX identifier");
+         const gp = Uint32Array.BYTES_PER_ELEMENT,
+           zp = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * gp),
+           Op = 67305985 === zp.getUint32(0, !0);
+         return this.glType = zp.getUint32(1 * gp, Op), this.glTypeSize = zp.getUint32(2 * gp, Op), this.glFormat = zp.getUint32(3 * gp, Op), this.glInternalFormat = zp.getUint32(4 * gp, Op), this.glBaseInternalFormat = zp.getUint32(5 * gp, Op), this.pixelWidth = zp.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(pp, op) {
+         switch (this.loadType) {
+           case Tp.COMPRESSED_2D:
+ ... (96 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L10-L14` → after: `L119-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L119-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/366.js#L119-L164) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/366.js#L10-L14)

```diff
-       return 1 << xx % 8
-     }
-     Hx.d(Ex, {
-       OptimizeIndices: () => Bx
-     });
+       let op;
+       "undefined" === typeof pp && "undefined" !== typeof KTX2DECODER && (pp = KTX2DECODER), onmessage = gp => {
+         if (gp.data) switch (gp.data.action) {
+           case "init": {
+             const Zp = gp.data.urls;
+             Zp && (Zp.jsDecoderModule && "undefined" === typeof pp && (importScripts(Zp.jsDecoderModule), pp = KTX2DECODER), lp(Zp)), gp.data.wasmBinaries && lp(void 0, {
+               ...gp.data.wasmBinaries,
+               jsDecoderModule: pp
+             }), op = new pp.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             pp.KTX2Decoder.DefaultDecoderOptions = gp.data.options;
+             break;
+ ... (30 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L17-L29` → after: `L207-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L207-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/366.js#L207-L301) · [Before (L17-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/366.js#L17-L29)

```diff
-         this.size = xx, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(xx) {
-         if (xx >= this.size) throw new RangeError("Bit index out of range");
-         const Ex = Kx(xx),
-           Hx = rx(xx);
-         return 0 !== (this._byteArray[Ex] & Hx)
-       }
-       set(xx, Ex) {
-         if (xx >= this.size) throw new RangeError("Bit index out of range");
-         const Hx = Kx(xx),
-           vx = rx(xx);
-         Ex ? this._byteArray[Hx] |= vx : this._byteArray[Hx] &= ~vx
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jp.DefaultNumWorkers;
+         this._engine = pp;
+         const gp = "object" === typeof op && op.workerPool || jp.WorkerPool;
+         if (gp) jp._WorkerPoolPromise = Promise.resolve(gp);
+         else {
+           "object" === typeof op ? jp._KTX2DecoderModule = op?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (jp._KTX2DecoderModule = KTX2DECODER);
+           const pp = "number" === typeof op ? op : op.numWorkers ?? jp.DefaultNumWorkers;
+           jp._Initialize(pp)
+         }
+       }
+       async _uploadAsync(pp, op, gp) {
+         const Zp = await this._decodeAsync(pp, gp);
+         this._createTexture(Zp, op, gp)
+       }
+       async _decodeAsync(pp, op) {
+         const gp = this._engine.getCaps(),
+ ... (79 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L34-L57` → after: `L306-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L306-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/366.js#L306-L416) · [Before (L34-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/366.js#L34-L57)

```diff
-       const Ex = [],
-         Hx = xx.length / 3;
-       for (let vx = 0; vx < Hx; vx++) Ex.push([xx[3 * vx], xx[3 * vx + 1], xx[3 * vx + 2]]);
-       const Kx = new Map;
-       for (let vx = 0; vx < Ex.length; vx++) {
-         const xx = Ex[vx];
-         for (const Ex of xx) {
-           let xx = Kx.get(Ex);
-           xx || Kx.set(Ex, xx = []), xx.push(vx)
-         }
-       }
-       const rx = new vx(Hx),
-         Bx = [],
-         ox = xx => {
-           const Hx = [xx];
-           for (; Hx.length > 0;) {
- ... (8 more removed lines; see GitHub link above)
+       switch (pp) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+         case 37841:
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L60-L63` → after: `L419-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L419-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/366.js#L419-L451) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/366.js#L60-L63)

```diff
-         };
-       for (let vx = 0; vx < Hx; vx++) rx.get(vx) || ox(vx);
-       let fx = 0;
-       for (const vx of Bx) xx[fx++] = vx[0], xx[fx++] = vx[1], xx[fx++] = vx[2]
+         }), this._ktx2DecoderOptions = pp, pp
+       }
+     };
+     class Cp {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(pp, op, gp, Zp) {
+         if (Array.isArray(pp)) return;
+         op._invertVScale = !op.invertY;
+         const zp = op.kU(),
+           Op = new Tp(pp, 6),
+           Dp = qp(Op.glInternalFormat);
+         null !== Dp ? (op.format = Dp, op._useSRGBBuffer = zp._getUseSRGBBuffer(!0, !op.generateMipMaps), op._gammaSpace = !0) : op.format = Op.glInternalFormat;
+         const ap = Op.numberOfMipmapLevels > 1 && op.generateMipMaps;
+         zp._unpackFlipY(!0), Op.uploadLevels(op, op.generateMipMaps), op.width = Op.pixelWidth, op.height = Op.pixelHeight, zp._setCubeMapTextureParams(op, ap, Op.numberOfMipmapLevels - 1), op.isReady = !0, op.onLoadedObservable.notifyObservers(op), op.onLoadedObservable.clear(), … [truncated]
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L3165` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L4-L8) · [Before (L4-L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L4-L3165)

```diff
-   64095: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => vx
-     });
-     var Kx = Hx(41657),
-       rx = Hx(64100);
-     class vx {
-       constructor(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = Hx, this.mHx = [], this._maxBlockCapacity = Ex || 64, this._selectionContent = new Kx.c(1024), this._creationFunc = xx
-       }
-       update(xx, Ex, Hx) {
-         rx.b._CreateBlocks(xx, Ex, Hx, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       tHx(xx) {
-         for (let Ex = 0; Ex < this.blocks.length; Ex++) {
- ... (3146 more removed lines; see GitHub link above)
+   55200: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       _TGATextureLoader: () => Dp
+     });
+     var Zp = gp(42162);
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L3167-L3176` → after: `L10-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L10-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L10-L49) · [Before (L3167-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L3167-L3176)

```diff
-     function ZE(xx, Ex) {
-       const Hx = Ex._noiseTextureData,
-         Kx = Ex._noiseTextureSize;
-       if (Hx && Kx && xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2) {
-         const rx = Ex._fetchR(xx._properties.randomNoiseCoordinates1.x, xx._properties.randomNoiseCoordinates1.y, Kx.width, Kx.height, Hx),
-           Bx = Ex._fetchR(xx._properties.randomNoiseCoordinates1.z, xx._properties.randomNoiseCoordinates2.x, Kx.width, Kx.height, Hx),
-           ox = Ex._fetchR(xx._properties.randomNoiseCoordinates2.y, xx._properties.randomNoiseCoordinates2.z, Kx.width, Kx.height, Hx),
-           fx = vx.h.bD[0],
-           cx = vx.h.bD[1];
-         fx.jHx((2 * rx - 1) * Ex.noiseStrength.x, (2 * Bx - 1) * Ex.noiseStrength.y, (2 * ox - 1) * Ex.noiseStrength.z), fx.scaleToRef(Ex._tempScaledUpdateSpeed, cx), xx.direction.addInPlace(cx)
+     function Tp(pp) {
+       let op = 0;
+       return {
+         id_length: pp[op++],
+         colormap_type: pp[op++],
+         image_type: pp[op++],
+         colormap_index: pp[op++] | pp[op++] << 8,
+         colormap_length: pp[op++] | pp[op++] << 8,
+         colormap_size: pp[op++],
+         origin: [pp[op++] | pp[op++] << 8, pp[op++] | pp[op++] << 8],
+         width: pp[op++] | pp[op++] << 8,
+         height: pp[op++] | pp[op++] << 8,
+         pixel_size: pp[op++],
+         flags: pp[17]
+       }
+     }
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L3179-L3225` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L87-L90) · [Before (L3179-L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L3179-L3225)

```diff
- 
-     function jE(xx, Ex) {
-       Ex.gravity.scaleToRef(Ex._tempScaledUpdateSpeed, Ex._scaledGravity), xx.direction.addInPlace(Ex._scaledGravity)
-     }
- 
-     function YE(xx, Ex) {
-       xx.size = (0, Px.p)(Ex.minSize, Ex.maxSize), xx.scale.jHx((0, Px.p)(Ex.minScaleX, Ex.maxScaleX), (0, Px.p)(Ex.minScaleY, Ex.maxScaleY))
-     }
- 
-     function SE(xx, Ex) {
-       xx._properties.currentSizeGradient = Ex._sizeGradients[0], xx._properties.currentSize1 = xx._properties.currentSizeGradient.getFactor(), xx.size = xx._properties.currentSize1, Ex._sizeGradients.length > 1 ? xx._properties.currentSize2 = Ex._sizeGradients[1].getFactor() : xx … [truncated]
-     }
- 
-     function dE(xx, Ex) {
-       const Hx = Ex._actualFrame / Ex.targetStopDuration;
-       Kx.i.GetCurrentGradient(Hx, Ex._startSizeGradients, ((Hx, Kx, rx) => {
- ... (31 more removed lines; see GitHub link above)
+     const Op = {
+       GetTGAHeader: Tp,
+       UploadContent: zp,
+       _getImageData8bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L3228-L3816` → after: `L93-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L93-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L93-L98) · [Before (L3228-L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L3228-L3816)

```diff
-           Bx = rx.getFactor(),
-           ox = vx.getFactor(),
-           fx = (Hx - rx.gradient) / (vx.gradient - rx.gradient);
-         xx.lifeTime = (0, Px.j)(Bx, ox, fx)
-       })), Ex._emitPower = (0, Px.p)(Ex.minEmitPower, Ex.maxEmitPower)
-     }
- 
-     function tE(xx, Ex) {
-       xx.lifeTime = (0, Px.p)(Ex.minLifeTime, Ex.maxLifeTime), Ex._emitPower = (0, Px.p)(Ex.minEmitPower, Ex.maxEmitPower)
-     }
- 
-     function AE(xx, Ex) {
-       0 === Ex._emitPower ? (xx._properties.initialDirection ? xx._properties.initialDirection.bC(xx.direction) : xx._properties.initialDirection = xx.direction.clone(), xx.direction.set(0, 0, 0)) : (xx._properties.initialDirection = null, xx.direction.scaleInPlace(Ex._emitPower) … [truncated]
-     }
- 
-     function bE(xx, Ex) {
- ... (573 more removed lines; see GitHub link above)
+           lp = pp.width,
+           bp = pp.height;
+         let jp, qp, Cp, ip = 0;
+         const Up = new Uint8Array(lp * bp * 4);
+         for (Cp = Zp; Cp !== zp; Cp += Tp)
+           for (qp = Op; qp !== ap; qp += Dp, ip++) jp = Bp[ip], Up[4 * (qp + lp * Cp) + 3] = 255, Up[4 * (qp + lp * Cp) + 2] = Ip[3 * jp + 0], Up[4 * (qp + lp * Cp) + 1] = Ip[3 * jp + 1], Up[4 * (qp + lp * Cp) + 0] = Ip[3 * jp + 2];
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L3818-L3855` → after: `L100-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L100-L113) · [Before (L3818-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L3818-L3855)

```diff
-       }
-       _bindGeometryRendering(xx) {
-         const Ex = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
-           Hx = XE.b.GetConfiguration(Ex);
-         if (!Hx?._defines) return;
-         xx.setFloat("objectId", 0), xx.setInt("meshBlendTag", 0);
-         const Kx = this._scene?.activeCamera;
-         if (xx.setFloat2("cameraInfo", Kx?.minZ ?? 0, Kx?.maxZ ?? 1), this.isLocal && void 0 !== Hx.defines.PREPASS_LOCAL_POSITION_INDEX) {
-           xx.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
-           const Ex = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || vx.m.ZeroReadOnly, vx.h.bD[0]);
-           xx.setVector3("geometryWorldOffset", Ex)
-         }
-       }
-       animate() {
-         let xx, Ex = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._started && !this.paused) {
- ... (22 more removed lines; see GitHub link above)
+       },
+       _getImageData16bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
+         const Bp = gp,
+           Ip = pp.width,
+           lp = pp.height;
+         let bp, jp, qp, Cp = 0;
+         const ip = new Uint8Array(Ip * lp * 4);
+         for (qp = Zp; qp !== zp; qp += Tp)
+           for (jp = Op; jp !== ap; jp += Dp, Cp += 2) {
+             bp = Bp[Cp + 0] + (Bp[Cp + 1] << 8);
+             const pp = 255 * ((31744 & bp) >> 10) / 31 | 0,
+               op = 255 * ((992 & bp) >> 5) / 31 | 0,
+               gp = 255 * (31 & bp) / 31 | 0;
+             ip[4 * (jp + Ip * qp) + 0] = pp, ip[4 * (jp + Ip * qp) + 1] = op, ip[4 * (jp + Ip * qp) + 2] = gp, ip[4 * (jp + Ip * qp) + 3] = 32768 & bp ? 0 : 255
```

#### 6. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L3857-L3875` → after: `L115-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L115-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L115-L154) · [Before (L3857-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L3857-L3875)

```diff
-           0 === this.manualEmitCount && this.disposeOnStop && this.stop()
-         }
-       }
-       _initFixedCapacitySnapshotData() {
-         return !this._useFixedCapacityForSnapshot && (this._useFixedCapacityForSnapshot = !0, this._vertexData.fill(0), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer?.updateDirectly(this._vertexData, 0, this._capacity), !0)
-       }
-       _clearFixedCapacitySnapshotData() {
-         if (!this._useFixedCapacityForSnapshot || !this._vertexBuffer || 0 === this._fixedCapacityHighWaterMark) return;
-         const xx = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
-         this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * xx), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
-       }
-       _calculateEmitRate() {
-         let xx = this.emitRate;
-         if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
-           const Ex = this._actualFrame / this.targetStopDuration;
-           Kx.i.GetCurrentGradient(Ex, this._emitRateGradients, ((Ex, Hx, Kx) => {
- ... (3 more removed lines; see GitHub link above)
+         return ip
+       },
+       _getImageData24bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
+         const Bp = gp,
+           Ip = pp.width,
+           lp = pp.height;
+         let bp, jp, qp = 0;
+         const Cp = new Uint8Array(Ip * lp * 4);
+         for (jp = Zp; jp !== zp; jp += Tp)
+           for (bp = Op; bp !== ap; bp += Dp, qp += 3) Cp[4 * (bp + Ip * jp) + 3] = 255, Cp[4 * (bp + Ip * jp) + 2] = Bp[qp + 0], Cp[4 * (bp + Ip * jp) + 1] = Bp[qp + 1], Cp[4 * (bp + Ip * jp) + 0] = Bp[qp + 2];
+         return Cp
+       },
+       _getImageData32bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
+         const Bp = gp,
+           Ip = pp.width,
+           lp = pp.height;
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L3878-L4026` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L157) · [Before (L3878-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L3878-L4026)

```diff
-       _appendParticleVertices(xx, Ex) {
-         this._appendParticleVertex(xx++, Ex, 0, 0), this._useInstancing || (this._appendParticleVertex(xx++, Ex, 1, 0), this._appendParticleVertex(xx++, Ex, 1, 1), this._appendParticleVertex(xx, Ex, 0, 1))
-       }
-       rebuild() {
-         this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
-       }
-       async _initShaderSourceAsync() {
-         this._engine.isWebGPU && !qE.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Hx.e(363).then((() => Hx(66674))), Hx.e(358).then((() => Hx(66683)))])) : await Promise.all([Hx.e(353).then((() => Hx(66687))), Promise.all([Hx.e(348), Hx.e(685)]).then((() => Hx(66690) … [truncated]
-       }
-       isReady() {
-         if (!this._shadersLoaded) return !1;
-         if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
-         if (this.blendMode !== tx.BLENDMODE_MULTIPLYADD) {
-           if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
-         } else {
-           if (!this._getWrapper(tx.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
- ... (133 more removed lines; see GitHub link above)
+     };
```

#### 8. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4029-L4427` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L160) · [Before (L4029-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L4029-L4427)

```diff
-         this.strength = 0, this.position = vx.m.Zero()
-       }
-       _processParticle(xx, Ex) {
-         this.position.subtractToRef(xx.position, ME);
-         const Hx = ME.lengthSquared() + 1;
-         ME.normalize().scaleToRef(this.strength / Hx, JE), JE.scaleToRef(Ex._tempScaledUpdateSpeed, eE), xx.direction.addInPlace(eE)
-       }
-       serialize() {
-         return {
-           position: this.position.THx(),
-           strength: this.strength
-         }
-       }
-     }
-     const LE = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationC … [truncated]
-     class OE extends qE {
- ... (383 more removed lines; see GitHub link above)
+         this.supportCascades = !1
```

#### 9. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4429-L4474` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L162-L163) · [Before (L4429-L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L4429-L4474)

```diff
-       clone(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Kx = {
-           ...this._customWrappers
-         };
-         let rx = null;
-         const vx = this._engine;
-         if ((0, lx.d)(vx.createEffectForParticles) && null != this.customShader) {
-           rx = this.customShader;
-           const xx = rx.shaderOptions.defines.length > 0 ? rx.shaderOptions.defines.join("\n") : "",
-             Ex = vx.createEffectForParticles(rx.shaderPath.fragmentElement, rx.shaderOptions.uniforms, rx.shaderOptions.samplers, xx);
-           Kx[0] ? Kx[0].effect = Ex : this.setCustomEffect(Ex, 0)
-         }
-         const Bx = this.serialize(Hx),
-           ox = !1 === Hx && this.particleTexture ? this.particleTexture.clone() : null;
-         ox && (Bx.textureName = void 0);
- ... (30 more removed lines; see GitHub link above)
+       loadCubeData() {
+         throw ".env not supported in Cube."
```

#### 10. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4476-L4485` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/367.js#L165-L170) · [Before (L4476-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/367.js#L4476-L4485)

```diff
-     }
- 
-     function dx(xx) {
-       switch (xx) {
-         case cx.d.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case cx.d.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
+       loadData(pp, op, gp) {
+         const Zp = new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength),
+           Op = Tp(Zp);
+         gp(Op.width, Op.height, op.generateMipMaps, !1, (() => {
+           zp(op, Zp)
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/368.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/368.js#L4)

```diff
-   64120: (xx, Ex, Hx) => {
+   55203: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/368.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/368.js#L6)

```diff
-       installImageBitmapTextureLoader: () => cx
+       ReadExrDataAsync: () => jo,
+       _ExrTextureLoader: () => bo
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L21` → after: `L9-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L9-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/368.js#L9-L378) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/368.js#L8-L21)

```diff
-     var Kx = Hx(41427),
-       rx = Hx(41595);
-     (0, rx.p)();
-     var vx = Hx(5664);
- 
-     function Bx(xx, Ex) {
-       if ("string" === typeof xx) {
-         const Hx = (0, vx.j)(xx);
-         return Hx ? new Blob([(0, vx.e)(Hx.base64)], {
-           type: Hx.mimeType || Ex
-         }) : null
-       }
-       return xx instanceof Blob ? xx : new Blob([xx], {
-         type: Ex
+     var Zp = gp(42162),
+       Tp = gp(42337),
+       zp = gp(42419);
+     const Op = 4,
+       Dp = 4,
+       ap = 1,
+       Bp = 2,
+       Ip = 8,
+       lp = 65536,
+       bp = lp >> 3,
+       jp = 14,
+       qp = 65537,
+       Cp = 1 << jp,
+       ip = Cp - 1,
+       Up = 59,
+       rp = 63,
+ ... (354 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L24-L27` → after: `L381-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L381-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/368.js#L381-L752) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/368.js#L24-L27)

```diff
-     const ox = function(xx, Ex, Hx, Kx) {
-       let vx, ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
-         fx = arguments.length > 5 ? arguments[5] : void 0,
-         cx = arguments.length > 6 ? arguments[6] : void 0;
+ 
+     function ep(pp) {
+       return 65535 & pp
+     }
+ 
+     function fp(pp) {
+       const op = ep(pp);
+       return op > 32767 ? op - 65536 : op
+     }
+ 
+     function Kp(pp, op) {
+       const gp = fp(pp),
+         Zp = fp(op),
+         Tp = gp + (1 & Zp) + (Zp >> 1);
+       return {
+         a: Tp,
+ ... (356 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L29-L64` → after: `L754-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L754-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/368.js#L754-L771) · [Before (L29-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/368.js#L29-L64)

```diff
-         vx = Bx(xx, ox)
-       } catch {
-         vx = null
-       }
-       return vx ? (createImageBitmap(vx, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none",
-         ...fx
-       }).then((xx => {
-         Ex(xx)
-       }), (() => {
-         (0, rx.m)(xx, Ex, Hx, Kx, ox, fx, cx)
-       })), null) : (0, rx.m)(xx, Ex, Hx, Kx, ox, fx, cx)
-     };
-     let fx = "idle";
- 
- ... (20 more removed lines; see GitHub link above)
+         const pp = await Bo(Tp, op, gp, Oo.Float);
+         return Io(pp, Tp, op, gp), pp.byteArray ? {
+           width: Tp.dataWindow.xMax - Tp.dataWindow.xMin + 1,
+           height: Tp.dataWindow.yMax - Tp.dataWindow.yMin + 1,
+           data: new Float32Array(pp.byteArray)
+         } : (Zp.c.Error("Failed to decode EXR data: No byte array available."), {
+           width: 0,
+           height: 0,
+           data: null
+         })
+       } catch (zp) {
+         Zp.c.Error("Failed to load EXR data: ", zp)
+       }
+       return {
+         width: 0,
+         height: 0,
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/369.js#L4-L239) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/369.js#L4)

```diff
-   64853: (xx, Ex, Hx) => {
+   55292: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "bakedVertexAnimation",
+       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55244: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/369.js#L241) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/369.js#L6)

```diff
-       WorldCodeAiOutOfUsage: () => bx
+       defaultVertexShader: () => ko
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L8-L69` → after: `L243-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L243-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/369.js#L243-L266) · [Before (L8-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/369.js#L8-L69)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(1391),
-       ox = Hx(1772),
-       fx = Hx(2589),
-       cx = Hx(1505),
-       Tx = Hx(1319),
-       px = Hx(1700),
-       hx = Hx(53722),
-       Px = Hx(53716),
-       Zx = Hx(1834),
-       jx = Hx(1331),
-       Yx = Hx(4353);
-     const Sx = new class {
-       constructor() {
- ... (46 more removed lines; see GitHub link above)
+     var Zp = gp(42170);
+     const Tp = "decalVertexDeclaration",
+       zp = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+         name: Tp,
+         shader: zp
+       },
+       Dp = "defaultVertexDeclaration",
+       ap = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     Zp.d.IncludesShadersStore[Dp] || (Zp.d.IncludesShadersStore[Dp] = ap);
+     const Bp = {
+       name: Dp,
+       shader: ap
+     };
+     var Ip = gp(55217),
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L71-L78` → after: `L268-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L268-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/369.js#L268-L277) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/369.js#L71-L78)

```diff
-     var dx = Hx(53754),
-       Gx = Hx(2105),
-       ux = Hx(3992),
-       ax = Hx(1482);
-     const Rx = {
-       rateChanged: "superBotXdTopUp:rateChanged",
-       failed: "superBotXdTopUp:failed",
-       unreachable: "superBotXdTopUp:unreachable"
+     var ip = gp(55234),
+       Up = gp(55242),
+       rp = gp(55244),
+       dp = gp(55249);
+     const Vp = "prePassVertexDeclaration",
+       vp = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
+     Zp.d.IncludesShadersStore[Vp] || (Zp.d.IncludesShadersStore[Vp] = vp);
+     const Sp = {
+       name: Vp,
+       shader: vp
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L80-L330` → after: `L279-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L279-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/369.js#L279-L395) · [Before (L80-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/369.js#L80-L330)

```diff
- 
-     function tx(xx) {
-       let {
-         title: Ex,
-         typedGems: Hx,
-         usagePointsPerGem: rx,
-         topUp: fx,
-         extraButtons: cx,
-         onToppedUp: Tx,
-         onNotEnoughGems: px
-       } = xx;
-       const {
-         t: hx
-       } = (0, Bx.J)(), Zx = (0, Yx.usePremiumCurrencyBalance)(), jx = (0, Kx.useRef)(null), [Sx, dx] = (0, Kx.useState)(null === Hx ? null : String(Hx)), tx = null !== Sx && void 0 !== Sx ? Sx : String(function(xx) {
-         return Math.max(Px.j, Math.min(100, null !== xx && void 0 !== xx ? xx : 100))
-       }(Zx));
- ... (235 more removed lines; see GitHub link above)
+     var Rp = gp(55254);
+     const Fp = "samplerVertexDeclaration",
+       Ap = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying vec2 v_VARYINGNAME_UV;\n#endif\n";
+     Zp.d.IncludesShadersStore[Fp] || (Zp.d.IncludesShadersStore[Fp] = Ap);
+     const yp = {
+         name: Fp,
+         shader: Ap
+       },
+       sp = "bumpVertexDeclaration",
+       Jp = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     Zp.d.IncludesShadersStore[sp] || (Zp.d.IncludesShadersStore[sp] = Jp);
+     const Lp = {
+       name: sp,
+       shader: Jp
+     };
+     var kp = gp(55260),
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L332-L333` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/369.js#L397) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/369.js#L332-L333)

```diff
-   },
-   64862: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L6` → after: `L4-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/370.js#L4-L33) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/370.js#L4-L6)

```diff
-   64868: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       WorldCodeAiNotEnoughGems: () => hx
+   55226: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Op
+     });
+     var Zp = gp(42170);
+     gp(55217), gp(55224);
+     const Tp = "defaultUboDeclaration",
+       zp = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55254: (pp, op, gp) => {
+     gp.d(op, {
+ ... (14 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L8-L64` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/370.js#L35-L41) · [Before (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/370.js#L8-L64)

```diff
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(1391),
-       Bx = Hx(4353),
-       ox = Hx(1772),
-       fx = Hx(1667),
-       cx = Hx(3992),
-       Tx = (Hx(64862), Hx(1482));
-     const px = "\0";
- 
-     function hx(xx) {
-       let {
-         gems: Ex,
-         onCancel: Hx,
-         onGetGems: Kx
-       } = xx;
- ... (41 more removed lines; see GitHub link above)
+     var Zp = gp(42170);
+     const Tp = "meshUboDeclaration",
+       zp = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L67` → after: `L44-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L44-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/370.js#L44-L233) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/370.js#L67)

```diff
-   64862: () => {}
+   55217: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "sceneUboDeclaration",
+       zp = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55324: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       defaultPixelShader: () => co
+ ... (174 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/371.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/371.js#L4-L6)

```diff
-   64888: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       postprocessVertexShaderWGSL: () => Bx
+   55361: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L11` → after: `L8-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L8-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/371.js#L8-L142) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/371.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "postprocessVertexShader",
-       vx = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     Kx.d.ShadersStoreWGSL[rx] || (Kx.d.ShadersStoreWGSL[rx] = vx);
+     var Zp = gp(42170);
+     const Tp = "clipPlaneFragment",
+       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55348: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneFragmentDeclaration",
+       zp = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+ ... (119 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/372.js#L4-L95) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/372.js#L4)

```diff
-   64897: (xx, Ex, Hx) => {
+   55361: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneFragment",
+       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55348: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+ ... (76 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L6` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/372.js#L97) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/372.js#L6)

```diff
-       postprocessVertexShader: () => Bx
+       skyPixelShader: () => Up
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L10` → after: `L99-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L99-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/372.js#L99-L115) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/372.js#L8-L10)

```diff
-     var Kx = Hx(41401);
-     const rx = "postprocessVertexShader",
-       vx = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     var Zp = gp(42170),
+       Tp = gp(55348),
+       zp = gp(55272),
+       Op = gp(55356),
+       Dp = gp(55234),
+       ap = gp(55361),
+       Bp = gp(55364),
+       Ip = gp(55371);
+     const lp = "imageProcessingCompatibility",
+       bp = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     Zp.d.IncludesShadersStore[lp] || (Zp.d.IncludesShadersStore[lp] = bp);
+     const jp = {
+         name: lp,
+         shader: bp
+       },
+       qp = "skyPixelShader",
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/373.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/373.js#L4)

```diff
-   64914: (xx, Ex, Hx) => {
+   55234: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "helperFunctions",
+       zp = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   66075: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L6` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/373.js#L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/373.js#L6)

```diff
-       lod3DPixelShader: () => Bx
+       rgbdDecodePixelShader: () => ap
```

#### 3. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L10` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/373.js#L21-L24) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/373.js#L8-L10)

```diff
-     var Kx = Hx(41401);
-     const rx = "lod3DPixelShader",
-       vx = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     var Zp = gp(42170),
+       Tp = gp(55234);
+     const zp = "rgbdDecodePixelShader",
+       Op = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/374.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/374.js#L4)

```diff
-   64921: (xx, Ex, Hx) => {
+   55234: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "helperFunctions",
+       zp = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   66087: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L6` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/374.js#L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/374.js#L6)

```diff
-       lodCubePixelShader: () => Bx
+       rgbdEncodePixelShader: () => ap
```

#### 3. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L10` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/374.js#L21-L24) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/374.js#L8-L10)

```diff
-     var Kx = Hx(41401);
-     const rx = "lodCubePixelShader",
-       vx = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     var Zp = gp(42170),
+       Tp = gp(55234);
+     const zp = "rgbdEncodePixelShader",
+       Op = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4` → after: `L4-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/375.js#L4-L147) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/375.js#L4)

```diff
-   64923: (xx, Ex, Hx) => {
+   55292: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "bakedVertexAnimation",
+       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55244: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+ ... (128 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L6` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/375.js#L149) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/375.js#L6)

```diff
-       lodPixelShader: () => Bx
+       colorVertexShader: () => rp
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L10` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/375.js#L151-L164) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/375.js#L8-L10)

```diff
-     var Kx = Hx(41401);
-     const rx = "lodPixelShader",
-       vx = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     var Zp = gp(42170),
+       Tp = gp(55242),
+       zp = gp(55244),
+       Op = gp(55260),
+       Dp = gp(55263),
+       ap = gp(55249),
+       Bp = gp(55279),
+       Ip = gp(55288),
+       lp = gp(55292),
+       bp = gp(55301),
+       jp = gp(55304),
+       qp = gp(55310);
+     const Cp = "colorVertexShader",
+       ip = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/376.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/376.js#L4)

```diff
-   64930: (xx, Ex, Hx) => {
+   55301: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneVertex",
+       zp = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55260: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L6` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/376.js#L84) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/376.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => Bx
+       particlesVertexShader: () => jp
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L11` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/376.js#L86-L97) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/376.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "lod3DPixelShader",
-       vx = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     Kx.d.ShadersStoreWGSL[rx] || (Kx.d.ShadersStoreWGSL[rx] = vx);
+     var Zp = gp(42170),
+       Tp = gp(55260),
+       zp = gp(55263),
+       Op = gp(55272),
+       Dp = gp(55301),
+       ap = gp(55304),
+       Bp = gp(55317);
+     const Ip = "particlesVertexShader",
+       lp = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     Zp.d.ShadersStore[Ip] || (Zp.d.ShadersStore[Ip] = lp);
+     const bp = [Tp.b, zp.e, Op.b, Dp.d, ap.b, Bp.b];
+     for (const qp of bp) Zp.d.IncludesShadersStore[qp.name] || (Zp.d.IncludesShadersStore[qp.name] = qp.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/377.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/377.js#L4)

```diff
-   64937: (xx, Ex, Hx) => {
+   55301: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneVertex",
+       zp = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55260: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/377.js#L84) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/377.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => Bx
+       skyVertexShader: () => jp
```

#### 3. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L11` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/377.js#L86-L97) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/377.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "lodCubePixelShader",
-       vx = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     Kx.d.ShadersStoreWGSL[rx] || (Kx.d.ShadersStoreWGSL[rx] = vx);
+     var Zp = gp(42170),
+       Tp = gp(55272),
+       zp = gp(55260),
+       Op = gp(55263),
+       Dp = gp(55301),
+       ap = gp(55317),
+       Bp = gp(55304);
+     const Ip = "skyVertexShader",
+       lp = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     Zp.d.ShadersStore[Ip] || (Zp.d.ShadersStore[Ip] = lp);
+     const bp = [Tp.b, zp.b, Op.e, Dp.d, ap.b, Bp.b];
+     for (const qp of bp) Zp.d.IncludesShadersStore[qp.name] || (Zp.d.IncludesShadersStore[qp.name] = qp.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/378.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/378.js#L4)

```diff
-   64943: (xx, Ex, Hx) => {
+   55361: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneFragment",
+       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55348: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/378.js#L58) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/378.js#L6)

```diff
-       lodPixelShaderWGSL: () => Bx
+       colorPixelShader: () => lp
```

#### 3. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L11` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/378.js#L60-L69) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/378.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "lodPixelShader",
-       vx = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     Kx.d.ShadersStoreWGSL[rx] || (Kx.d.ShadersStoreWGSL[rx] = vx);
+     var Zp = gp(42170),
+       Tp = gp(55348),
+       zp = gp(55356),
+       Op = gp(55361),
+       Dp = gp(55371);
+     const ap = "colorPixelShader",
+       Bp = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     Zp.d.ShadersStore[ap] || (Zp.d.ShadersStore[ap] = Bp);
+     const Ip = [Tp.d, zp.d, Op.c, Dp.b];
+     for (const bp of Ip) Zp.d.IncludesShadersStore[bp.name] || (Zp.d.IncludesShadersStore[bp.name] = bp.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/379.js#L4-L239) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/379.js#L4)

```diff
-   64951: (xx, Ex, Hx) => {
+   55449: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "bakedVertexAnimation",
+       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55414: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/379.js#L241) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/379.js#L6)

```diff
-       passPixelShaderWGSL: () => Bx
+       defaultVertexShaderWGSL: () => so
```

#### 3. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L8-L10` → after: `L243-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L243-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/379.js#L243-L382) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/379.js#L8-L10)

```diff
-     var Kx = Hx(41401);
-     const rx = "passPixelShader",
-       vx = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     var Zp = gp(42170),
+       Tp = gp(55386),
+       zp = gp(55389),
+       Op = gp(55398);
+     const Dp = "uvAttributeDeclaration",
+       ap = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     Zp.d.IncludesShadersStoreWGSL[Dp] || (Zp.d.IncludesShadersStoreWGSL[Dp] = ap);
+     const Bp = {
+       name: Dp,
+       shader: ap
+     };
+     var Ip = gp(55401),
+       lp = gp(55405),
+       bp = gp(55414),
+       jp = gp(55416);
+     const qp = "prePassVertexDeclaration",
+ ... (124 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4` → after: `L4-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/380.js#L4-L214) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/380.js#L4)

```diff
-   64959: (xx, Ex, Hx) => {
+   55507: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneFragment",
+       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55503: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+ ... (195 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L6` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/380.js#L216) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/380.js#L6)

```diff
-       passPixelShader: () => Bx
+       defaultPixelShaderWGSL: () => Mo
```

#### 3. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L11` → after: `L218-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L218-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/380.js#L218-L372) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/380.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "passPixelShader",
-       vx = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     Kx.d.ShadersStore[rx] || (Kx.d.ShadersStore[rx] = vx);
+     var Zp = gp(42170),
+       Tp = gp(55386),
+       zp = gp(55389),
+       Op = gp(55398),
+       Dp = gp(55477),
+       ap = gp(55486);
+     const Bp = "oitDeclaration",
+       Ip = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
+     Zp.d.IncludesShadersStoreWGSL[Bp] || (Zp.d.IncludesShadersStoreWGSL[Bp] = Ip);
+     const lp = {
+       name: Bp,
+       shader: Ip
+     };
+     var bp = gp(55419),
+       jp = gp(55401);
+     const qp = "lightUboDeclaration",
+ ... (139 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/381.js#L4-L161) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/381.js#L4)

```diff
-   64961: (xx, Ex, Hx) => {
+   55507: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneFragment",
+       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55503: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+ ... (142 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/381.js#L163) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/381.js#L6)

```diff
-       passCubePixelShaderWGSL: () => Bx
+       particlesPixelShaderWGSL: () => Sp
```

#### 3. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L8-L10` → after: `L165-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L165-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/381.js#L165-L186) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/381.js#L8-L10)

```diff
-     var Kx = Hx(41401);
-     const rx = "passCubePixelShader",
-       vx = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     var Zp = gp(42170),
+       Tp = gp(55477),
+       zp = gp(55486),
+       Op = gp(55503),
+       Dp = gp(55492),
+       ap = gp(55436),
+       Bp = gp(55401),
+       Ip = gp(55494),
+       lp = gp(55505),
+       bp = gp(55507),
+       jp = gp(55509),
+       qp = gp(55512),
+       Cp = gp(55520);
+     const ip = "geometryRenderingFragment",
+       Up = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nlet geometryCoverage=select(0.0,1.0,geometryColor.a>0.4);var fragData: array<vec4f,SCENE_MRT_COUNT>;\n#ifdef PREPASS_COLOR\nfragData[PREPASS_COLOR_INDEX]=geometryColor;\n#endif\n#ifdef PREPASS_POSITION\nfragData[PREPASS_POSITION_ … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[ip] || (Zp.d.IncludesShadersStoreWGSL[ip] = Up);
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/382.js#L4-L95) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/382.js#L4)

```diff
-   64970: (xx, Ex, Hx) => {
+   55507: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneFragment",
+       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55503: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+ ... (76 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L6` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/382.js#L97) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/382.js#L6)

```diff
-       passCubePixelShader: () => Bx
+       skyPixelShaderWGSL: () => Up
```

#### 3. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L11` → after: `L99-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L99-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/382.js#L99-L118) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/382.js#L8-L11)

```diff
-     var Kx = Hx(41401);
-     const rx = "passCubePixelShader",
-       vx = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     Kx.d.ShadersStore[rx] || (Kx.d.ShadersStore[rx] = vx);
+     var Zp = gp(42170),
+       Tp = gp(55503),
+       zp = gp(55436),
+       Op = gp(55505),
+       Dp = gp(55401),
+       ap = gp(55507),
+       Bp = gp(55509),
+       Ip = gp(55512);
+     const lp = "imageProcessingCompatibility",
+       bp = "#ifdef IMAGEPROCESSINGPOSTPROCESS\nfragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb, vec3f(2.2)),fragmentOutputs.color.a);\n#endif\n";
+     Zp.d.IncludesShadersStoreWGSL[lp] || (Zp.d.IncludesShadersStoreWGSL[lp] = bp);
+     const jp = {
+         name: lp,
+         shader: bp
+       },
+       qp = "skyPixelShader",
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4-L5` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/383.js#L4-L31) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/383.js#L4-L5)

```diff
-   64982: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   55401: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "helperFunctions",
+       zp = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   66066: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       rgbdDecodePixelShaderWGSL: () => ap
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4-L5` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/384.js#L4-L31) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/384.js#L4-L5)

```diff
-   64984: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   55401: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "helperFunctions",
+       zp = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   66091: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       rgbdEncodePixelShaderWGSL: () => ap
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L5` → after: `L4-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/385.js#L4-L171) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/385.js#L4-L5)

```diff
-   64990: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   55449: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "bakedVertexAnimation",
+       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55414: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
+ ... (152 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/386.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/386.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff)

#### 1. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L5` → after: `L4-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/386.js#L4-L101) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/386.js#L4-L5)

```diff
-   64992: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   55451: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneVertex",
+       zp = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55426: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Op
+ ... (82 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/387.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/387.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be)

#### 1. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L4-L5` → after: `L4-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/387.js#L4-L101) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/387.js#L4-L5)

```diff
-   64995: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   55451: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneVertex",
+       zp = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55426: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Op
+ ... (82 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/388.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/388.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a)

#### 1. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L4-L5` → after: `L4-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/388.js#L4-L73) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/388.js#L4-L5)

```diff
-   65001: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   55507: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "clipPlaneFragment",
+       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
+   },
+   55503: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+ ... (54 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/389.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/389.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4)

#### 1. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L4-L5` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/389.js#L4-L64) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/389.js#L4-L5)

```diff
-   65009: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   55523: (pp, op, gp) => {
+     function Zp(pp) {
+       return Math.floor(pp / 8)
+     }
+ 
+     function Tp(pp) {
+       return 1 << pp % 8
+     }
+     gp.d(op, {
+       OptimizeIndices: () => Op
+     });
+     class zp {
+       constructor(pp) {
+         this.size = pp, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(pp) {
+ ... (45 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/390.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/390.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061)

#### 1. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4-L5` → after: `L4-L4813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4-L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/390.js#L4-L4813) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/390.js#L4-L5)

```diff
-   65016: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   65243: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp
+     });
+     var Zp = gp(42451),
+       Tp = gp(65251);
+     class zp {
+       constructor(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = gp, this.ugp = [], this._maxBlockCapacity = op || 64, this._selectionContent = new Zp.d(1024), this._creationFunc = pp
+       }
+       update(pp, op, gp) {
+         Tp.d._CreateBlocks(pp, op, gp, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       Vgp(pp) {
+         for (let op = 0; op < this.blocks.length; op++) {
+ ... (4794 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/391.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/391.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982)

#### 1. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L4-L5` → after: `L4-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L4-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/391.js#L4-L65) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/391.js#L4-L5)

```diff
-   65024: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   65259: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       installImageBitmapTextureLoader: () => Bp
+     });
+     var Zp = gp(42187),
+       Tp = gp(42398);
+     (0, Tp.q)();
+     var zp = gp(5979);
+ 
+     function Op(pp, op) {
+       if ("string" === typeof pp) {
+         const gp = (0, zp.f)(pp);
+         return gp ? new Blob([(0, zp.b)(gp.base64)], {
+           type: gp.mimeType || op
+         }) : null
+       }
+ ... (46 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/392.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/392.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d)

#### 1. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L4-L6` → after: `L4-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L4-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/392.js#L4-L333) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/392.js#L4-L6)

```diff
-   65027: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
-   }
+   66038: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       WorldCodeAiOutOfUsage: () => Ap
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(1954),
+       ap = gp(2784),
+       Bp = gp(1655),
+       Ip = gp(1432),
+       lp = gp(1875),
+       bp = gp(54890),
+       jp = gp(54884),
+       qp = gp(2011),
+ ... (314 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/393.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/393.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234)

#### 1. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L4-L6` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/393.js#L4-L67) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/393.js#L4-L6)

```diff
-   65033: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
-   }
+   66054: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       WorldCodeAiNotEnoughGems: () => bp
+     });
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1521),
+       Op = gp(4544),
+       Dp = gp(1954),
+       ap = gp(1844),
+       Bp = gp(4208),
+       Ip = (gp(66045), gp(1620));
+     const lp = "\0";
+ 
+     function bp(pp) {
+       let {
+ ... (48 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/394.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/394.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239)

#### 1. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/394.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/394.js#L4-L5)

```diff
-   65035: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   66079: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       postprocessVertexShaderWGSL: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "postprocessVertexShader",
+       zp = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/395.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/395.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec)

#### 1. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/395.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/395.js#L4-L5)

```diff
-   65038: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   66083: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       postprocessVertexShader: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "postprocessVertexShader",
+       zp = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/396.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/396.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7)

#### 1. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/396.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/396.js#L4-L5)

```diff
-   65045: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66095: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       lod3DPixelShader: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "lod3DPixelShader",
+       zp = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/397.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/397.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f)

#### 1. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/397.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/397.js#L4-L5)

```diff
-   65052: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   66098: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       lodCubePixelShader: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "lodCubePixelShader",
+       zp = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/398.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/398.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168)

#### 1. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/398.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/398.js#L4-L5)

```diff
-   65055: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   66102: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       lodPixelShader: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "lodPixelShader",
+       zp = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/399.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/399.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d)

#### 1. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/399.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/399.js#L4-L5)

```diff
-   65062: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   66110: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       lod3DPixelShaderWGSL: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "lod3DPixelShader",
+       zp = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/400.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/400.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b)

#### 1. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/400.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/400.js#L4-L5)

```diff
-   65067: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   66119: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       lodCubePixelShaderWGSL: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "lodCubePixelShader",
+       zp = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/401.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/401.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4)

#### 1. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/401.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/401.js#L4-L5)

```diff
-   65071: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   66121: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       lodPixelShaderWGSL: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "lodPixelShader",
+       zp = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/402.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/402.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af)

#### 1. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/402.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/402.js#L4-L5)

```diff
-   65077: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   66126: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       passPixelShaderWGSL: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "passPixelShader",
+       zp = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/403.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/403.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af)

#### 1. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/403.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/403.js#L4-L5)

```diff
-   65086: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66128: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       passPixelShader: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "passPixelShader",
+       zp = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/404.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/404.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960)

#### 1. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/404.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/404.js#L4-L5)

```diff
-   65093: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
+   66136: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       passCubePixelShaderWGSL: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "passCubePixelShader",
+       zp = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/405.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/405.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9)

#### 1. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/405.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/405.js#L4-L5)

```diff
-   65101: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
+   66143: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       passCubePixelShader: () => Op
+     });
+     var Zp = gp(42170);
+     const Tp = "passCubePixelShader",
+       zp = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     const Op = {
+       name: Tp,
+       shader: zp
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/406.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/406.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e)

#### 1. `bundles/bloxd.io/chunks/js/406.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/406.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/406.js#L4-L5)

```diff
-   65105: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
+   66151: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/407.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/407.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06)

#### 1. `bundles/bloxd.io/chunks/js/407.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/407.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/407.js#L4-L5)

```diff
-   65110: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
+   66156: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/408.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/408.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679)

#### 1. `bundles/bloxd.io/chunks/js/408.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/408.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/408.js#L4-L5)

```diff
-   65119: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
+   66158: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/409.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/409.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50)

#### 1. `bundles/bloxd.io/chunks/js/409.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/409.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/409.js#L4-L5)

```diff
-   65124: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
+   66161: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/410.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/410.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5)

#### 1. `bundles/bloxd.io/chunks/js/410.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/410.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/410.js#L4-L5)

```diff
-   65130: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
+   66166: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/411.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/411.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1)

#### 1. `bundles/bloxd.io/chunks/js/411.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/411.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/411.js#L4-L5)

```diff
-   65138: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
+   66175: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/412.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/412.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc)

#### 1. `bundles/bloxd.io/chunks/js/412.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/412.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/412.js#L4-L5)

```diff
-   65147: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
+   66179: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/413.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/413.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b)

#### 1. `bundles/bloxd.io/chunks/js/413.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/413.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/413.js#L4-L5)

```diff
-   65156: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
+   66182: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/414.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/414.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd)

#### 1. `bundles/bloxd.io/chunks/js/414.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/414.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/414.js#L4-L5)

```diff
-   65159: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
+   66184: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/415.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/415.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21)

#### 1. `bundles/bloxd.io/chunks/js/415.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/415.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/415.js#L4-L5)

```diff
-   65168: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   66188: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/416.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/416.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b)

#### 1. `bundles/bloxd.io/chunks/js/416.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/416.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/416.js#L4-L5)

```diff
-   65170: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66195: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/417.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/417.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88)

#### 1. `bundles/bloxd.io/chunks/js/417.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/417.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/417.js#L4-L5)

```diff
-   65172: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
+   66204: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/418.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/418.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4)

#### 1. `bundles/bloxd.io/chunks/js/418.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/418.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/418.js#L4-L5)

```diff
-   65177: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
+   66208: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/419.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/419.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e)

#### 1. `bundles/bloxd.io/chunks/js/419.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/419.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/419.js#L4-L5)

```diff
-   65180: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
+   66210: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/420.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/420.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35)

#### 1. `bundles/bloxd.io/chunks/js/420.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/420.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/420.js#L4-L5)

```diff
-   65189: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
+   66218: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/421.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/421.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76)

#### 1. `bundles/bloxd.io/chunks/js/421.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/421.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/421.js#L4-L5)

```diff
-   65197: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
+   66226: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/422.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/422.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6)

#### 1. `bundles/bloxd.io/chunks/js/422.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/422.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/422.js#L4-L5)

```diff
-   65202: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
+   66231: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/423.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/423.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01)

#### 1. `bundles/bloxd.io/chunks/js/423.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/423.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/423.js#L4-L5)

```diff
-   65211: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
+   66235: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/424.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/424.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44)

#### 1. `bundles/bloxd.io/chunks/js/424.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/424.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/424.js#L4-L5)

```diff
-   65217: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
+   66237: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/425.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/425.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c)

#### 1. `bundles/bloxd.io/chunks/js/425.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/425.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/425.js#L4-L5)

```diff
-   65223: xx => {
-     xx.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
+   66242: pp => {
+     pp.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```
