# Changed — Bundle Modifications Report (Part 163 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `163 / 168` (**432** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 162](part-162.md) · [Part 164 →](part-164.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1271 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 1086. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10715-L10716` → after: `L10715-L10716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10715-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10715-L10716) · [Before (L10715-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10715-L10716)

```diff
-             this.chunkColumnInfos = PQ.partition(), this.caveGenerator = new Fs.e(ws, ss, Qs, null !== (as = null === vs || void 0 === vs ? void 0 : vs.lf.vf) && void 0 !== as ? as : "Lava");
-             const ns = new ZQ(Qs, ws, ss, null !== (Bs = null === vs || void 0 === vs ? void 0 : vs.tf) && void 0 !== Bs ? Bs : [...hQ, ...null !== (Os = null === Us || void 0 === Us ? void 0 : Us.Ef) && void 0 !== Os ? Os : []]),
+             this.chunkColumnInfos = gH.partition(), this.caveGenerator = new tx.e(Kx, xx, Hx, null !== (ix = null === Sx || void 0 === Sx ? void 0 : Sx.hO.JO) && void 0 !== ix ? ix : "Lava");
+             const Tx = new FH(Hx, Kx, xx, null !== (Xx = null === Sx || void 0 === Sx ? void 0 : Sx.bO) && void 0 !== Xx ? Xx : [...YH, ...null !== (Ix = null === Dx || void 0 === Dx ? void 0 : Dx.pO) && void 0 !== Ix ? Ix : []]),
```

#### 1087. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10718` → after: `L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10718) · [Before (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10718)

```diff
-                 BH: ss,
+                 Ro: xx,
```

#### 1088. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10726-L10729` → after: `L10726-L10729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10726-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10726-L10729) · [Before (L10726-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10726-L10729)

```diff
-               cs = null !== (As = null === vs || void 0 === vs ? void 0 : vs.Cf) && void 0 !== As ? As : null,
-               Gs = null !== (Ms = null === Us || void 0 === Us ? void 0 : Us.buildBiomes) && void 0 !== Ms ? Ms : null,
-               Cs = null !== cs ? (0, LQ.f)(cs, Ns) : null !== Gs ? this.buildTerrainBiomes(Gs, Ns) : (0, LQ.i)(Ns);
-             this.biomeSelector = new LQ.c(this, ns, ws, ss, Qs, Cs), this.treeGenerator = new MQ(this, this.biomeSelector, ss, ws, Qs), this.fixedPointPrefabTracker = new Zs.d(ls, ss), this.prefabGenerator = new KQ({
+               Px = null !== (jx = null === Sx || void 0 === Sx ? void 0 : Sx.WO) && void 0 !== jx ? jx : null,
+               zx = null !== (Nx = null === Dx || void 0 === Dx ? void 0 : Dx.buildBiomes) && void 0 !== Nx ? Nx : null,
+               Wx = null !== Px ? (0, uH.h)(Px, ax) : null !== zx ? this.buildTerrainBiomes(zx, ax) : (0, uH.l)(ax);
+             this.biomeSelector = new uH.e(this, Tx, Kx, xx, Hx, Wx), this.treeGenerator = new IH(this, this.biomeSelector, xx, Kx, Hx), this.fixedPointPrefabTracker = new ux.d(Jx, xx), this.prefabGenerator = new KH({
```

#### 1089. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10731` → after: `L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10731) · [Before (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10731)

```diff
-               BH: ss,
+               Ro: xx,
```

#### 1090. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10735` → after: `L10735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10735) · [Before (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10735)

```diff
-                 [Ds.m.SURFACE]: {
+                 [hx.n.SURFACE]: {
```

#### 1091. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10737` → after: `L10737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10737) · [Before (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10737)

```diff
-                     [Ds.j.MEDIUM]: {
+                     [hx.k.MEDIUM]: {
```

#### 1092. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10740` → after: `L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10740) · [Before (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10740)

```diff
-                     [Ds.j.HIGH]: {
+                     [hx.k.HIGH]: {
```

#### 1093. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10743` → after: `L10743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10743) · [Before (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10743)

```diff
-                     [Ds.j.VERY_HIGH]: {
+                     [hx.k.VERY_HIGH]: {
```

#### 1094. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10748` → after: `L10748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10748) · [Before (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10748)

```diff
-                 [Ds.m.UNDERGROUND]: {
+                 [hx.n.UNDERGROUND]: {
```

#### 1095. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10750` → after: `L10750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10750) · [Before (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10750)

```diff
-                     [Ds.j.MEDIUM]: {
+                     [hx.k.MEDIUM]: {
```

#### 1096. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10753-L10754` → after: `L10753-L10754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10753-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10753-L10754) · [Before (L10753-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10753-L10754)

```diff
-                     [Ds.j.HIGH]: null,
-                     [Ds.j.VERY_HIGH]: null
+                     [hx.k.HIGH]: null,
+                     [hx.k.VERY_HIGH]: null
```

#### 1097. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10759` → after: `L10759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10759) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10759)

```diff
-             }), this.noWaterHeightmapGenerator = new RQ.f((0, RQ.i)(ws)), this.heightmapPerturb = new Ts.i([{
+             }), this.noWaterHeightmapGenerator = new ZH.h((0, ZH.i)(Kx)), this.heightmapPerturb = new rx.i([{
```

#### 1098. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10768` → after: `L10768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10768) · [Before (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10768)

```diff
-             }], `${ws}HeightmapPerturb`);
+             }], `${Kx}HeightmapPerturb`);
```

#### 1099. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10774` → after: `L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10774) · [Before (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10774)

```diff
-             this.waterBodyGenerator = new jQ(this.biomeSelector, this.noWaterHeightmapGenerator, ws, ss, ks, this.needOutsideWaterDist, Ks, null === (ys = null === vs || void 0 === vs ? void 0 : vs.Kf) || void 0 === ys || ys), this.caveDecorationGenerator = new YQ(Qs, ss, ws, nul … [truncated]
+             this.waterBodyGenerator = new PH(this.biomeSelector, this.noWaterHeightmapGenerator, Kx, xx, Yx, this.needOutsideWaterDist, cx, null === (Ax = null === Sx || void 0 === Sx ? void 0 : Sx.KO) || void 0 === Ax || Ax), this.caveDecorationGenerator = new qH(Hx, xx, Kx, nul … [truncated]
```

#### 1100. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10793` → after: `L10793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10793) · [Before (L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10793)

```diff
-             const fs = this.BH,
+             const Ox = this.Ro,
```

#### 1101. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10811` → after: `L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10811) · [Before (L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10811)

```diff
-               if ((null !== (ws = Ts.get(Ds.key)) && void 0 !== ws ? ws : Ds) !== Ds) throw new Error(`A world-gen terrain built two biomes keyed "${Ds.key}"`);
+               if ((null !== (Kx = rx.get(hx.key)) && void 0 !== Kx ? Kx : hx) !== hx) throw new Error(`A world-gen terrain built two biomes keyed "${hx.key}"`);
```

#### 1102. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10821-L10822` → after: `L10821-L10822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10821-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10821-L10822) · [Before (L10821-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10821-L10822)

```diff
-               const ss = `${Math.floor(Fs.x/this.BH)}|${Math.floor(Fs.z/this.BH)}`,
-                 Qs = null !== (Ks = Ds.get(ss)) && void 0 !== Ks ? Ks : [];
+               const xx = `${Math.floor(tx.x/this.Ro)}|${Math.floor(tx.z/this.Ro)}`,
+                 Hx = null !== (cx = hx.get(xx)) && void 0 !== cx ? cx : [];
```

#### 1103. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10827-L10828` → after: `L10827-L10828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10827-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10827-L10828) · [Before (L10827-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10827-L10828)

```diff
-               const ss = Math.floor(Fs[0].x / this.BH) * this.BH,
-                 Qs = Math.floor(Fs[0].z / this.BH) * this.BH,
+               const xx = Math.floor(tx[0].x / this.Ro) * this.Ro,
+                 Hx = Math.floor(tx[0].z / this.Ro) * this.Ro,
```

#### 1104. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10849` → after: `L10849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10849) · [Before (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10849)

```diff
-                   SQ: vs.prefab.name
+                   kH: Sx.prefab.name
```

#### 1105. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10865` → after: `L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10865) · [Before (L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10865)

```diff
-               surface: as
+               surface: ix
```

#### 1106. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10867` → after: `L10867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10867) · [Before (L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10867)

```diff
-             return this.chunkFiller.fillChunk(ss, Qs, fs, Ts, Ds, ls, Fs, Ks, vs, ws, Us, Hs, as)
+             return this.chunkFiller.fillChunk(xx, Hx, Ox, rx, hx, Jx, tx, cx, Sx, Kx, Dx, ox, ix)
```

#### 1107. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10882` → after: `L10882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10882) · [Before (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10882)

```diff
-               Us = Ts.getOrGenerate(ss + Math.floor(this.BH / 2), Qs + Math.floor(this.BH / 2))[0].biome.oreGenerator.getOreBlocksForChunk(ss, Qs),
+               Dx = rx.getOrGenerate(xx + Math.floor(this.Ro / 2), Hx + Math.floor(this.Ro / 2))[0].biome.oreGenerator.getOreBlocksForChunk(xx, Hx),
```

#### 1108. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10884-L10885` → after: `L10884-L10885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10884-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10884-L10885) · [Before (L10884-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10884-L10885)

```diff
-               as = this.biomeSelector.getBiomeInfoForChunkFill(ss, Qs, Ts),
-               Bs = this.surfaceGenerator.getInfoForChunkColumn(ss, Qs, Ks, ls, as, ws),
+               ix = this.biomeSelector.getBiomeInfoForChunkFill(xx, Hx, rx),
+               Xx = this.surfaceGenerator.getInfoForChunkColumn(xx, Hx, cx, Jx, ix, Kx),
```

#### 1109. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10887` → after: `L10887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10887) · [Before (L10887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10887)

```diff
-                 biomeInfos: as,
+                 biomeInfos: ix,
```

#### 1110. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10900` → after: `L10900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10900) · [Before (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10900)

```diff
-             return Ts.u.create(this.BH, [ss, Qs], this.biomeSelector)
+             return rx.t.create(this.Ro, [xx, Hx], this.biomeSelector)
```

#### 1111. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10904` → after: `L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10904) · [Before (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10904)

```diff
-             return Ts.q.create(this.BH, [ss, Qs], Ds.g.NumFields, Ks)
+             return rx.q.create(this.Ro, [xx, Hx], hx.h.NumFields, cx)
```

#### 1112. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10908` → after: `L10908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10908) · [Before (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10908)

```diff
-       42086: (ss, Qs, fs) => {
+       42392: (xx, Hx, Ox) => {
```

#### 1113. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10910-L10911` → after: `L10910-L10911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10910-L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10910-L10911) · [Before (L10910-L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10910-L10911)

```diff
-           c: () => Es,
-           f: () => hs,
+           b: () => Rx,
+           e: () => Fx,
```

#### 1114. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10913-L10914` → after: `L10913-L10914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10913-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10913-L10914) · [Before (L10913-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10913-L10914)

```diff
-           l: () => ks,
-           p: () => rs,
+           j: () => Yx,
+           n: () => Mx,
```

#### 1115. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10917` → after: `L10918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10918) · [Before (L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10917)

```diff
-           y: () => Ns,
+           w: () => Tx,
```

#### 1116. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10921` → after: `L10921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10921) · [Before (L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10921)

```diff
-           G: () => cs,
+           F: () => Px,
```

#### 1117. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10923` → after: `L10923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10923) · [Before (L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10923)

```diff
-           L: () => ys
+           I: () => Ax
```

#### 1118. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10925` → after: `L10925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10925) · [Before (L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10925)

```diff
-         var Ts = fs(4106),
+         var rx = Ox(4187),
```

#### 1119. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10934` → after: `L10934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10934) · [Before (L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10934)

```diff
-           as = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, … [truncated]
+           ix = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, … [truncated]
```

#### 1120. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10938` → after: `L10938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10938) · [Before (L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10938)

```diff
-             const Qs = "function" == typeof ss ? ss : function(ss) {
+             const Hx = "function" == typeof xx ? xx : function(xx) {
```

#### 1121. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10983-L10984` → after: `L10983-L10984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10983-L10984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10983-L10984) · [Before (L10983-L10984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10983-L10984)

```diff
-               as = Math.floor(Qs + vs),
-               Bs = (Us + as) * Ks,
+               ix = Math.floor(Hx + Sx),
+               Xx = (Dx + ix) * cx,
```

#### 1122. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10986` → after: `L10986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10986) · [Before (L10986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10986)

```diff
-               As = Qs - (as - Bs);
+               jx = Hx - (ix - Xx);
```

#### 1123. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10994` → after: `L10994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10994) · [Before (L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10994)

```diff
-               Cs = 255 & as;
+               Wx = 255 & ix;
```

#### 1124. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11016-L11019` → after: `L11016-L11019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11016-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11016-L11019) · [Before (L11016-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11016-L11019)

```diff
-             const as = (ss + Qs + fs) * ls,
-               Bs = Math.floor(ss + as),
-               Os = Math.floor(Qs + as),
-               As = Math.floor(fs + as),
+             const ix = (xx + Hx + Ox) * Jx,
+               Xx = Math.floor(xx + ix),
+               Ix = Math.floor(Hx + ix),
+               jx = Math.floor(Ox + ix),
```

#### 1125. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11118` → after: `L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11118) · [Before (L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11118)

```diff
-               vQ *= vQ, Ds = vQ * vQ * (as[ss] * ns + as[ss + 1] * Ns + as[ss + 2] * cs + as[ss + 3] * Gs)
+               JH *= JH, hx = JH * JH * (ix[xx] * Tx + ix[xx + 1] * ax + ix[xx + 2] * Px + ix[xx + 3] * zx)
```

#### 1126. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11124` → after: `L11124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11124) · [Before (L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11124)

```diff
-               UQ *= UQ, Ks = UQ * UQ * (as[ss] * Es + as[ss + 1] * zs + as[ss + 2] * Ys + as[ss + 3] * gs)
+               tH *= tH, cx = tH * tH * (ix[xx] * Rx + ix[xx + 1] * Ux + ix[xx + 2] * qx + ix[xx + 3] * Lx)
```

#### 1127. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11130` → after: `L11130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11130) · [Before (L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11130)

```diff
-               HQ *= HQ, ls = HQ * HQ * (as[ss] * bs + as[ss + 1] * Ws + as[ss + 2] * Xs + as[ss + 3] * Rs)
+               SH *= SH, Jx = SH * SH * (ix[xx] * Vx + ix[xx + 1] * wx + ix[xx + 2] * Bx + ix[xx + 3] * Zx)
```

#### 1128. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11136` → after: `L11136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11136) · [Before (L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11136)

```diff
-               aQ *= aQ, Fs = aQ * aQ * (as[ss] * Ps + as[ss + 1] * os + as[ss + 2] * Ss + as[ss + 3] * sQ)
+               DH *= DH, tx = DH * DH * (ix[xx] * gx + ix[xx + 1] * Cx + ix[xx + 2] * kx + ix[xx + 3] * yx)
```

#### 1129. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11142` → after: `L11142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11142) · [Before (L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11142)

```diff
-               BQ *= BQ, Hs = BQ * BQ * (as[ss] * QQ + as[ss + 1] * fQ + as[ss + 2] * TQ + as[ss + 3] * wQ)
+               oH *= oH, ox = oH * oH * (ix[xx] * vx + ix[xx + 1] * xH + ix[xx + 2] * HH + ix[xx + 3] * OH)
```

#### 1130. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11147` → after: `L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11147) · [Before (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11147)

```diff
-         var Os = fs(42091);
+         var Ix = Ox(42394);
```

#### 1131. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11176` → after: `L11176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11176) · [Before (L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11176)

```diff
-             NF: es(ss, Ds, Ks),
+             Wt: fx(xx, hx, cx),
```

#### 1132. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11207` → after: `L11207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11207) · [Before (L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11207)

```diff
-             for (let fs = 0; fs < ss.length; fs++) this._simplexes.push(new Bs(`${Qs}${fs}`))
+             for (let Ox = 0; Ox < xx.length; Ox++) this._simplexes.push(new Xx(`${Hx}${Ox}`))
```

#### 1133. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11232` → after: `L11232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11232) · [Before (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11232)

```diff
-             for (let ws = 0; ws < ss.length; ws++) this._simplexes.push(new Bs(`${fs}${ws}`));
+             for (let Kx = 0; Kx < xx.length; Kx++) this._simplexes.push(new Xx(`${Ox}${Kx}`));
```

#### 1134. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11240` → after: `L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11240) · [Before (L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11240)

```diff
-               if (fs - this.remainingAmplitudes[Ts] > this.threshold.high || fs + this.remainingAmplitudes[Ts] < this.threshold.low) return Os.b;
+               if (Ox - this.remainingAmplitudes[rx] > this.threshold.high || Ox + this.remainingAmplitudes[rx] < this.threshold.low) return Ix.e;
```

#### 1135. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11388` → after: `L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11388) · [Before (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11388)

```diff
-             if (void 0 === Ts) throw new Error(`Number not found for x=${ss}, z=${Qs}, thirdIndex=${fs}`);
+             if (void 0 === rx) throw new Error(`Number not found for x=${xx}, z=${Hx}, thirdIndex=${Ox}`);
```

#### 1136. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11437` → after: `L11437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11437) · [Before (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11437)

```diff
-             if (void 0 === ws) throw new Error(`Number not found for x=${ss}, z=${Qs}, thirdIndex=${fs}, fourthIndex=${Ts}`);
+             if (void 0 === Kx) throw new Error(`Number not found for x=${xx}, z=${Hx}, thirdIndex=${Ox}, fourthIndex=${rx}`);
```

#### 1137. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11467` → after: `L11467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11467) · [Before (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11467)

```diff
-       42091: (ss, Qs, fs) => {
+       42394: (xx, Hx, Ox) => {
```

#### 1138. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11469-L11472` → after: `L11469-L11471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11469-L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11469-L11471) · [Before (L11469-L11472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11469-L11472)

```diff
-           b: () => Fs,
-           f: () => Ks,
-           h: () => vs,
-           l: () => Ds,
+           e: () => tx,
+           g: () => cx,
+           j: () => Sx,
```

#### 1139. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11474-L11475` → after: `L11473-L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11473-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11473-L11475) · [Before (L11474-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11474-L11475)

```diff
-           q: () => ws,
-           r: () => Ts
+           p: () => Jx,
+           t: () => Kx,
+           v: () => rx
```

#### 1140. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11488` → after: `L11488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11488) · [Before (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11488)

```diff
-       42095: (ss, Qs, fs) => {
+       42402: (xx, Hx, Ox) => {
```

#### 1141. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11490-L11491` → after: `L11490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11490) · [Before (L11490-L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11490-L11491)

```diff
-           d: () => ws,
-           g: () => Ts,
+           e: () => Kx,
```

#### 1142. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11493-L11495` → after: `L11492-L11495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11492-L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11492-L11495) · [Before (L11493-L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11493-L11495)

```diff
-           j: () => ls,
-           m: () => Ks,
-           p: () => Ds
+           i: () => tx,
+           k: () => Jx,
+           n: () => cx,
+           r: () => hx
```

#### 1143. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11514` → after: `L11514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11514) · [Before (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11514)

```diff
-       3072: (ss, Qs, fs) => {
+       3250: (xx, Hx, Ox) => {
```

#### 1144. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11517` → after: `L11518-L11519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11518-L11519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11518-L11519) · [Before (L11517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11517)

```diff
-           h: () => Ds,
+           g: () => rx,
+           i: () => Jx,
```

#### 1145. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11519-L11521` → after: `L11521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11521) · [Before (L11519-L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11519-L11521)

```diff
-           l: () => ls,
-           m: () => Ks,
-           n: () => ws
+           m: () => Kx
```

#### 1146. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11547` → after: `L11547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11547) · [Before (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11547)

```diff
-             if (this.distribution = void 0, ss.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(ss)}`);
+             if (this.distribution = void 0, xx.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(xx)}`);
```

#### 1147. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11552` → after: `L11552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11552) · [Before (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11552)

```diff
-               if (Qs.has(Ts)) throw new Error(`Values must be unique: ${JSON.stringify(ss)}`);
+               if (Hx.has(rx)) throw new Error(`Values must be unique: ${JSON.stringify(xx)}`);
```

#### 1148. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11555` → after: `L11555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11555) · [Before (L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11555)

```diff
-               if (Ds <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(ss)}`);
+               if (hx <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(xx)}`);
```

#### 1149. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11580` → after: `L11580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11580) · [Before (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11580)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, ss > Qs) throw new Error(`Min must be less than or equal to Max, but Min=${ss} and Max=${Qs}`);
+             if (this.offset = void 0, this.multiplier = void 0, xx > Hx) throw new Error(`Min must be less than or equal to Max, but Min=${xx} and Max=${Hx}`);
```

#### 1150. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11590` → after: `L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11590) · [Before (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11590)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Ks(ss, Qs, fs), !Number.isInteger(ss) || !Number.isInteger(Qs)) throw new Error(`Min and Max must be integers, but Min=${ss} and Max=${Qs}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new cx(xx, Hx, Ox), !Number.isInteger(xx) || !Number.isInteger(Hx)) throw new Error(`Min and Max must be integers, but Min=${xx} and Max=${Hx}`)
```

#### 1151. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11606` → after: `L11606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11606) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11606)

```diff
-       641: (ss, Qs, fs) => {
+       730: (xx, Hx, Ox) => {
```

#### 1152. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11608-L11609` → after: `L11608-L11610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11608-L11610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11608-L11610) · [Before (L11608-L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11608-L11609)

```diff
-           C: () => as,
-           F: () => vs,
+           A: () => ix,
+           D: () => Sx,
+           E: () => Xx,
```

#### 1153. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11613` → after: `L11613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11613) · [Before (L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11613)

```diff
-           Y: () => Hs,
+           _: () => ox,
```

#### 1154. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11615` → after: `L11615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11615) · [Before (L11615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11615)

```diff
-           j: () => Ks,
+           l: () => cx,
```

#### 1155. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11617` → after: `L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11617) · [Before (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11617)

```diff
-           y: () => Ds
+           x: () => hx
```

#### 1156. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11619` → after: `L11619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619) · [Before (L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619)

```diff
-         var Ts = fs(649);
+         var rx = Ox(737);
```

#### 1157. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11641` → after: `L11641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11641) · [Before (L11641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11641)

```diff
-         function as(ss) {
+         function ix(xx) {
```

#### 1158. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11649` → after: `L11649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11649) · [Before (L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11649)

```diff
-         Ts.d, Number(atob("NQ==")), Number(atob("MTM="));
+         rx.c, Number(atob("NQ==")), Number(atob("MTM="));
```

#### 1159. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11657` → after: `L11657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11657) · [Before (L11657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11657)

```diff
-       649: (ss, Qs, fs) => {
+       737: (xx, Hx, Ox) => {
```

#### 1160. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11659` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11659) · [Before (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11659)

```diff
-           d: () => Ts
+           c: () => rx
```

#### 1161. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11663` → after: `L11663-L11667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11663-L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11663-L11667) · [Before (L11663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11663)

```diff
-       219: ss => {
+       243: (xx, Hx, Ox) => {
+         var rx = {
+           "./localConfigValues.ts.clientRelease": 249
+         };
+ 
```

#### 1162. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11665-L11666` → after: `L11669-L11678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11669-L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11669-L11678) · [Before (L11665-L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11665-L11666)

```diff
-           var Qs = new Error("Cannot find module '" + ss + "'");
-           throw Qs.code = "MODULE_NOT_FOUND", Qs
+           var Hx = hx(xx);
+           return Ox(Hx)
+         }
+ 
+         function hx(xx) {
+           if (!Ox.o(rx, xx)) {
+             var Hx = new Error("Cannot find module '" + xx + "'");
+             throw Hx.code = "MODULE_NOT_FOUND", Hx
+           }
+           return rx[xx]
```

#### 1163. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11668` → after: `L11680-L11685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11680-L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11680-L11685) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668)

```diff
-         Qs.keys = () => [], Qs.resolve = Qs, Qs.id = 219, ss.exports = Qs
+         Kx.keys = function() {
+           return Object.keys(rx)
+         }, Kx.resolve = hx, xx.exports = Kx, Kx.id = 243
+       },
+       249: (xx, Hx, Ox) => {
+         xx.exports = Ox.p + "static/media/localConfigValues.ts.3f6ee800434514cb12b7.clientRelease"
```

#### 1164. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11691-L11697` → after: `L11708-L11714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11708-L11714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11708-L11714) · [Before (L11691-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11691-L11697)

```diff
-   }, fs.f = {}, fs.e = ss => Promise.all(Object.keys(fs.f).reduce(((Qs, Ts) => (fs.f[Ts](ss, Qs), Qs)), [])), fs.u = ss => "static/js/qj933q." + (83 === ss ? "worldgenTables" : ss) + "." + {
-     83: "c0375dee",
-     86: "6126eb69",
-     87: "dc087ed4",
-     88: "6000e078",
-     89: "3af3ba61",
-     90: "d50f5ec1"
+   }, Ox.f = {}, Ox.e = xx => Promise.all(Object.keys(Ox.f).reduce(((Hx, rx) => (Ox.f[rx](xx, Hx), Hx)), [])), Ox.u = xx => "static/js/2goem." + (83 === xx ? "worldgenTables" : xx) + "." + {
+     83: "d4a5495c",
+     86: "f65b70fd",
+     87: "bd42ec3c",
+     88: "b2331c5a",
+     89: "5a98b5ce",
+     90: "6b2d98ba"
```

#### 1165. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11772` → after: `L11789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11789) · [Before (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11772)

```diff
-       fs = Qs < 0 ? this.length + Qs : Qs;
+       Ox = Hx < 0 ? this.length + Hx : Hx;
```

#### 1166. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11787-L11789` → after: `L11804-L11806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11804-L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11804-L11806) · [Before (L11787-L11789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11787-L11789)

```diff
-     mM: () => Vs,
-     iM: () => Es,
-     ll: () => zs,
+     hA: () => Ex,
+     cA: () => Rx,
+     qt: () => Ux,
```

#### 1167. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11792-L11802` → after: `L11809-L11819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11809-L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11809-L11819) · [Before (L11792-L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11792-L11802)

```diff
-     OF: () => Ys,
-     MH: () => gs,
-     LH: () => bs,
-     JH: () => Ws,
-     rH: () => Xs,
-     uH: () => Rs,
-     IH: () => Ps,
-     pH: () => os,
-     iH: () => Ss,
-     EH: () => sQ,
-     zH: () => QQ
+     IS: () => qx,
+     AS: () => Lx,
+     PS: () => Vx,
+     ES: () => wx,
+     US: () => Bx,
+     HD: () => Zx,
+     FD: () => gx,
+     Do: () => Cx,
+     Di: () => kx,
+     ii: () => yx,
+     Xi: () => vx
```

#### 1168. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11809` → after: `L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11826) · [Before (L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11809)

```diff
-   var vs = fs(4106),
+   var Sx = Ox(4187),
```

#### 1169. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11817` → after: `L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11834) · [Before (L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11817)

```diff
-   class as extends Hs {}
+   class ix extends ox {}
```

#### 1170. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11845` → after: `L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11862) · [Before (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11845)

```diff
-     return null === As ? "not failed" : `${As}: ${(ss=Ms)instanceof Error?`${ss.name}: ${ss.message}`:String(ss)}`;
+     return null === jx ? "not failed" : `${jx}: ${(xx=Nx)instanceof Error?`${xx.name}: ${xx.message}`:String(xx)}`;
```

#### 1171. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11850` → after: `L11867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11867) · [Before (L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11850)

```diff
-     if (!Zs()) throw new Error(`Bloxd wasm is not ready (${Ls()}): check isBloxdWasmReady() first`);
+     if (!ux()) throw new Error(`Bloxd wasm is not ready (${dx()}): check isBloxdWasmReady() first`);
```

#### 1172. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11867` → after: `L11884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11884) · [Before (L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11867)

```diff
-           return ss instanceof Bs ? "integrity" : ss instanceof as ? "timeout" : ss instanceof Hs ? "fetch" : "compile"
+           return xx instanceof Xx ? "integrity" : xx instanceof ix ? "timeout" : xx instanceof ox ? "fetch" : "compile"
```

#### 1173. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11888` → after: `L11905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11905) · [Before (L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11888)

```diff
-       iH: ws
+       Di: Kx
```

#### 1174. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11909` → after: `L11926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11926) · [Before (L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11909)

```diff
-     Os = "failed", As = Qs, Ms = ss, ys = !1, console.error(`Bloxd wasm failed (${Qs}):`, ss);
+     Ix = "failed", jx = Hx, Nx = xx, Ax = !1, console.error(`Bloxd wasm failed (${Hx}):`, xx);
```

#### 1175. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11928-L11929` → after: `L11945-L11946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11945-L11946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11945-L11946) · [Before (L11928-L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11928-L11929)

```diff
-       reserveUpFront: Qs => ss().JH(Qs),
-       reserveAhead: Qs => ss().LH(Qs),
+       reserveUpFront: Hx => xx().ES(Hx),
+       reserveAhead: Hx => xx().PS(Hx),
```

#### 1176. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11931` → after: `L11948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11948) · [Before (L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11931)

```diff
-         ss().rH(Qs)
+         xx().US(Hx)
```

#### 1177. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11933` → after: `L11950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11950) · [Before (L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11933)

```diff
-       lowWater: () => ms[ss().MH()] ?? "none",
+       lowWater: () => ex[xx().AS()] ?? "none",
```

#### 1178. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11956-L11958` → after: `L11973-L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11973-L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11973-L11975) · [Before (L11956-L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11956-L11958)

```diff
-       }(ss().uH()),
-       takeBallast: () => ss().IH(),
-       takePressure: () => ss().pH()
+       }(xx().HD()),
+       takeBallast: () => xx().FD(),
+       takePressure: () => xx().Do()
```

#### 1179. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11968` → after: `L11985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11985) · [Before (L11968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11968)

```diff
-       NQ.g0lP(ss, 0)
+       fH.dbTj(xx, 0)
```

#### 1180. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11971` → after: `L11988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11988) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11971)

```diff
-       const Qs = aQ(ss, NQ.LIx6, NQ.pfCr),
+       const Hx = DH(xx, fH.O7yh, fH.s5gn),
```

#### 1181. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11973` → after: `L11990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11990) · [Before (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11973)

```diff
-       NQ.jzL9(this.__wbg_ptr, Qs, fs)
+       fH.XUbB(this.__wbg_ptr, Hx, Ox)
```

#### 1182. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11976` → after: `L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11993) · [Before (L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11976)

```diff
-       return NQ.hrLf(this.__wbg_ptr) >>> 0
+       return fH.QBVU(this.__wbg_ptr) >>> 0
```

#### 1183. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11979` → after: `L11996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11996) · [Before (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11979)

```diff
-       const ss = NQ.yJDO();
+       const xx = fH.Gl1M();
```

#### 1184. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11983` → after: `L12000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12000) · [Before (L11983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11983)

```diff
-       return NQ.eimD(this.__wbg_ptr) >>> 0
+       return fH.X641(this.__wbg_ptr) >>> 0
```

#### 1185. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11986` → after: `L12003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003) · [Before (L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11986)

```diff
-       return NQ.rmrz(this.__wbg_ptr) >>> 0
+       return fH.N8Bi(this.__wbg_ptr) >>> 0
```

#### 1186. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11989` → after: `L12006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12006) · [Before (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11989)

```diff
-       return NQ.kBs8(this.__wbg_ptr) >>> 0
+       return fH.acOM(this.__wbg_ptr) >>> 0
```

#### 1187. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12000` → after: `L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017) · [Before (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12000)

```diff
-       NQ.Z7vT(ss, 0)
+       fH.PSn7(xx, 0)
```

#### 1188. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12003` → after: `L12020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12020) · [Before (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003)

```diff
-       return NQ.uD2J(this.__wbg_ptr, ss) >>> 0
+       return fH.C6Uo(this.__wbg_ptr, xx) >>> 0
```

#### 1189. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12006` → after: `L12023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12023) · [Before (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12006)

```diff
-       return NQ.astL(this.__wbg_ptr, ss) >>> 0
+       return fH.pFXe(this.__wbg_ptr, xx) >>> 0
```

#### 1190. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12009` → after: `L12026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12026) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12009)

```diff
-       const Qs = NQ.ejus(void 0 === (fs = ss) || null === fs ? Number.MAX_SAFE_INTEGER : ss >>> 0);
+       const Hx = fH.Am09(void 0 === (Ox = xx) || null === Ox ? Number.MAX_SAFE_INTEGER : xx >>> 0);
```

#### 1191. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12014` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12031) · [Before (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12014)

```diff
-       return NQ.KYiz(this.__wbg_ptr) >>> 0
+       return fH.tDia(this.__wbg_ptr) >>> 0
```

#### 1192. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017` → after: `L12034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12034) · [Before (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017)

```diff
-       return NQ.JeYV(this.__wbg_ptr) >>> 0
+       return fH.kohO(this.__wbg_ptr) >>> 0
```

#### 1193. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12020` → after: `L12037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12037) · [Before (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12020)

```diff
-       return NQ.VrdH(this.__wbg_ptr, ss) >>> 0
+       return fH.rkRI(this.__wbg_ptr, xx) >>> 0
```

#### 1194. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12025` → after: `L12042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12042) · [Before (L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12025)

```diff
-     const fs = aQ(ss, NQ.LIx6, NQ.pfCr),
+     const Ox = DH(xx, fH.O7yh, fH.s5gn),
```

#### 1195. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12027` → after: `L12044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12044) · [Before (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12027)

```diff
-       ws = NQ.MJfS(fs, Ts, Qs);
+       Kx = fH.I85w(Ox, rx, Hx);
```

#### 1196. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12032` → after: `L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12049) · [Before (L12032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12032)

```diff
-     NQ.jieU()
+     fH.L5h7()
```

#### 1197. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12036` → after: `L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12053) · [Before (L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12036)

```diff
-     return NQ.dA3f() >>> 0
+     return fH.KTrX() >>> 0
```

#### 1198. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12040` → after: `L12057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12057) · [Before (L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12040)

```diff
-     return 0 !== NQ.Mxi3(ss)
+     return 0 !== fH.AQD2(xx)
```

#### 1199. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12044` → after: `L12061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12061) · [Before (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12044)

```diff
-     return 0 !== NQ.MQu4(ss)
+     return 0 !== fH.IMgd(xx)
```

#### 1200. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12048` → after: `L12065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12065) · [Before (L12048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12048)

```diff
-     NQ.apa5(ss)
+     fH.H7cf(xx)
```

#### 1201. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12052` → after: `L12069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12069) · [Before (L12052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12052)

```diff
-     return NQ.ElS1() >>> 0
+     return fH.Ewm6() >>> 0
```

#### 1202. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12056` → after: `L12073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12073) · [Before (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12056)

```diff
-     return NQ.EO30() >>> 0
+     return fH.Wdm9() >>> 0
```

#### 1203. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12060` → after: `L12077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12077) · [Before (L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12060)

```diff
-     return 0 !== NQ.GMkr()
+     return 0 !== fH.oB3g()
```

#### 1204. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12064` → after: `L12081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12081) · [Before (L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12064)

```diff
-     return NQ.nF1D() >>> 0
+     return fH.yf2M() >>> 0
```

#### 1205. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12070` → after: `L12087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12087) · [Before (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12070)

```diff
-       const fs = NQ.qXeV();
+       const Ox = fH.NLty();
```

#### 1206. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12073` → after: `L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12090) · [Before (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12073)

```diff
-       NQ.NwSp(ss, Qs, 1)
+       fH.WKJe(xx, Hx, 1)
```

#### 1207. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12078` → after: `L12095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12095) · [Before (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12078)

```diff
-     NQ.puyL(DQ(ss))
+     fH.gmlc(rH(xx))
```

#### 1208. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12084` → after: `L12101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12101) · [Before (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12084)

```diff
-       DPDp: {
+       iemG: {
```

#### 1209. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12086` → after: `L12103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12103) · [Before (L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12086)

```diff
-         o3dB: function(ss, Qs) {
+         uIHA: function(xx, Hx) {
```

#### 1210. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12089` → after: `L12106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12106) · [Before (L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12089)

```diff
-         vaDV: function(ss, Qs) {
+         pkM4: function(xx, Hx) {
```

#### 1211. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12092` → after: `L12109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12109) · [Before (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12092)

```diff
-         VakI: function(ss) {
+         rkXj: function(xx) {
```

#### 1212. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12095` → after: `L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12112) · [Before (L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12095)

```diff
-         LmPJ: function(ss, Qs) {
+         blp2: function(xx, Hx) {
```

#### 1213. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12098` → after: `L12115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12115) · [Before (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12098)

```diff
-         nEtM: function(ss) {
+         qogm: function(xx) {
```

#### 1214. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12108` → after: `L12125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12125) · [Before (L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12108)

```diff
-     } : new FinalizationRegistry((ss => NQ.g0lP(ss, 1))),
+     } : new FinalizationRegistry((xx => fH.dbTj(xx, 1))),
```

#### 1215. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12112` → after: `L12129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12129) · [Before (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12112)

```diff
-     } : new FinalizationRegistry((ss => NQ.Z7vT(ss, 1)));
+     } : new FinalizationRegistry((xx => fH.PSn7(xx, 1)));
```

#### 1216. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12189` → after: `L12206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12206) · [Before (L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12189)

```diff
-     return nQ = ss, NQ = ss.exports, eQ = Qs, lQ = null, NQ.zg9I(), NQ
+     return AH = xx, fH = xx.exports, NH = Hx, hH = null, fH.FDUB(), fH
```

#### 1217. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12213` → after: `L12230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12230) · [Before (L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12213)

```diff
-         if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
+         if (!xx.ok) throw new Error(`failed to fetch Wasm: ${xx.status} ${xx.statusText} fetching '${xx.url}'`);
```

#### 1218. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12243-L12244` → after: `L12260-L12261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12260-L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12260-L12261) · [Before (L12243-L12244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12243-L12244)

```diff
-       if (!Zs()) throw new Error(`Bloxd wasm is not ready (${Ls()}): check isBloxdWasmReady() first`);
-       if (cs !== ss) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${Qs}`)
+       if (!ux()) throw new Error(`Bloxd wasm is not ready (${dx()}): check isBloxdWasmReady() first`);
+       if (Px !== xx) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${Hx}`)
```

#### 1219. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12247` → after: `L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12264) · [Before (L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12247)

```diff
-   var hQ = fs(641);
+   var YH = Ox(730);
```

#### 1220. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12253-L12254` → after: `L12270-L12271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12270-L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12270-L12271) · [Before (L12253-L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12253-L12254)

```diff
-         WorldGenerator: as
-       } = fs(42194), Bs = function(ss, Qs, fs) {
+         WorldGenerator: ix
+       } = Ox(42500), Xx = function(xx, Hx, Ox) {
```

#### 1221. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12256` → after: `L12273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12273) · [Before (L12256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12256)

```diff
-         for (const ls of ss.Ef) uQ(ls, fs);
+         for (const Jx of xx.pO) QH(Jx, Ox);
```

#### 1222. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12259` → after: `L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12276) · [Before (L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12259)

```diff
-           Ef: ss.Ef,
+           pO: xx.pO,
```

#### 1223. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12265` → after: `L12282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12282) · [Before (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12265)

```diff
-           throw new Error(`Custom world-gen terrain "${Ts.name}" is not in this generator's catalogue (${ss.length>0?ss.join(", "):"empty"})`)
+           throw new Error(`Custom world-gen terrain "${rx.name}" is not in this generator's catalogue (${xx.length>0?xx.join(", "):"empty"})`)
```

#### 1224. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12270` → after: `L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12287) · [Before (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12270)

```diff
-               if (null !== ss.Vf) throw new Error(`Custom world-gen terrain "${ss.name}" takes no options`);
+               if (null !== xx.eO) throw new Error(`Custom world-gen terrain "${xx.name}" takes no options`);
```

#### 1225. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12274-L12275` → after: `L12291-L12292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12291-L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12291-L12292) · [Before (L12274-L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12274-L12275)

```diff
-             if (null !== ss.Vf) try {
-               fs = JSON.parse(ss.Vf)
+             if (null !== xx.eO) try {
+               Ox = JSON.parse(xx.eO)
```

#### 1226. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12277` → after: `L12294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12294) · [Before (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12277)

```diff
-               throw new Error(`Custom world-gen terrain "${ss.name}" has invalid optionsJson: ${String(Ts)}`, {
+               throw new Error(`Custom world-gen terrain "${xx.name}" has invalid optionsJson: ${String(rx)}`, {
```

#### 1227. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12284` → after: `L12301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12301) · [Before (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12284)

```diff
-           Ef: ss.Ef,
+           pO: xx.pO,
```

#### 1228. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12287-L12289` → after: `L12304-L12306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12304-L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12304-L12306) · [Before (L12287-L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12287-L12289)

```diff
-       }(null !== (Us = null === ls || void 0 === ls ? void 0 : ls.pf) && void 0 !== Us ? Us : null, Fs, Qs);
-       this.defaultGenerator = new as(ss, Qs, Ts, ws, Ds, Ks, null, Bs, vs);
-       const Os = null !== (Hs = null === ls || void 0 === ls ? void 0 : ls.layers) && void 0 !== Hs ? Hs : [];
+       }(null !== (Dx = null === Jx || void 0 === Jx ? void 0 : Jx.sO) && void 0 !== Dx ? Dx : null, tx, Hx);
+       this.defaultGenerator = new ix(xx, Hx, rx, Kx, hx, cx, null, Xx, Sx);
+       const Ix = null !== (ox = null === Jx || void 0 === Jx ? void 0 : Jx.layers) && void 0 !== ox ? ox : [];
```

#### 1229. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12292` → after: `L12309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12309) · [Before (L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12292)

```diff
-         const fs = [...ss].sort(((ss, Qs) => ss.Tf - Qs.Tf));
+         const Ox = [...xx].sort(((xx, Hx) => xx.HO - Hx.HO));
```

#### 1230. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12294` → after: `L12311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12311) · [Before (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12294)

```diff
-           if (fs[Ts].Tf < fs[Ts - 1].wf) throw new Error(`Custom world-gen layers overlap: [${fs[Ts-1].Tf}, ${fs[Ts-1].wf}) and [${fs[Ts].Tf}, ${fs[Ts].wf})`)
+           if (Ox[rx].HO < Ox[rx - 1].OO) throw new Error(`Custom world-gen layers overlap: [${Ox[rx-1].HO}, ${Ox[rx-1].OO}) and [${Ox[rx].HO}, ${Ox[rx].OO})`)
```

#### 1231. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12297` → after: `L12314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12314) · [Before (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12297)

```diff
-         generator: new as(ss, Qs, Ts, ws, Ds, Ks, fs, null, vs)
+         generator: new ix(xx, Hx, rx, Kx, hx, cx, Ox, null, Sx)
```

#### 1232. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12306` → after: `L12323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12323) · [Before (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12306)

```diff
-         if (fs >= ws.Tf && fs < ws.wf) return Ds.getChunk(ss, Qs, fs - ws.Df, Ts);
+         if (Ox >= Kx.HO && Ox < Kx.OO) return hx.getChunk(xx, Hx, Ox - Kx.rO, rx);
```

#### 1233. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12324-L12325` → after: `L12341-L12342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12341-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12341-L12342) · [Before (L12324-L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12324-L12325)

```diff
-     if (ss.Tf >= ss.wf) throw new Error(`Custom world-gen layer has minY (${ss.Tf}) >= maxY (${ss.wf})`);
-     if (ss.Tf % hQ.F !== 0 || ss.wf % hQ.F !== 0 || ss.Df % hQ.F !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${hQ.F}); got minY=${ss.Tf}, maxY=${ss.wf}, groundY=${ss.Df}`);
+     if (xx.HO >= xx.OO) throw new Error(`Custom world-gen layer has minY (${xx.HO}) >= maxY (${xx.OO})`);
+     if (xx.HO % YH.D !== 0 || xx.OO % YH.D !== 0 || xx.rO % YH.D !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${YH.D}); got minY=${xx.HO}, maxY=${xx.OO}, groundY=${xx.rO}`);
```

#### 1234. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12327-L12330` → after: `L12344-L12347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12344-L12347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12344-L12347) · [Before (L12327-L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12327-L12330)

```diff
-         if (void 0 === (0, hQ.J)(ss.vf, Qs)) throw new Error(`Custom world-gen caves lavaPitBlock "${ss.vf}" not found in blockMetadata`);
-         if (ss.Uf)
-           for (const fs of ss.Uf) dQ(fs, Qs)
-       }(ss.lf, Qs), 0 === ss.Cf.length) throw new Error("Custom world-gen layer must have at least one biome");
+         if (void 0 === (0, YH.I)(xx.JO, Hx)) throw new Error(`Custom world-gen caves lavaPitBlock "${xx.JO}" not found in blockMetadata`);
+         if (xx.tO)
+           for (const Ox of xx.tO) dH(Ox, Hx)
+       }(xx.hO, Hx), 0 === xx.WO.length) throw new Error("Custom world-gen layer must have at least one biome");
```

#### 1235. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12332` → after: `L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12349) · [Before (L12332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12332)

```diff
-     for (const Ts of ss.Cf) rQ(Ts, Qs), fs += Ts.frequency;
+     for (const rx of xx.WO) MH(rx, Hx), Ox += rx.frequency;
```

#### 1236. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12334` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12351) · [Before (L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12334)

```diff
-     for (const Ts of ss.tf) uQ(Ts, Qs)
+     for (const rx of xx.bO) QH(rx, Hx)
```

#### 1237. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12340-L12342` → after: `L12357-L12359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12357-L12359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12357-L12359) · [Before (L12340-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12340-L12342)

```diff
-       af: Ts,
-       Bf: ws,
-       Of: Ds
+       DO: rx,
+       oO: Kx,
+       iO: hx
```

#### 1238. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12344-L12345` → after: `L12361-L12362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12361-L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12361-L12362) · [Before (L12344-L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12344-L12345)

```diff
-     if (void 0 === (0, hQ.J)(fs, Qs)) throw new Error(`Custom world-gen cave decoration blockName "${fs}" not found in blockMetadata`);
-     if (!Ts && !ws && !Ds) throw new Error(`Custom world-gen cave decoration "${fs}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (void 0 === (0, YH.I)(Ox, Hx)) throw new Error(`Custom world-gen cave decoration blockName "${Ox}" not found in blockMetadata`);
+     if (!rx && !Kx && !hx) throw new Error(`Custom world-gen cave decoration "${Ox}" must allow at least one of floor/walls/ceiling anchoring`);
```

#### 1239. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12348-L12349` → after: `L12365-L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12365-L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12365-L12366) · [Before (L12348-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12348-L12349)

```diff
-     if (Ds && tQ(fs, "meta|rot1|top", Qs), JQ(ss.Af, fs, "Af"), JQ(ss.Mf, fs, "Mf"), !Number.isInteger(ss.yf) || ss.yf < 0) throw new Error(`Custom world-gen cave decoration "${fs}" minPlacements must be a non-negative integer, got ${ss.yf}`);
-     if (!(0, hQ.O)(ss.ef) && (JQ(ss.ef.Nf, fs, "depthRamp.deepClusterChance"), ss.ef.Gf <= ss.ef.jf)) throw new Error(`Custom world-gen cave decoration "${fs}" deepY must be strictly smaller than shallowY, but ${ss.ef.Gf} <= ${ss.ef.jf} `)
+     if (hx && GH(Ox, "meta|rot1|top", Hx), bH(xx.XO, Ox, "XO"), bH(xx.IO, Ox, "IO"), !Number.isInteger(xx.jO) || xx.jO < 0) throw new Error(`Custom world-gen cave decoration "${Ox}" minPlacements must be a non-negative integer, got ${xx.jO}`);
+     if (!(0, YH.O)(xx.AO) && (bH(xx.AO.aO, Ox, "depthRamp.deepClusterChance"), xx.AO.PO <= xx.AO.zO)) throw new Error(`Custom world-gen cave decoration "${Ox}" deepY must be strictly smaller than shallowY, but ${xx.AO.PO} <= ${xx.AO.zO} `)
```

#### 1240. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12353-L12354` → after: `L12370-L12371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12370-L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12370-L12371) · [Before (L12353-L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12353-L12354)

```diff
-     const Ts = `${ss}|${Qs}`;
-     if (void 0 === (0, hQ.J)(Ts, fs)) throw new Error(`Custom world-gen cave decoration "${ss}" is missing directional variant "${Ts}" required for wall/ceiling anchoring`)
+     const rx = `${xx}|${Hx}`;
+     if (void 0 === (0, YH.I)(rx, Ox)) throw new Error(`Custom world-gen cave decoration "${xx}" is missing directional variant "${rx}" required for wall/ceiling anchoring`)
```

#### 1241. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12358` → after: `L12375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12375) · [Before (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12358)

```diff
-     if (ss < 0 || ss > 1) throw new Error(`Custom world-gen cave decoration "${Qs}" ${fs} must be in [0, 1], got ${ss}`)
+     if (xx < 0 || xx > 1) throw new Error(`Custom world-gen cave decoration "${Hx}" ${Ox} must be in [0, 1], got ${xx}`)
```

#### 1242. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12362-L12368` → after: `L12379-L12385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12379-L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12379-L12385) · [Before (L12362-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12362-L12368)

```diff
-     if (ss.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${ss.frequency}`);
-     if (void 0 === (0, hQ.J)(ss.hf, Qs)) throw new Error(`Custom world-gen biome topsoilBlock "${ss.hf}" not found in blockMetadata`);
-     if (void 0 === (0, hQ.J)(ss.Zf, Qs)) throw new Error(`Custom world-gen biome lowsoilBlock "${ss.Zf}" not found in blockMetadata`);
-     if (0 === ss.Lf.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const fs of ss.Lf) {
-       if (fs.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${fs.frequency}`);
-       if (void 0 === (0, hQ.J)(fs.blockName, Qs)) throw new Error(`Custom world-gen biome stoneType blockName "${fs.blockName}" not found in blockMetadata`)
+     if (xx.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${xx.frequency}`);
+     if (void 0 === (0, YH.I)(xx.FO, Hx)) throw new Error(`Custom world-gen biome topsoilBlock "${xx.FO}" not found in blockMetadata`);
+     if (void 0 === (0, YH.I)(xx.uO, Hx)) throw new Error(`Custom world-gen biome lowsoilBlock "${xx.uO}" not found in blockMetadata`);
+     if (0 === xx.dO.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const Ox of xx.dO) {
+       if (Ox.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Ox.frequency}`);
+       if (void 0 === (0, YH.I)(Ox.blockName, Hx)) throw new Error(`Custom world-gen biome stoneType blockName "${Ox.blockName}" not found in blockMetadata`)
```

#### 1243. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12373-L12377` → after: `L12390-L12394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12390-L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12390-L12394) · [Before (L12373-L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12373-L12377)

```diff
-     if (void 0 === (0, hQ.J)(ss.blockName, Qs)) throw new Error(`Custom world-gen ore blockName "${ss.blockName}" not found in blockMetadata`);
-     if (ss.radius < 0) throw new Error(`Custom world-gen ore "${ss.blockName}" radius must be >= 0, got ${ss.radius}`);
-     if (ss.rf <= 0) throw new Error(`Custom world-gen ore "${ss.blockName}" minDistBetweenDeposits must be > 0, got ${ss.rf}`);
-     if (ss.Tf > ss.wf) throw new Error(`Custom world-gen ore "${ss.blockName}" minY (${ss.Tf}) must be <= maxY (${ss.wf})`);
-     if (ss.uf < 0 || ss.uf > 1) throw new Error(`Custom world-gen ore "${ss.blockName}" spawnChance must be in [0, 1], got ${ss.uf}`)
+     if (void 0 === (0, YH.I)(xx.blockName, Hx)) throw new Error(`Custom world-gen ore blockName "${xx.blockName}" not found in blockMetadata`);
+     if (xx.radius < 0) throw new Error(`Custom world-gen ore "${xx.blockName}" radius must be >= 0, got ${xx.radius}`);
+     if (xx.QO <= 0) throw new Error(`Custom world-gen ore "${xx.blockName}" minDistBetweenDeposits must be > 0, got ${xx.QO}`);
+     if (xx.HO > xx.OO) throw new Error(`Custom world-gen ore "${xx.blockName}" minY (${xx.HO}) must be <= maxY (${xx.OO})`);
+     if (xx.mO < 0 || xx.mO > 1) throw new Error(`Custom world-gen ore "${xx.blockName}" spawnChance must be in [0, 1], got ${xx.mO}`)
```

#### 1244. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12383-L12386` → after: `L12400-L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12400-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12400-L12403) · [Before (L12383-L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12383-L12386)

```diff
-       rf: 10,
-       Tf: -98,
-       wf: -78,
-       uf: .4
+       QO: 10,
+       HO: -98,
+       OO: -78,
+       mO: .4
```

#### 1245. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12391-L12394` → after: `L12408-L12411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12408-L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12408-L12411) · [Before (L12391-L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12391-L12394)

```diff
-       rf: 6,
-       Tf: -40,
-       wf: 20,
-       uf: .6
+       QO: 6,
+       HO: -40,
+       OO: 20,
+       mO: .6
```

#### 1246. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12398-L12401` → after: `L12415-L12418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12415-L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12415-L12418) · [Before (L12398-L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12398-L12401)

```diff
-       rf: 10,
-       Tf: -75,
-       wf: -55,
-       uf: .4
+       QO: 10,
+       HO: -75,
+       OO: -55,
+       mO: .4
```

#### 1247. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12405` → after: `L12422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12422) · [Before (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12405)

```diff
-       Vf: null
+       eO: null
```

#### 1248. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12408` → after: `L12425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12425) · [Before (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12408)

```diff
-     [IQ]: () => fs(42077).c
+     [mH]: () => Ox(42380).b
```

#### 1249. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12432` → after: `L12449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12449) · [Before (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12432)

```diff
-       if (!XQ.includes(Qs)) throw new Error(`Invalid port offset "${ss}". Must be one of: ${XQ.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!BH.includes(Hx)) throw new Error(`Invalid port offset "${xx}". Must be one of: ${BH.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 1250. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12510` → after: `L12527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12527) · [Before (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12510)

```diff
-     const Qs = gQ() ? SQ : sf;
+     const Hx = LH() ? kH : yH;
```

#### 1251. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12919` → after: `L12936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12936) · [Before (L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12919)

```diff
-     if (Kf.has(ss)) throw new Error(`Duplicate leave code: ${ss}`);
+     if (KO.has(xx)) throw new Error(`Duplicate leave code: ${xx}`);
```

#### 1252. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12942` → after: `L12959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12959) · [Before (L12942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12942)

```diff
-     return ss === Qs ? Ds + Ts * Ts <= ss * ss : ss > Qs ? Math.abs(Ts) <= Qs && Ds + Ts * Ts <= ss * ss : Ds <= ss * ss && Ds + Ts * Ts <= Qs * Qs
+     return xx === Hx ? hx + rx * rx <= xx * xx : xx > Hx ? Math.abs(rx) <= Hx && hx + rx * rx <= xx * xx : hx <= xx * xx && hx + rx * rx <= Hx * Hx
```

#### 1253. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12960` → after: `L12977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12977) · [Before (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12960)

```diff
-     const ss = Promise.all([fs.e(86), fs.e(90), fs.e(87), fs.e(88), fs.e(89), fs.e(83)]).then((() => fs(42178))).then((ss => {
+     const xx = Promise.all([Ox.e(86), Ox.e(90), Ox.e(87), Ox.e(88), Ox.e(89), Ox.e(83)]).then((() => Ox(42484))).then((xx => {
```

#### 1254. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12973` → after: `L12990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12990) · [Before (L12973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12973)

```diff
-         } = Qs, Ks = 0, ls = null, Fs = null, vs = null, Hs = new Uint16Array(0), as = !1, Bs = !1;
+         } = Hx, cx = 0, Jx = null, tx = null, Sx = null, ox = new Uint16Array(0), ix = !1, Xx = !1;
```

#### 1255. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13003` → after: `L13020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13020) · [Before (L13003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13003)

```diff
-               reason: `its memory stats trapped (${String(Qs)})`
+               reason: `its memory stats trapped (${String(Hx)})`
```

#### 1256. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13009` → after: `L13026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13026) · [Before (L13009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13009)

```diff
-               const fs = Fs.VM();
+               const Ox = tx.JA();
```

#### 1257. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13012` → after: `L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13029) · [Before (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13012)

```diff
-                 return String.fromCharCode(...new Uint8Array(rs().buffer, ss.EM(), 32))
+                 return String.fromCharCode(...new Uint8Array(Mx().buffer, xx.tA(), 32))
```

#### 1258. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13014` → after: `L13031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13031) · [Before (L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13014)

```diff
-               return as = !0, Ts
+               return ix = !0, rx
```

#### 1259. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13025` → after: `L13042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13042) · [Before (L13025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13025)

```diff
-               Ks = Ms.BH, Hs = new Uint16Array(Ks * Ks * Ks),
+               cx = Nx.Ro, ox = new Uint16Array(cx * cx * cx),
```

#### 1260. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13034` → after: `L13051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13051) · [Before (L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13034)

```diff
-                           reason: `the memory ceiling was not set (${String(Ts)})`
+                           reason: `the memory ceiling was not set (${String(rx)})`
```

#### 1261. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13038` → after: `L13055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13055) · [Before (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13038)

```diff
-                         Fs = new(kQ().mM)
+                         tx = new(WH().hA)
```

#### 1262. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13042` → after: `L13059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13059) · [Before (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13042)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(Ts)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(rx)})`
```

#### 1263. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13052` → after: `L13069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13069) · [Before (L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13052)

```diff
-                           reason: `${af} (${String(Qs)})`
+                           reason: `${DO} (${String(Hx)})`
```

#### 1264. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13057` → after: `L13074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13074) · [Before (L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13057)

```diff
-                       reason: `wasm did not start (${ds()})`
+                       reason: `wasm did not start (${Gx()})`
```

#### 1265. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13061` → after: `L13078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13078) · [Before (L13061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13061)

```diff
-                     reason: `chunk size ${Ks} is not the encoder's 32`
+                     reason: `chunk size ${cx} is not the encoder's 32`
```

#### 1266. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13072` → after: `L13089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13089) · [Before (L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13072)

```diff
-                 vs = new ZQ(Ks, ls.blockMetadata, ls.itemMetadata, ss.RQ, !1, ss.oQ, ss.sf, Ts, As)
+                 Sx = new FH(cx, Jx.blockMetadata, Jx.itemMetadata, xx.gH, !1, xx.CH, xx.yH, rx, jx)
```

#### 1267. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13088` → after: `L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13105) · [Before (L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13088)

```diff
-                 as = !1;
+                 ix = !1;
```

#### 1268. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13095` → after: `L13112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13112) · [Before (L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13095)

```diff
-                 if (!Bs && Ms && as) try {
+                 if (!Xx && Nx && ix) try {
```

#### 1269. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13097` → after: `L13114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13114) · [Before (L13097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13097)

```diff
-                     const fs = ss.zM(),
+                     const Ox = xx.SA(),
```

#### 1270. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13099` → after: `L13116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13116) · [Before (L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13099)

```diff
-                       ws = Qs.byteLength >= Ts ? Qs : new ArrayBuffer(Ts),
+                       Kx = Hx.byteLength >= rx ? Hx : new ArrayBuffer(rx),
```

#### 1271. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13102` → after: `L13119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13119) · [Before (L13102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13102)

```diff
-                     return Ks.set(new Uint8Array(Ds, ss.EM(), zQ)), Ks.set(new Uint8Array(Ds, ss.YM(), fs), zQ), {
+                     return cx.set(new Uint8Array(hx, xx.tA(), UH)), cx.set(new Uint8Array(hx, xx.DA(), Ox), UH), {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   38127: (ss, Qs, fs) => {
+   38441: (xx, Hx, Ox) => {
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6)

```diff
-       b: () => ws
+       c: () => Kx
```

#### 3. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L44)

```diff
-           if (Qs > 0 && fs.searchParams.set("cache-bust", `${Date.now()}-${Qs}`), await this.fetchWhole(fs, ss)) return this.scriptUrl = fs, !0;
+           if (Hx > 0 && Ox.searchParams.set("cache-bust", `${Date.now()}-${Hx}`), await this.fetchWhole(Ox, xx)) return this.scriptUrl = Ox, !0;
```

#### 4. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L86)

```diff
-   55464: (ss, Qs, fs) => {
+   56030: (xx, Hx, Ox) => {
```

#### 5. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L94)

```diff
-     const Ts = new(fs(38127).b)(new URL(fs.p + fs.u(84), fs.b), {
+     const rx = new(Ox(38441).c)(new URL(Ox.p + Ox.u(84), Ox.b), {
```

## `bloxd.io` · `bundles/bloxd.io/main.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/main.js` (2099 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1. `bundles/bloxd.io/main.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1)

```diff
- /*! For license information please see qj933q.main.ae719458.js.LICENSE.txt */
+ /*! For license information please see 2goem.main.1258214c.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/main.js` (Changed code · before: `L5-L7` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5-L7) · [Before (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5-L7)

```diff
-             $: () => ts,
-             D: () => Ls,
-             G: () => zs,
+             A: () => Kx,
+             C: () => Xx,
+             E: () => ox,
```

#### 3. `bundles/bloxd.io/main.js` (Changed code · before: `L9-L10` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L9-L10)

```diff
-             J: () => as,
-             N: () => cs,
+             L: () => dx,
```

#### 4. `bundles/bloxd.io/main.js` (Changed code · before: `L12` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L11) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L12)

```diff
-             R: () => Us,
+             Q: () => zx,
```

#### 5. `bundles/bloxd.io/main.js` (Changed code · before: `L16` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L15) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L16)

```diff
-             _: () => vs,
+             Z: () => Dx,
```

#### 6. `bundles/bloxd.io/main.js` (Changed code · before: `L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L17-L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L18)

```diff
-             e: () => Os,
+             c: () => Ix,
+             db: () => Tx,
```

#### 7. `bundles/bloxd.io/main.js` (Changed code · before: `L20-L24` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L20-L26) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L20-L24)

```diff
-             i: () => ys,
-             k: () => As,
-             n: () => ls,
-             r: () => Fs,
-             s: () => es,
+             gb: () => ax,
+             j: () => Ax,
+             jb: () => Sx,
+             m: () => jx,
+             mb: () => bx,
+             p: () => Jx,
+             qb: () => rx,
```

#### 8. `bundles/bloxd.io/main.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L40)

```diff
-             as = Object.getPrototypeOf,
+             ix = Object.getPrototypeOf,
```

#### 9. `bundles/bloxd.io/main.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L81)

```diff
-               return null === (ss = Gs(as(document.createEvent("Event")), "type")) || void 0 === ss ? void 0 : ss.get
+               return null === (xx = zx(ix(document.createEvent("Event")), "type")) || void 0 === xx ? void 0 : xx.get
```

#### 10. `bundles/bloxd.io/main.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L141)

```diff
-         }, , , , , , , (ss, Qs, fs) => {
+         }, , (xx, Hx, Ox) => {
```

#### 11. `bundles/bloxd.io/main.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L143)

```diff
-             b: () => ls
+             c: () => Jx
```

#### 12. `bundles/bloxd.io/main.js` (Changed code · before: `L145-L146` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L145-L146) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L145-L146)

```diff
-           var Ts = fs(20),
-             ws = fs(821);
+           var rx = Ox(17),
+             Kx = Ox(905);
```

#### 13. `bundles/bloxd.io/main.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L168)

```diff
-             (Ts.d.set({
+             (rx.b.set({
```

#### 14. `bundles/bloxd.io/main.js` (Changed code · before: `L171-L172` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L171-L172) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L171-L172)

```diff
-           })), "VConsole" in window && (0, ws.d)()
-         }, , , , , (ss, Qs, fs) => {
+           })), "VConsole" in window && (0, Kx.e)()
+         }, , , , , , , (xx, Hx, Ox) => {
```

#### 15. `bundles/bloxd.io/main.js` (Changed code · before: `L177-L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L178) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L177-L178)

```diff
-             l: () => CQ,
-             o: () => ZQ
+             k: () => dH
```

#### 16. `bundles/bloxd.io/main.js` (Changed code · before: `L180-L185` → after: `L180-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L180-L185) · [Before (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L180-L185)

```diff
-           var Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs, us, Is, ps, xs, qs, ms, is, Vs, Es, zs, Ys = fs(28),
-             gs = fs(340),
-             bs = fs(351),
-             Ws = fs(34),
-             Xs = fs(51),
-             Rs = fs(32),
+           var rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx, Qx, mx, sx, nx, lx, ex, px, Ex, Rx, Ux, qx = Ox(21),
+             Lx = Ox(390),
+             Vx = Ox(409),
+             wx = Ox(29),
+             Bx = Ox(59),
+             Zx = Ox(24),
```

#### 17. `bundles/bloxd.io/main.js` (Changed code · before: `L187-L192` → after: `L187-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L187-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L187-L197) · [Before (L187-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L187-L192)

```diff
-             os = fs(53),
-             Ss = fs(73),
-             sQ = fs(101),
-             QQ = fs(247),
-             fQ = fs(322),
-             TQ = fs(326),
+             Cx = Ox(64),
+             kx = Ox(83),
+             yx = Ox(99),
+             vx = Ox(282),
+             xH = Ox(369),
+             HH = Ox(373),
+             OH = Ox(381),
+             rH = Ox(739),
+             KH = Ox(120),
+             hH = Ox(757),
+             cH = Ox(769),
```

#### 18. `bundles/bloxd.io/main.js` (Changed code · before: `L194-L201` → after: `L199-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L199-L203) · [Before (L194-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L194-L201)

```diff
-             DQ = fs(656),
-             KQ = fs(115),
-             lQ = fs(667),
-             FQ = fs(676),
-             vQ = fs(288),
-             UQ = fs(764),
-             HQ = fs(768),
-             aQ = fs(776);
+             tH = Ox(840),
+             SH = Ox(835),
+             DH = Ox(857),
+             oH = Ox(864),
+             iH = Ox(869);
```

#### 19. `bundles/bloxd.io/main.js` (Changed code · before: `L206-L211` → after: `L208-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L208-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L208-L214) · [Before (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L206-L211)

```diff
-             if (!0 === Ws.k.getItem(KQ.G)) return "old_intel_driver";
-             if (lQ.i && !0 === Ws.k.getItem(KQ.F)) return "intel_gen9";
-             if (FQ.G && (0, lQ.c)(Ws.k.getItem(KQ.D))) return "gpu_class_webgl";
-             if (FQ.G && !0 === Ws.k.getItem(KQ.O)) return "gpu_wasm_arm";
-             const ss = FQ.G ? null : (0, lQ.m)();
-             return 26 === ss && (0, lQ.q)((0, vQ.c)()) ? "safari_26" : 27 === ss && (0, lQ.s)((0, vQ.c)()) ? "safari_27" : (0, wQ.H)() ? "off_after_loss" : (0, fQ.f)() ? "few_wasm_memories" : null
+             if (!0 === wx.g.getItem(KH.E)) return "old_intel_driver";
+             if (hH.i && !0 === wx.g.getItem(KH.B)) return "intel_gen9";
+             if (cH.G && (0, hH.c)(wx.g.getItem(KH.A))) return "gpu_class_webgl";
+             if (cH.G && !0 === wx.g.getItem(KH.H)) return "gpu_wasm_arm";
+             if (!cH.G && (0, SH.g)()) return "safari_27";
+             const xx = cH.G ? null : (0, hH.j)();
+             return 26 === xx && (0, hH.l)((0, JH.b)()) ? "safari_26" : 27 === xx && (0, hH.p)((0, JH.b)()) ? "safari_27" : (0, OH.I)() ? "off_after_loss" : (0, xH.i)() ? "few_wasm_memories" : null
```

#### 20. `bundles/bloxd.io/main.js` (Changed code · before: `L215` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L218) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L215)

```diff
-             return lQ.w && null === OQ()
+             return hH.s && null === IH()
```

#### 21. `bundles/bloxd.io/main.js` (Changed code · before: `L218-L219` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L221-L222) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L218-L219)

```diff
-           const yQ = lQ.w && null === MQ;
-           let eQ = null === Ws.k.getItem(gs.wc);
+           const AH = hH.s && null === NH;
+           let fH = null === wx.g.getItem(Lx.bc);
```

#### 22. `bundles/bloxd.io/main.js` (Changed code · before: `L232-L233` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L235-L236) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L232-L233)

```diff
-             soundVolume: (0, Xs.b)(),
-             musicVolume: null !== (Ts = Ws.k.getItem("musicVol")) && void 0 !== Ts ? Ts : .5,
+             soundVolume: (0, Bx.d)(),
+             musicVolume: null !== (rx = wx.g.getItem("musicVol")) && void 0 !== rx ? rx : .5,
```

#### 23. `bundles/bloxd.io/main.js` (Changed code · before: `L249-L250` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L252-L253) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L249-L250)

```diff
-               const ss = Ws.k.getItem("showDistantNametags");
-               return "boolean" === typeof ss ? ss : null
+               const xx = wx.g.getItem("showDistantNametags");
+               return "boolean" === typeof xx ? xx : null
```

#### 24. `bundles/bloxd.io/main.js` (Changed code · before: `L264-L265` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L267-L268) · [Before (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L264-L265)

```diff
-             showDebugOverlay: null !== (ws = Ws.k.getItem("showDebugOverlay")) && void 0 !== ws && ws,
-             enabledDebugFeatures: null !== (Ds = Ws.k.getItem("enabledDebugFeatures")) && void 0 !== Ds ? Ds : {},
+             showDebugOverlay: null !== (Kx = wx.g.getItem("showDebugOverlay")) && void 0 !== Kx && Kx,
+             enabledDebugFeatures: null !== (hx = wx.g.getItem("enabledDebugFeatures")) && void 0 !== hx ? hx : {},
```

#### 25. `bundles/bloxd.io/main.js` (Changed code · before: `L276-L279` → after: `L279-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L279-L282) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L276-L279)

```diff
-               useProfanityFilter: null === (Ks = Ws.k.getItem("UseProfanityFilter")) || void 0 === Ks || Ks,
-               showChat: null === (ls = Ws.k.getItem("showChat")) || void 0 === ls || ls,
-               showNewItemIndicator: null === (Fs = Ws.k.getItem("showNewItemIndicator")) || void 0 === Fs || Fs,
-               showFriendOnlineToasts: null === (vs = Ws.k.getItem("showFriendOnlineToasts")) || void 0 === vs || vs,
+               useProfanityFilter: null === (cx = wx.g.getItem("UseProfanityFilter")) || void 0 === cx || cx,
+               showChat: null === (Jx = wx.g.getItem("showChat")) || void 0 === Jx || Jx,
+               showNewItemIndicator: null === (tx = wx.g.getItem("showNewItemIndicator")) || void 0 === tx || tx,
+               showFriendOnlineToasts: null === (Sx = wx.g.getItem("showFriendOnlineToasts")) || void 0 === Sx || Sx,
```

#### 26. `bundles/bloxd.io/main.js` (Changed code · before: `L282-L283` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L285-L286) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L282-L283)

```diff
-                 const Qs = Ws.k.getItem("friendRequestNotifications");
-                 return null !== (ss = UQ.e.find((ss => ss === Qs))) && void 0 !== ss ? ss : "toastAndTray"
+                 const Hx = wx.g.getItem("friendRequestNotifications");
+                 return null !== (xx = DH.c.find((xx => xx === Hx))) && void 0 !== xx ? xx : "toastAndTray"
```

#### 27. `bundles/bloxd.io/main.js` (Changed code · before: `L285-L305` → after: `L288-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L288-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L288-L308) · [Before (L285-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L285-L305)

```diff
-               touchscreenSensitivity: null !== (Us = Ws.k.getItem("touchscreenSensitivity")) && void 0 !== Us ? Us : 150,
-               mouseSensitivity: null !== (Hs = Ws.k.getItem("mouseSensitivity")) && void 0 !== Hs ? Hs : 15,
-               showCoordinates: null !== (as = Ws.k.getItem("showCoordinates")) && void 0 !== as && as,
-               showChunkCoordinates: null !== (Bs = Ws.k.getItem("showChunkCoordinates")) && void 0 !== Bs && Bs,
-               showFPS: null !== (Os = Ws.k.getItem("showFPS")) && void 0 !== Os && Os,
-               disableBunnyHopping: null !== (As = Ws.k.getItem("disableBunnyHopping")) && void 0 !== As && As,
-               disableTexAtlas: null !== (Ms = Ws.k.getItem("disableTexAtlas")) && void 0 !== Ms && Ms,
-               disableFullscreen: null !== (ys = Ws.k.getItem("disableFullscreen")) && void 0 !== ys && ys,
-               ezBridging: null === (es = Ws.k.getItem("ezBridging")) || void 0 === es || es,
-               ezTowering: null === (ns = Ws.k.getItem("ezTowering")) || void 0 === ns || ns,
-               crouchIsToggle: null !== (Ns = Ws.k.getItem("crouchIsToggle")) && void 0 !== Ns && Ns,
-               vibration: null === (cs = Ws.k.getItem("vibration")) || void 0 === cs || cs,
-               hideUiIsToggle: null !== (Gs = Ws.k.getItem("hideUiIsToggle")) && void 0 !== Gs && Gs,
-               enableLighting: null !== (Cs = Ws.k.getItem("enableLighting")) && void 0 !== Cs && Cs,
-               showFog: null !== (ks = Ws.k.getItem("showFog")) && void 0 !== ks && ks,
-               fogChunkDistance: null !== (hs = Ws.k.getItem("fogChunkDistance")) && void 0 !== hs ? hs : 2,
- ... (5 more removed lines; see GitHub link above)
+               touchscreenSensitivity: null !== (Dx = wx.g.getItem("touchscreenSensitivity")) && void 0 !== Dx ? Dx : 150,
+               mouseSensitivity: null !== (ox = wx.g.getItem("mouseSensitivity")) && void 0 !== ox ? ox : 15,
+               showCoordinates: null !== (ix = wx.g.getItem("showCoordinates")) && void 0 !== ix && ix,
+               showChunkCoordinates: null !== (Xx = wx.g.getItem("showChunkCoordinates")) && void 0 !== Xx && Xx,
+               showFPS: null !== (Ix = wx.g.getItem("showFPS")) && void 0 !== Ix && Ix,
+               disableBunnyHopping: null !== (jx = wx.g.getItem("disableBunnyHopping")) && void 0 !== jx && jx,
+               disableTexAtlas: null !== (Nx = wx.g.getItem("disableTexAtlas")) && void 0 !== Nx && Nx,
+               disableFullscreen: null !== (Ax = wx.g.getItem("disableFullscreen")) && void 0 !== Ax && Ax,
+               ezBridging: null === (fx = wx.g.getItem("ezBridging")) || void 0 === fx || fx,
+               ezTowering: null === (Tx = wx.g.getItem("ezTowering")) || void 0 === Tx || Tx,
+               crouchIsToggle: null !== (ax = wx.g.getItem("crouchIsToggle")) && void 0 !== ax && ax,
+               vibration: null === (Px = wx.g.getItem("vibration")) || void 0 === Px || Px,
+               hideUiIsToggle: null !== (zx = wx.g.getItem("hideUiIsToggle")) && void 0 !== zx && zx,
+               enableLighting: null !== (Wx = wx.g.getItem("enableLighting")) && void 0 !== Wx && Wx,
+               showFog: null !== (Yx = wx.g.getItem("showFog")) && void 0 !== Yx && Yx,
+               fogChunkDistance: null !== (Fx = wx.g.getItem("fogChunkDistance")) && void 0 !== Fx ? Fx : 2,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/main.js` (Changed code · before: `L309-L319` → after: `L312-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L312-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L312-L322) · [Before (L309-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L309-L319)

```diff
-               useWebGpu: null !== (us = Ws.k.getItem(gs.wc)) && void 0 !== us ? us : yQ,
-               pixelScale: null !== (Is = Ws.k.getItem("pixelScale")) && void 0 !== Is ? Is : (0, sQ.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (ps = Ws.k.getItem("pixelSmoothing")) || void 0 === ps || ps,
-               showChunkBorders: null !== (xs = Ws.k.getItem("showChunkBorders")) && void 0 !== xs && xs,
-               showWeaponRaycasts: null !== (qs = Ws.k.getItem("showWeaponRaycasts")) && void 0 !== qs && qs,
-               chunkFadeIn: null === (ms = Ws.k.getItem("chunkFadeIn")) || void 0 === ms || ms,
-               enableClipping: null !== (is = Ws.k.getItem("enableClipping")) && void 0 !== is && is,
-               clipDurationSeconds: null !== (Vs = Ws.k.getItem("clipDurationSeconds")) && void 0 !== Vs ? Vs : HQ.f,
-               showSoundDirections: null !== (Es = Ws.k.getItem("showSoundDirections")) && void 0 !== Es && Es,
-               showTeamSymbols: null !== (zs = Ws.k.getItem("showTeamSymbols")) && void 0 !== zs && zs,
-               ...(0, aQ.h)()
+               useWebGpu: null !== (Qx = wx.g.getItem(Lx.bc)) && void 0 !== Qx ? Qx : AH,
+               pixelScale: null !== (mx = wx.g.getItem("pixelScale")) && void 0 !== mx ? mx : (0, yx.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (sx = wx.g.getItem("pixelSmoothing")) || void 0 === sx || sx,
+               showChunkBorders: null !== (nx = wx.g.getItem("showChunkBorders")) && void 0 !== nx && nx,
+               showWeaponRaycasts: null !== (lx = wx.g.getItem("showWeaponRaycasts")) && void 0 !== lx && lx,
+               chunkFadeIn: null === (ex = wx.g.getItem("chunkFadeIn")) || void 0 === ex || ex,
+               enableClipping: null !== (px = wx.g.getItem("enableClipping")) && void 0 !== px && px,
+               clipDurationSeconds: null !== (Ex = wx.g.getItem("clipDurationSeconds")) && void 0 !== Ex ? Ex : oH.h,
+               showSoundDirections: null !== (Rx = wx.g.getItem("showSoundDirections")) && void 0 !== Rx && Rx,
+               showTeamSymbols: null !== (Ux = wx.g.getItem("showTeamSymbols")) && void 0 !== Ux && Ux,
+               ...(0, iH.g)()
```

#### 29. `bundles/bloxd.io/main.js` (Changed code · before: `L326` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L329) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L326)

```diff
-             const fs = null !== (Qs = Ws.k.getItem(TQ.c)) && void 0 !== Qs ? Qs : (0, QQ.j)();
+             const Ox = null !== (Hx = wx.g.getItem(HH.d)) && void 0 !== Hx ? Hx : (0, vx.k)();
```

#### 30. `bundles/bloxd.io/main.js` (Changed code · before: `L336` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L339) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L336)

```diff
-             return null !== Ws.k.getItem(TQ.c)
+             return null !== wx.g.getItem(HH.d)
```

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L342` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L345) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L342)

```diff
-               for (const Qs in ss) Ys.k.oU(`appManagerUpdated|${Qs}`, ss[Qs])
+               for (const Hx in xx) qx.j.ao(`appManagerUpdated|${Hx}`, xx[Hx])
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L356` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L359) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L356)

```diff
-               for (const Ds in ss)(0, bs.me)(nQ[Ds], ss[Ds]) || (Qs[Ds] = ss[Ds], fs = !0);
+               for (const hx in xx)(0, Vx.Yd)(TH[hx], xx[hx]) || (Hx[hx] = xx[hx], Ox = !0);
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L363` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L366) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L363)

```diff
-                 Ws.k.setItem("UseProfanityFilter", ss.useProfanityFilter), Ws.k.setItem("showChat", ss.showChat), Ws.k.setItem("showNewItemIndicator", ss.showNewItemIndicator), Ws.k.setItem("showFriendOnlineToasts", ss.showFriendOnlineToasts), Ws.k.setItem("friendRequestNotificat … [truncated]
+                 wx.g.setItem("UseProfanityFilter", xx.useProfanityFilter), wx.g.setItem("showChat", xx.showChat), wx.g.setItem("showNewItemIndicator", xx.showNewItemIndicator), wx.g.setItem("showFriendOnlineToasts", xx.showFriendOnlineToasts), wx.g.setItem("friendRequestNotificat … [truncated]
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L365` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L368) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L365)

```diff
-               void 0 !== Qs.soundVolume && Ws.k.setItem("soundVol", Qs.soundVolume), void 0 !== Qs.musicVolume && Ws.k.setItem("musicVol", Qs.musicVolume), void 0 !== Qs.showDistantNametags && Ws.k.setItem("showDistantNametags", Qs.showDistantNametags), void 0 !== Qs.showDebugOve … [truncated]
+               void 0 !== Hx.soundVolume && wx.g.setItem("soundVol", Hx.soundVolume), void 0 !== Hx.musicVolume && wx.g.setItem("musicVol", Hx.musicVolume), void 0 !== Hx.showDistantNametags && wx.g.setItem("showDistantNametags", Hx.showDistantNametags), void 0 !== Hx.showDebugOve … [truncated]
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L377` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L380) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L377)

```diff
-                 openEverythingMenuName: gs.p.SETTINGS,
+                 openEverythingMenuName: Lx.m.SETTINGS,
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L382-L383` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L385-L386) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L382-L383)

```diff
-               const Qs = cQ() ? null : (0, QQ.d)(ss);
-               return null !== Qs && void 0 !== Qs ? Qs : nQ.clientEscMenuOptions.antiAliasing
+               var Hx;
+               return PH() ? TH.clientEscMenuOptions.antiAliasing : null !== (Hx = (0, vx.d)(xx)) && void 0 !== Hx ? Hx : (0, vx.k)()
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L385` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L388) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L385)

```diff
-             followGameGpu(ss) {
+             followGameGpu(xx, Hx) {
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L387-L388` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L390-L391) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L387-L388)

```diff
-               const Qs = cQ() ? nQ.clientEscMenuOptions.antiAliasing : (0, QQ.j)();
-               if (Qs !== nQ.clientEscMenuOptions.antiAliasing) {
+               let Ox = TH.clientEscMenuOptions.antiAliasing;
+               if (PH() || (Ox = null !== Hx && void 0 !== Hx ? Hx : (0, vx.k)()), Ox !== TH.clientEscMenuOptions.antiAliasing) {
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L411` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L414) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L411)

```diff
-               let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, wQ.q)(),
+               let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, OH.p)(),
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L415` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L418) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L415)

```diff
-               return (0, wQ.H)() && !0 === Ws.k.getItem(gs.wc) && Ws.k.removeItem(gs.wc), Ts
+               return (0, OH.I)() && !0 === wx.g.getItem(Lx.bc) && wx.g.removeItem(Lx.bc), rx
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L418` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L421) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L418)

```diff
-               (0, DQ.c)(ss) && (0, wQ.H)() && eQ && nQ.clientEscMenuOptions.useWebGpu && (MQ = OQ(), this.setEscMenuOptionsUnstored({
+               (0, rH.e)(xx) && (0, OH.I)() && fH && TH.clientEscMenuOptions.useWebGpu && (NH = IH(), this.setEscMenuOptionsUnstored({
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L426` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L429) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L426)

```diff
-               return (0, wQ.R)() || !0 === Ws.k.getItem(KQ.G) || (0, fQ.f)()
+               return (0, OH.O)() || !0 === wx.g.getItem(KH.E) || (0, xH.i)()
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L429` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L432) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L429)

```diff
-               return (0, wQ.H)()
+               return (0, OH.I)()
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L432` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L435) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L432)

```diff
-               return eQ ? MQ : null
+               return fH ? NH : null
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L435` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L438) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L435)

```diff
-               !0 === Ws.k.getItem(KQ.G) && (0, sQ.hasUsableWebGpuAdapter)()
+               !0 === wx.g.getItem(KH.E) && (0, yx.hasUsableWebGpuAdapter)()
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L479` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L482) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L479)

```diff
-         }, , , , , , , , (ss, Qs, fs) => {
+         }, , , , (xx, Hx, Ox) => {
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L484` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L486-L487) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L484)

```diff
-             k: () => vs,
+             h: () => Dx,
+             j: () => Sx,
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L487` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L490) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L487)

```diff
-           var Ts = fs(32),
+           var rx = Ox(24),
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L497` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L500) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L497)

```diff
-               super(...arguments), this.Ay = !1, this.Gy = [], this.jy = {}
+               super(...arguments), this.XT = !1, this.jT = [], this.aT = {}
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L501` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L504) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L501)

```diff
-               this.Ay || !fs ? this.emit(ss, Qs) : this.Gy.push({
+               this.XT || !Ox ? this.emit(xx, Hx) : this.jT.push({
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L508-L509` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L511-L512) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L508-L509)

```diff
-               const Ts = this.Wy(ss, Qs);
-               return this.on(ss, Ts), this.jy[ss] = (null !== (fs = this.jy[ss]) && void 0 !== fs ? fs : 0) + 1, {
+               const rx = this.eT(xx, Hx);
+               return this.on(xx, rx), this.aT[xx] = (null !== (Ox = this.aT[xx]) && void 0 !== Ox ? Ox : 0) + 1, {
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L518` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L521) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L518)

```diff
-               const fs = this.Wy(ss, Qs);
+               const Ox = this.eT(xx, Hx);
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L527-L528` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L530-L531) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L527-L528)

```diff
-                 fs = this.jy[Qs];
-               fs > 1 ? this.jy[Qs] = fs - 1 : 1 === fs && delete this.jy[Qs]
+                 Ox = this.aT[Hx];
+               Ox > 1 ? this.aT[Hx] = Ox - 1 : 1 === Ox && delete this.aT[Hx]
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L535` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L538) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L535)

```diff
-                   console.error(`Error in PubSub listener for event ${ss}:`, Ts)
+                   console.error(`Error in PubSub listener for event ${xx}:`, rx)
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L540` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L543) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L540)

```diff
-               this.Ay = ss, ss && (this.Gy.forEach((ss => {
+               this.XT = xx, xx && (this.jT.forEach((xx => {
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L545-L546` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L548-L549) · [Before (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L545-L546)

```diff
-                 this.oU(Qs, fs)
-               })), this.Gy = [])
+                 this.ao(Hx, Ox)
+               })), this.jT = [])
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L549` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L552) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L549)

```diff
-               this.Gy = []
+               this.jT = []
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L555` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L558) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L555)

```diff
-             vs.Sy(!0)
+             Sx.qT(!0)
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L564` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L567) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L564)

```diff
-         }, , , , ss => {
+         }, , , xx => {
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L571` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L574) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L571)

```diff
-             this.DH = ss, this.context = Qs, this.once = fs || !1
+             this.Go = xx, this.context = Hx, this.once = Ox || !1
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L577-L578` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L580-L581) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L577-L578)

```diff
-               Fs = fs ? fs + Qs : Qs;
-             return ss._events[Fs] ? ss._events[Fs].DH ? ss._events[Fs] = [ss._events[Fs], ls] : ss._events[Fs].push(ls) : (ss._events[Fs] = ls, ss._eventsCount++), ss
+               tx = Ox ? Ox + Hx : Hx;
+             return xx._events[tx] ? xx._events[tx].Go ? xx._events[tx] = [xx._events[tx], Jx] : xx._events[tx].push(Jx) : (xx._events[tx] = Jx, xx._eventsCount++), xx
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L582` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L585) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L582)

```diff
-             0 === --ss._eventsCount ? ss._events = new Ts : delete ss._events[Qs]
+             0 === --xx._eventsCount ? xx._events = new rx : delete xx._events[Hx]
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L594` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L597) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L594)

```diff
-             var Qs = fs ? fs + ss : ss,
+             var Hx = Ox ? Ox + xx : xx,
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L597-L598` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L600-L601) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L597-L598)

```diff
-             if (Ts.DH) return [Ts.DH];
-             for (var ws = 0, Ds = Ts.length, Ks = new Array(Ds); ws < Ds; ws++) Ks[ws] = Ts[ws].DH;
+             if (rx.Go) return [rx.Go];
+             for (var Kx = 0, hx = rx.length, cx = new Array(hx); Kx < hx; Kx++) cx[Kx] = rx[Kx].Go;
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L601` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L604) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L601)

```diff
-             var Qs = fs ? fs + ss : ss,
+             var Hx = Ox ? Ox + xx : xx,
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L603` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L606) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L603)

```diff
-             return Ts ? Ts.DH ? 1 : Ts.length : 0
+             return rx ? rx.Go ? 1 : rx.length : 0
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L605` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L608) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L605)

```diff
-             var ls = fs ? fs + ss : ss;
+             var Jx = Ox ? Ox + xx : xx;
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L609-L610` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L612-L613) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L609-L610)

```diff
-             if (Us.DH) {
-               switch (Us.once && this.removeListener(ss, Us.DH, void 0, !0), Hs) {
+             if (Dx.Go) {
+               switch (Dx.once && this.removeListener(xx, Dx.Go, void 0, !0), ox) {
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L612` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L615) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L612)

```diff
-                   return Us.DH.call(Us.context), !0;
+                   return Dx.Go.call(Dx.context), !0;
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L614` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L617) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L614)

```diff
-                   return Us.DH.call(Us.context, Qs), !0;
+                   return Dx.Go.call(Dx.context, Hx), !0;
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L616` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L619) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L616)

```diff
-                   return Us.DH.call(Us.context, Qs, Ts), !0;
+                   return Dx.Go.call(Dx.context, Hx, rx), !0;
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L618` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L621) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L618)

```diff
-                   return Us.DH.call(Us.context, Qs, Ts, ws), !0;
+                   return Dx.Go.call(Dx.context, Hx, rx, Kx), !0;
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L620` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L623) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L620)

```diff
-                   return Us.DH.call(Us.context, Qs, Ts, ws, Ds), !0;
+                   return Dx.Go.call(Dx.context, Hx, rx, Kx, hx), !0;
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L622` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L625) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L622)

```diff
-                   return Us.DH.call(Us.context, Qs, Ts, ws, Ds, Ks), !0
+                   return Dx.Go.call(Dx.context, Hx, rx, Kx, hx, cx), !0
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L625` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L628) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L625)

```diff
-               Us.DH.apply(Us.context, Fs)
+               Dx.Go.apply(Dx.context, tx)
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L627-L628` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L630-L631) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L627-L628)

```diff
-               var as, Bs = Us.length;
-               for (vs = 0; vs < Bs; vs++) switch (Us[vs].once && this.removeListener(ss, Us[vs].DH, void 0, !0), Hs) {
+               var ix, Xx = Dx.length;
+               for (Sx = 0; Sx < Xx; Sx++) switch (Dx[Sx].once && this.removeListener(xx, Dx[Sx].Go, void 0, !0), ox) {
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L630` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L633) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L630)

```diff
-                   Us[vs].DH.call(Us[vs].context);
+                   Dx[Sx].Go.call(Dx[Sx].context);
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L633` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L636) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L633)

```diff
-                   Us[vs].DH.call(Us[vs].context, Qs);
+                   Dx[Sx].Go.call(Dx[Sx].context, Hx);
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L636` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L639) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L636)

```diff
-                   Us[vs].DH.call(Us[vs].context, Qs, Ts);
+                   Dx[Sx].Go.call(Dx[Sx].context, Hx, rx);
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L639` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L642) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L639)

```diff
-                   Us[vs].DH.call(Us[vs].context, Qs, Ts, ws);
+                   Dx[Sx].Go.call(Dx[Sx].context, Hx, rx, Kx);
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L643-L644` → after: `L646-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L646-L647) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L643-L644)

```diff
-                     for (as = 1, Fs = new Array(Hs - 1); as < Hs; as++) Fs[as - 1] = arguments[as];
-                   Us[vs].DH.apply(Us[vs].context, Fs)
+                     for (ix = 1, tx = new Array(ox - 1); ix < ox; ix++) tx[ix - 1] = arguments[ix];
+                   Dx[Sx].Go.apply(Dx[Sx].context, tx)
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L653` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L656) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L653)

```diff
-             var Ds = fs ? fs + ss : ss;
+             var hx = Ox ? Ox + xx : xx;
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L657` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L660) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L657)

```diff
-             if (ls.DH) ls.DH !== Qs || ws && !ls.once || Ts && ls.context !== Ts || Ks(this, Ds);
+             if (Jx.Go) Jx.Go !== Hx || Kx && !Jx.once || rx && Jx.context !== rx || cx(this, hx);
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L659-L660` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L662-L663) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L659-L660)

```diff
-               for (var Fs = 0, vs = [], Us = ls.length; Fs < Us; Fs++)(ls[Fs].DH !== Qs || ws && !ls[Fs].once || Ts && ls[Fs].context !== Ts) && vs.push(ls[Fs]);
-               vs.length ? this._events[Ds] = 1 === vs.length ? vs[0] : vs : Ks(this, Ds)
+               for (var tx = 0, Sx = [], Dx = Jx.length; tx < Dx; tx++)(Jx[tx].Go !== Hx || Kx && !Jx[tx].once || rx && Jx[tx].context !== rx) && Sx.push(Jx[tx]);
+               Sx.length ? this._events[hx] = 1 === Sx.length ? Sx[0] : Sx : cx(this, hx)
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L663` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L666) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L663)

```diff
-           }, ls.prototype.IM = function(ss) {
+           }, Jx.prototype.HA = function(xx) {
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L665` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L668) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L665)

```diff
-             return ss ? (Qs = fs ? fs + ss : ss, this._events[Qs] && Ks(this, Qs)) : (this._events = new Ts, this._eventsCount = 0), this
+             return xx ? (Hx = Ox ? Ox + xx : xx, this._events[Hx] && cx(this, Hx)) : (this._events = new rx, this._eventsCount = 0), this
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L667` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L670) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L667)

```diff
-         }, , (ss, Qs, fs) => {
+         }, , , , , (xx, Hx, Ox) => {
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L669` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L672-L673) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L669)

```diff
-             c: () => as,
+             d: () => ix,
+             e: () => jx,
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L672-L674` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L677) · [Before (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L672-L674)

```diff
-             o: () => Os,
-             r: () => Ms,
-             t: () => Hs
+             o: () => ox
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L676` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L679) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L676)

```diff
-           var Ts = fs(36),
+           var rx = Ox(37),
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L678` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L681) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L678)

```diff
-             Ds = fs(41),
+             hx = Ox(45),
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L680` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L683) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L680)

```diff
-             ls = fs(45);
+             Jx = Ox(53);
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L683` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L686) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L683)

```diff
-               return `bloxd-${ss}`
+               return `bloxd-${xx}`
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L698` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L701) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L698)

```diff
-           const as = new class extends Fs {
+           const ix = new class extends tx {
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L709` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L712) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L709)

```diff
-                   ...fs ? Us : vs,
+                   ...Ox ? Dx : Sx,
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L721` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L724) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L721)

```diff
-                 return console.error("Caught error", fs, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (Qs = this._cachedVals[ss]) && void 0 !== Qs ? Qs : null
+                 return console.error("Caught error", Ox, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (Hx = this._cachedVals[xx]) && void 0 !== Hx ? Hx : null
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L730` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L733) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L730)

```diff
-                 Ks().remove(ss, Qs ? Us : vs)
+                 cx().remove(xx, Hx ? Dx : Sx)
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L758` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L761) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L758)

```diff
-                 return console.error("Caught error", fs, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", Ox, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L789` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L792) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L789)

```diff
-                 return console.error("Caught error", fs, "when attempting to read from sessionStorage."), null !== (Qs = this._cachedVals[ss]) && void 0 !== Qs ? Qs : null
+                 return console.error("Caught error", Ox, "when attempting to read from sessionStorage."), null !== (Hx = this._cachedVals[xx]) && void 0 !== Hx ? Hx : null
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L816` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L819) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L816)

```diff
-                 return null !== (Ts = this._cachedVals[ss]) && void 0 !== Ts ? Ts : null
+                 return null !== (rx = this._cachedVals[xx]) && void 0 !== rx ? rx : null
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L838` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L841) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L838)

```diff
-                   for (let Ts, ws, Ds = 0, Ks = 0; ws = ss.charAt(Ks++); ~ws && (Ts = Ds % 4 ? 64 * Ts + ws : ws, Ds++ % 4) ? Qs += String.fromCharCode(255 & Ts >> (-2 * Ds & 6)) : 0) ws = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(ws);
+                   for (let rx, Kx, hx = 0, cx = 0; Kx = xx.charAt(cx++); ~Kx && (rx = hx % 4 ? 64 * rx + Kx : Kx, hx++ % 4) ? Hx += String.fromCharCode(255 & rx >> (-2 * hx & 6)) : 0) Kx = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Kx);
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L845` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L848) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L845)

```diff
-               return Ks ? ws = Ks : (ws = ys.FZAkcO(ws), ss[Ds] = ws), ws
+               return cx ? Kx = cx : (Kx = Ax.FZAkcO(Kx), xx[hx] = Kx), Kx
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L879` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L882) · [Before (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L879)

```diff
-                 Ds && (vs = (0, ls.h)(vs), Hs && (Hs = (0, ls.h)(Hs)));
+                 hx && (Sx = (0, Jx.c)(Sx), ox && (ox = (0, Jx.c)(ox)));
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L889` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L892) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L889)

```diff
-         }, , (ss, Qs, fs) => {
+         }, , , , , , , , (xx, Hx, Ox) => {
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L985` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L988) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L985)

```diff
-               function as(ss) {
+               function ix(xx) {
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L1021` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1024) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1021)

```diff
-                 return ss instanceof this ? ss : Ds.resolve(new this(ws), ss)
+                 return xx instanceof this ? xx : hx.resolve(new this(Kx), xx)
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L1070` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1073) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1070)

```diff
-                 return this.state !== Fs ? Hs(fs, this.state === ls ? ss : Qs, this.outcome) : this.queue.push(new Us(fs, ss, Qs)), fs
+                 return this.state !== tx ? ox(Ox, this.state === Jx ? xx : Hx, this.outcome) : this.queue.push(new Dx(Ox, xx, Hx)), Ox
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L1080` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1083) · [Before (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1080)

```diff
-                 var fs = Os(as, Qs);
+                 var Ox = Ix(ix, Hx);
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L1164` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1167) · [Before (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1164)

```diff
-               function as(ss) {
+               function ix(xx) {
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L1385` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1388) · [Before (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1385)

```diff
-                 ss = as(ss);
+                 xx = ix(xx);
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L1438` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1441) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1438)

```diff
-                 ss = as(ss);
+                 xx = ix(xx);
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L1443` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1446) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1443)

```diff
-                       return ss ? Qs : rs(Qs)
+                       return xx ? Hx : Mx(Hx)
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L1469` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1472) · [Before (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1469)

```diff
-                 ss = as(ss);
+                 xx = ix(xx);
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L1719` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1722) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1719)

```diff
-                   ss instanceof ArrayBuffer ? (Ts = ss, ws += wQ) : (Ts = ss.buffer, "[object Int8Array]" === fs ? ws += KQ : "[object Uint8Array]" === fs ? ws += lQ : "[object Uint8ClampedArray]" === fs ? ws += FQ : "[object Int16Array]" === fs ? ws += vQ : "[object Uint16Array] … [truncated]
+                   xx instanceof ArrayBuffer ? (rx = xx, Kx += OH) : (rx = xx.buffer, "[object Int8Array]" === Ox ? Kx += KH : "[object Uint8Array]" === Ox ? Kx += hH : "[object Uint8ClampedArray]" === Ox ? Kx += cH : "[object Int16Array]" === Ox ? Kx += JH : "[object Uint16Array] … [truncated]
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L1743` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1746) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1743)

```diff
-                   case wQ:
+                   case OH:
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L1745` → after: `L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1748) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1745)

```diff
-                   case DQ:
+                   case rH:
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L1749` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1752) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1749)

```diff
-                   case KQ:
+                   case KH:
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L1751` → after: `L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1754) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1751)

```diff
-                   case lQ:
+                   case hH:
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L1753` → after: `L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1756) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1753)

```diff
-                   case FQ:
+                   case cH:
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L1755` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1758) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1755)

```diff
-                   case vQ:
+                   case JH:
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L1757` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1760) · [Before (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1757)

```diff
-                   case HQ:
+                   case SH:
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L1759` → after: `L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1762) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1759)

```diff
-                   case UQ:
+                   case tH:
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L1761` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1764) · [Before (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1761)

```diff
-                   case aQ:
+                   case DH:
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L1763` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1766) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1763)

```diff
-                   case BQ:
+                   case oH:
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L1765` → after: `L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1768) · [Before (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1765)

```diff
-                   case OQ:
+                   case iH:
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L1803` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1806) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1803)

```diff
-                 return fs.lN = cQ, ws
+                 return Ox.RP = TH, Kx
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L1818` → after: `L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1821) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1818)

```diff
-                 ss = as(ss);
+                 xx = ix(xx);
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L1825` → after: `L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1828) · [Before (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1825)

```diff
-                         Ts && (Ts = ws.lN.deserialize(Ts)), Qs(Ts)
+                         rx && (rx = Kx.RP.deserialize(rx)), Hx(rx)
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L1845` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1848) · [Before (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1845)

```diff
-                             if (vs && (vs = ws.lN.deserialize(vs)), void 0 !== (vs = ss(vs, Fs.key, ls + 1))) return void Qs(vs)
+                             if (Sx && (Sx = Kx.RP.deserialize(Sx)), void 0 !== (Sx = xx(Sx, tx.key, Jx + 1))) return void Hx(Sx)
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L1859` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1862) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1859)

```diff
-                 ss = as(ss);
+                 xx = ix(xx);
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L1865` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1868) · [Before (L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1865)

```diff
-                     Fs.lN.serialize(Qs, (function(Qs, vs) {
+                     tx.RP.serialize(Hx, (function(Hx, Sx) {
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L1890` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L1893) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L1890)

```diff
-                 ss = as(ss);
+                 xx = ix(xx);
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L2076` → after: `L2079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2079) · [Before (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2076)

```diff
-                 return fs.keyPrefix = mQ(ss, Qs._defaultConfig), VQ() ? (Qs._dbInfo = fs, fs.lN = cQ, vs.resolve()) : vs.reject()
+                 return Ox.keyPrefix = eH(xx, Hx._defaultConfig), EH() ? (Hx._dbInfo = Ox, Ox.RP = TH, Sx.resolve()) : Sx.reject()
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L2092` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2095) · [Before (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2092)

```diff
-                 ss = as(ss);
+                 xx = ix(xx);
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L2096` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2099) · [Before (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2096)

```diff
-                   return Ts && (Ts = Qs.lN.deserialize(Ts)), Ts
+                   return rx && (rx = Hx.RP.deserialize(rx)), rx
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L2108` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2111) · [Before (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2108)

```diff
-                         if (vs && (vs = Qs.lN.deserialize(vs)), void 0 !== (vs = ss(vs, Fs.substring(ws), Ks++))) return vs
+                         if (Sx && (Sx = Hx.RP.deserialize(Sx)), void 0 !== (Sx = xx(Sx, tx.substring(Kx), cx++))) return Sx
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L2150` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2153) · [Before (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2150)

```diff
-                 ss = as(ss);
+                 xx = ix(xx);
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L2160` → after: `L2163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2163) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2160)

```diff
-                 ss = as(ss);
+                 xx = ix(xx);
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L2166` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2169) · [Before (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2166)

```diff
-                     Ks.lN.serialize(Qs, (function(Qs, Ts) {
+                     cx.RP.serialize(Hx, (function(Hx, rx) {
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L2299` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2302) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2299)

```diff
-                         var as = function(fs) {
+                         var ix = function(Ox) {
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L2302` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2305) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2302)

```diff
-                         "_support" in ss ? ss._support && "function" === typeof ss._support ? ss._support().then(as, fs) : as(!!ss._support) : as(!0)
+                         "_support" in xx ? xx._support && "function" === typeof xx._support ? xx._support().then(ix, Ox) : ix(!!xx._support) : ix(!0)
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L2386` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2389) · [Before (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2386)

```diff
-         }, , , , , (ss, Qs, fs) => {
+         }, , , , , , , , (xx, Hx, Ox) => {
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L2455` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2458) · [Before (L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2455)

```diff
-         }, , , , (ss, Qs, fs) => {
+         }, , , , , , , , (xx, Hx, Ox) => {
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L2457-L2458` → after: `L2460-L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2460-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2460-L2461) · [Before (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2457-L2458)

```diff
-             e: () => ws,
-             h: () => Fs
+             b: () => Kx,
+             c: () => tx
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L2530` → after: `L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2533) · [Before (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2530)

```diff
-             return fs ? ws : ss
+             return Ox ? Kx : xx
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L2534` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2537) · [Before (L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2534)

```diff
-             b: () => ws
+             d: () => Kx
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L2536` → after: `L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2539) · [Before (L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2536)

```diff
-           var Ts = fs(34);
+           var rx = Ox(29);
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L2540` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2543) · [Before (L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2540)

```diff
-             return null !== (ss = Ts.k.getItem("soundVol")) && void 0 !== ss ? ss : .5
+             return null !== (xx = rx.g.getItem("soundVol")) && void 0 !== xx ? xx : .5
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L2545` → after: `L2546-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2546-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2546-L2548) · [Before (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2545)

```diff
-           var Ts = fs(66),
+           xx.exports = Ox(67)
+         }, , , (xx, Hx, Ox) => {
+           var rx = Ox(76),
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L2559` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2562) · [Before (L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2559)

```diff
-           var as = "function" === typeof Symbol && Symbol.iterator;
+           var ix = "function" === typeof Symbol && Symbol.iterator;
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L2656-L2657` → after: `L2659-L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2659-L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2659-L2660) · [Before (L2656-L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2656-L2657)

```diff
-                   case ws:
-                   case Ds:
+                   case Kx:
+                   case hx:
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L2678` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2681) · [Before (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2678)

```diff
-                   return null === ss || "object" !== typeof ss ? null : "function" === typeof(ss = as && ss[as] || ss["@@iterator"]) ? ss : null
+                   return null === xx || "object" !== typeof xx ? null : "function" === typeof(xx = ix && xx[ix] || xx["@@iterator"]) ? xx : null
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L2832` → after: `L2835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2835) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2832)

```diff
-         }, , , , , , , , ss => {
+         }, , , , , , , , , xx => {
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L2872-L2876` → after: `L2875-L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2875-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2875-L2879) · [Before (L2872-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2872-L2876)

```diff
-           }(), ss.exports = fs(79)
-         }, , , , , , (ss, Qs, fs) => {
-           var Ts = fs(53),
-             ws = fs(66),
-             Ds = fs(88);
+           }(), xx.exports = Ox(85)
+         }, , (xx, Hx, Ox) => {
+           var rx = Ox(64),
+             Kx = Ox(76),
+             hx = Ox(90);
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L2894` → after: `L2897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2897) · [Before (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2894)

```diff
-             as = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\ … [truncated]
+             ix = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\ … [truncated]
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L2962-L2963` → after: `L2965-L2966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2965-L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L2965-L2966) · [Before (L2962-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L2962-L2963)

```diff
-               return !!Bs.call(As, ss) || !Bs.call(Os, ss) && (as.test(ss) ? As[ss] = !0 : (Os[ss] = !0, !1))
-             }(Qs) && (null === fs ? ss.removeAttribute(Qs) : ss.setAttribute(Qs, "" + fs)) : ws.mustUseProperty ? ss[ws.propertyName] = null === fs ? 3 !== ws.type && "" : fs : (Qs = ws.attributeName, Ts = ws.attributeNamespace, null === fs ? ss.removeAttribute(Qs) : (fs = 3 ===  … [truncated]
+               return !!Xx.call(jx, xx) || !Xx.call(Ix, xx) && (ix.test(xx) ? jx[xx] = !0 : (Ix[xx] = !0, !1))
+             }(Hx) && (null === Ox ? xx.removeAttribute(Hx) : xx.setAttribute(Hx, "" + Ox)) : Kx.mustUseProperty ? xx[Kx.propertyName] = null === Ox ? 3 !== Kx.type && "" : Ox : (Hx = Kx.attributeName, rx = Kx.attributeNamespace, null === Ox ? xx.removeAttribute(Hx) : (Ox = 3 ===  … [truncated]
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L3004` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3007) · [Before (L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3004)

```diff
-             return null === ss || "object" !== typeof ss ? null : "function" === typeof(ss = Ys && ss[Ys] || ss["@@iterator"]) ? ss : null
+             return null === xx || "object" !== typeof xx ? null : "function" === typeof(xx = qx && xx[qx] || xx["@@iterator"]) ? xx : null
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L3102` → after: `L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3105) · [Before (L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3102)

```diff
-               case ks:
+               case Yx:
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L3104` → after: `L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3107) · [Before (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3104)

```diff
-               case Cs:
+               case Wx:
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L3106` → after: `L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3109) · [Before (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3106)

```diff
-               case Zs:
+               case ux:
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L3108` → after: `L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3111) · [Before (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3108)

```diff
-               case hs:
+               case Fx:
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L3110` → after: `L3113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3113) · [Before (L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3110)

```diff
-               case rs:
+               case Mx:
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L3112` → after: `L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3115) · [Before (L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3112)

```diff
-               case us:
+               case Qx:
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L3116` → after: `L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3119) · [Before (L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3116)

```diff
-               case ds:
+               case Gx:
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L3118` → after: `L3121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3121) · [Before (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3118)

```diff
-               case Ls:
+               case dx:
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L3120` → after: `L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3123) · [Before (L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3120)

```diff
-               case ts:
+               case bx:
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L3123` → after: `L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3126) · [Before (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3123)

```diff
-               case Is:
+               case mx:
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L3125` → after: `L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3128) · [Before (L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3125)

```diff
-               case xs:
+               case nx:
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L3127` → after: `L3130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3130) · [Before (L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3127)

```diff
-               case ps:
+               case sx:
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L3211` → after: `L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3214) · [Before (L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3211)

```diff
-               checked: null != fs ? fs : ss._wrapperState.initialChecked
+               checked: null != Ox ? Ox : xx._wrapperState.initialChecked
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L3511` → after: `L3514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3514) · [Before (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3511)

```diff
-             ss: switch (Qs) {
+             xx: switch (Hx) {
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L3577` → after: `L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3580) · [Before (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3577)

```diff
-             return 3 === Qs.tag ? fs : null
+             return 3 === Hx.tag ? Ox : null
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L3649` → after: `L3652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3652) · [Before (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3649)

```diff
-                 return fs.stateNode.current === fs ? ss : Qs
+                 return Ox.stateNode.current === Ox ? xx : Hx
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L3861` → after: `L3864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3864) · [Before (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3861)

```diff
-             return 0 !== (ss = -1073741825 & ss.pendingLanes) ? ss : 1073741824 & ss ? 1073741824 : 0
+             return 0 !== (xx = -1073741825 & xx.pendingLanes) ? xx : 1073741824 & xx ? 1073741824 : 0
```

#### 175. `bundles/bloxd.io/main.js` (Changed code · before: `L3886` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3889) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3886)

```diff
-           function of(ss) {
+           function ZO(xx) {
```

#### 176. `bundles/bloxd.io/main.js` (Changed code · before: `L3985` → after: `L3988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3988) · [Before (L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3985)

```diff
-             return aT = ws.slice(ss, 1 < Qs ? 1 - Qs : void 0)
+             return tr = Kx.slice(xx, 1 < Hx ? 1 - Hx : void 0)
```

#### 177. `bundles/bloxd.io/main.js` (Changed code · before: `L3990` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L3993) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L3990)

```diff
-             return "charCode" in ss ? 0 === (ss = ss.charCode) && 13 === Qs && (ss = 13) : ss = Qs, 10 === ss && (ss = 13), 32 <= ss || 13 === ss ? ss : 0
+             return "charCode" in xx ? 0 === (xx = xx.charCode) && 13 === Hx && (xx = 13) : xx = Hx, 10 === xx && (xx = 13), 32 <= xx || 13 === xx ? xx : 0
```

#### 178. `bundles/bloxd.io/main.js` (Changed code · before: `L4004` → after: `L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4007) · [Before (L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4004)

```diff
-               return this.isDefaultPrevented = (null != ws.defaultPrevented ? ws.defaultPrevented : !1 === ws.returnValue) ? AT : MT, this.isPropagationStopped = MT, this
+               return this.isDefaultPrevented = (null != Kx.defaultPrevented ? Kx.defaultPrevented : !1 === Kx.returnValue) ? or : ir, this.isPropagationStopped = ir, this
```

#### 179. `bundles/bloxd.io/main.js` (Changed code · before: `L4364` → after: `L4367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4367) · [Before (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4364)

```diff
-               ss: {
+               xx: {
```

#### 180. `bundles/bloxd.io/main.js` (Changed code · before: `L4406` → after: `L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4409) · [Before (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4406)

```diff
-             var Ts = fs.window === fs ? fs.document : 9 === fs.nodeType ? fs : fs.ownerDocument;
+             var rx = Ox.window === Ox ? Ox.document : 9 === Ox.nodeType ? Ox : Ox.ownerDocument;
```

#### 181. `bundles/bloxd.io/main.js` (Changed code · before: `L4444` → after: `L4447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4447) · [Before (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4444)

```diff
-               ss: {
+               xx: {
```

#### 182. `bundles/bloxd.io/main.js` (Changed code · before: `L4510` → after: `L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4513) · [Before (L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4510)

```diff
-             if (0 === (1 & Qs) && 0 === (2 & Qs) && null !== Ts) ss: for (;;) {
+             if (0 === (1 & Hx) && 0 === (2 & Hx) && null !== rx) xx: for (;;) {
```

#### 183. `bundles/bloxd.io/main.js` (Changed code · before: `L4544` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4547) · [Before (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4544)

```diff
-               ss: {
+               xx: {
```

#### 184. `bundles/bloxd.io/main.js` (Changed code · before: `L4594-L4596` → after: `L4597-L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4597-L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4597-L4599) · [Before (L4594-L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4594-L4596)

```diff
-                     case pf:
-                     case xf:
-                     case qf:
+                     case mO:
+                     case sO:
+                     case nO:
```

#### 185. `bundles/bloxd.io/main.js` (Changed code · before: `L4599` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4602) · [Before (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4599)

```diff
-                     case mf:
+                     case lO:
```

#### 186. `bundles/bloxd.io/main.js` (Changed code · before: `L4625` → after: `L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4628) · [Before (L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4625)

```diff
-                     as = Us ? null !== ls ? ls + "Capture" : null : ls;
+                     ix = Dx ? null !== Jx ? Jx + "Capture" : null : Jx;
```

#### 187. `bundles/bloxd.io/main.js` (Changed code · before: `L4629` → after: `L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4632) · [Before (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4629)

```diff
-                     if (5 === Bs.tag && null !== As && (Bs = As, null !== as && (null != (As = gQ(Os, as)) && Us.push(Rw(Os, As, Bs)))), Hs) break;
+                     if (5 === Xx.tag && null !== jx && (Xx = jx, null !== ix && (null != (jx = LH(Ix, ix)) && Dx.push(VK(Ix, jx, Xx)))), ox) break;
```

#### 188. `bundles/bloxd.io/main.js` (Changed code · before: `L4639-L4642` → after: `L4642-L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4642-L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4642-L4645) · [Before (L4639-L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4639-L4642)

```diff
-                 if (Fs = "mouseout" === ss || "pointerout" === ss, (!(ls = "mouseover" === ss || "pointerover" === ss) || 0 !== (16 & Qs) || !(vs = fs.relatedTarget || fs.fromElement) || !MD(vs) && !vs[OD]) && (Fs || ls) && (ls = ws.window === ws ? ws : (ls = ws.ownerDocument) ?  … [truncated]
-                   if (Us = hT, As = "onMouseLeave", as = "onMouseEnter", Os = "mouse", "pointerout" !== ss && "pointerover" !== ss || (Us = VT, As = "onPointerLeave", as = "onPointerEnter", Os = "pointer"), Hs = null == Fs ? ls : eD(Fs), Bs = null == vs ? ls : eD(vs), (ls = new U … [truncated]
-                     for (as = vs, Os = 0, Bs = Us = Fs; Bs; Bs = ow(Bs)) Os++;
-                     for (Bs = 0, As = as; As; As = ow(As)) Bs++;
+                 if (tx = "mouseout" === xx || "pointerout" === xx, (!(Jx = "mouseover" === xx || "pointerover" === xx) || 0 !== (16 & Hx) || !(Sx = Ox.relatedTarget || Ox.fromElement) || !oh(Sx) && !Sx[Sh]) && (tx || Jx) && (Jx = Kx.window === Kx ? Kx : (Jx = Kx.ownerDocument) ?  … [truncated]
+                   if (Dx = zr, jx = "onMouseLeave", ix = "onMouseEnter", Ix = "mouse", "pointerout" !== xx && "pointerover" !== xx || (Dx = er, jx = "onPointerLeave", ix = "onPointerEnter", Ix = "pointer"), ox = null == tx ? Jx : Xh(tx), Xx = null == Sx ? Jx : Xh(Sx), (Jx = new D … [truncated]
+                     for (ix = Sx, Ix = 0, Xx = Dx = tx; Xx; Xx = BK(Xx)) Ix++;
+                     for (Xx = 0, jx = ix; jx; jx = BK(jx)) Xx++;
```

#### 189. `bundles/bloxd.io/main.js` (Changed code · before: `L4645` → after: `L4648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4648) · [Before (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4645)

```diff
-                     for (; 0 < Bs - Os;) as = ow(as),
+                     for (; 0 < Xx - Ix;) ix = BK(ix),
```

#### 190. `bundles/bloxd.io/main.js` (Changed code · before: `L4648-L4649` → after: `L4651-L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4651-L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4651-L4652) · [Before (L4648-L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4648-L4649)

```diff
-                       if (Us === as || null !== as && Us === as.alternate) break ss;
-                       Us = ow(Us), as = ow(as)
+                       if (Dx === ix || null !== ix && Dx === ix.alternate) break xx;
+                       Dx = BK(Dx), ix = BK(ix)
```

#### 191. `bundles/bloxd.io/main.js` (Changed code · before: `L4686` → after: `L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4689) · [Before (L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4686)

```diff
-                 if (WT) ss: {
+                 if (Lr) xx: {
```

#### 192. `bundles/bloxd.io/main.js` (Changed code · before: `L4704` → after: `L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4707) · [Before (L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4704)

```diff
-                 }), es ? ns.data = es : null !== (es = Qw(fs)) && (ns.data = es))), (es = RT ? function(ss, Qs) {
+                 }), fx ? Tx.data = fx : null !== (fx = kr(Ox)) && (Tx.data = fx))), (fx = wr ? function(xx, Hx) {
```

#### 193. `bundles/bloxd.io/main.js` (Changed code · before: `L4942` → after: `L4945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4945) · [Before (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4942)

```diff
-             sK = void 0 !== YD ? YD : function() {},
+             gh = void 0 !== Eh ? Eh : function() {},
```

#### 194. `bundles/bloxd.io/main.js` (Changed code · before: `L4947` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4950) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4947)

```diff
-             DK = 1e4 > wK ? gD : function() {
+             xc = 1e4 > vh ? Rh : function() {
```

#### 195. `bundles/bloxd.io/main.js` (Changed code · before: `L4953` → after: `L4956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4956) · [Before (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4953)

```diff
-               case WD:
+               case qh:
```

#### 196. `bundles/bloxd.io/main.js` (Changed code · before: `L4955` → after: `L4958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4958) · [Before (L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4955)

```diff
-               case XD:
+               case Lh:
```

#### 197. `bundles/bloxd.io/main.js` (Changed code · before: `L4957` → after: `L4960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4960) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4957)

```diff
-               case RD:
+               case Vh:
```

#### 198. `bundles/bloxd.io/main.js` (Changed code · before: `L4959` → after: `L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4962) · [Before (L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4959)

```diff
-               case PD:
+               case wh:
```

#### 199. `bundles/bloxd.io/main.js` (Changed code · before: `L4961` → after: `L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L4964) · [Before (L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L4961)

```diff
-               case oD:
+               case Bh:
```

#### 200. `bundles/bloxd.io/main.js` (Changed code · before: `L5114` → after: `L5117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5117) · [Before (L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5114)

```diff
-               null === fs ? Qs.next = Qs : (Qs.next = fs.next, fs.next = Qs), ss.pending = Qs
+               null === Ox ? Hx.next = Hx : (Hx.next = Ox.next, Ox.next = Hx), xx.pending = Hx
```

#### 201. `bundles/bloxd.io/main.js` (Changed code · before: `L5134` → after: `L5137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5137) · [Before (L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5134)

```diff
-                   null === Ds ? ws = Ds = Ks : Ds = Ds.next = Ks, fs = fs.next
+                   null === hx ? Kx = hx = cx : hx = hx.next = cx, Ox = Ox.next
```

#### 202. `bundles/bloxd.io/main.js` (Changed code · before: `L5136` → after: `L5139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5139) · [Before (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5136)

```diff
-                 null === Ds ? ws = Ds = Qs : Ds = Ds.next = Qs
+                 null === hx ? Kx = hx = Hx : hx = hx.next = Hx
```

#### 203. `bundles/bloxd.io/main.js` (Changed code · before: `L5146` → after: `L5149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5149) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5146)

```diff
-             null === (ss = fs.lastBaseUpdate) ? fs.firstBaseUpdate = Qs : ss.next = Qs, fs.lastBaseUpdate = Qs
+             null === (xx = Ox.lastBaseUpdate) ? Ox.firstBaseUpdate = Hx : xx.next = Hx, Ox.lastBaseUpdate = Hx
```

#### 204. `bundles/bloxd.io/main.js` (Changed code · before: `L5159` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5162) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5159)

```diff
-               vs.next = null, null === ls ? Ks = Us : ls.next = Us, ls = vs;
+               Sx.next = null, null === Jx ? cx = Dx : Jx.next = Dx, Jx = Sx;
```

#### 205. `bundles/bloxd.io/main.js` (Changed code · before: `L5162-L5163` → after: `L5165-L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5165-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5165-L5166) · [Before (L5162-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5162-L5163)

```diff
-                 var as = (Hs = Hs.updateQueue).lastBaseUpdate;
-                 as !== ls && (null === as ? Hs.firstBaseUpdate = Us : as.next = Us, Hs.lastBaseUpdate = vs)
+                 var ix = (ox = ox.updateQueue).lastBaseUpdate;
+                 ix !== Jx && (null === ix ? ox.firstBaseUpdate = Dx : ix.next = Dx, ox.lastBaseUpdate = Sx)
```

#### 206. `bundles/bloxd.io/main.js` (Changed code · before: `L5167` → after: `L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5170) · [Before (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5167)

```diff
-               for (as = Ds.baseState, ls = 0, Hs = Us = vs = null;;) {
+               for (ix = hx.baseState, Jx = 0, ox = Dx = Sx = null;;) {
```

#### 207. `bundles/bloxd.io/main.js` (Changed code · before: `L5179` → after: `L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5182) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5179)

```diff
-                   ss: {
+                   xx: {
```

#### 208. `bundles/bloxd.io/main.js` (Changed code · before: `L5185` → after: `L5188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5188) · [Before (L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5185)

```diff
-                           as = Os.call(Bs, as, Fs);
+                           ix = Ix.call(Xx, ix, tx);
```

#### 209. `bundles/bloxd.io/main.js` (Changed code · before: `L5188` → after: `L5191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5191) · [Before (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5188)

```diff
-                         as = Os;
+                         ix = Ix;
```

#### 210. `bundles/bloxd.io/main.js` (Changed code · before: `L5193-L5194` → after: `L5196-L5197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5196-L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5196-L5197) · [Before (L5193-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5193-L5194)

```diff
-                         if (null === (Fs = "function" === typeof(Os = As.payload) ? Os.call(Bs, as, Fs) : Os) || void 0 === Fs) break ss;
-                         as = ws({}, as, Fs);
+                         if (null === (tx = "function" === typeof(Ix = jx.payload) ? Ix.call(Xx, ix, tx) : Ix) || void 0 === tx) break xx;
+                         ix = Kx({}, ix, tx);
```

#### 211. `bundles/bloxd.io/main.js` (Changed code · before: `L5208` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5211) · [Before (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5208)

```diff
-                 }, null === Hs ? (Us = Hs = Bs, vs = as) : Hs = Hs.next = Bs, ls |= Fs;
+                 }, null === ox ? (Dx = ox = Xx, Sx = ix) : ox = ox.next = Xx, Jx |= tx;
```

#### 212. `bundles/bloxd.io/main.js` (Changed code · before: `L5214` → after: `L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5217) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5214)

```diff
-               null === Hs && (vs = as), Ds.baseState = vs, Ds.firstBaseUpdate = Us, Ds.lastBaseUpdate = Hs, vv |= ls, ss.lanes = ls, ss.memoizedState = as
+               null === ox && (Sx = ix), hx.baseState = Sx, hx.firstBaseUpdate = Dx, hx.lastBaseUpdate = ox, hS |= Jx, xx.lanes = Jx, xx.memoizedState = ix
```

#### 213. `bundles/bloxd.io/main.js` (Changed code · before: `L5232` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5235) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5232)

```diff
-             fs = null === (fs = fs(Ts, Qs = ss.memoizedState)) || void 0 === fs ? Qs : ws({}, Qs, fs), ss.memoizedState = fs, 0 === ss.lanes && (ss.updateQueue.baseState = fs)
+             Ox = null === (Ox = Ox(rx, Hx = xx.memoizedState)) || void 0 === Ox ? Hx : Kx({}, Hx, Ox), xx.memoizedState = Ox, 0 === xx.lanes && (xx.updateQueue.baseState = Ox)
```

#### 214. `bundles/bloxd.io/main.js` (Changed code · before: `L5269` → after: `L5272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5272) · [Before (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5269)

```diff
-             return "object" === typeof Ds && null !== Ds ? Ds = GK(Ds) : (ws = JD(Qs) ? dD : ZD.current, Ds = (Ts = null !== (Ts = Qs.contextTypes) && void 0 !== Ts) ? tD(ss, ws) : hD), Qs = new Qs(fs, Ds), ss.memoizedState = null !== Qs.state && void 0 !== Qs.state ? Qs.state :  … [truncated]
+             return "object" === typeof hx && null !== hx ? hx = Ac(hx) : (Kx = uh(Hx) ? Yh : zh.current, hx = (rx = null !== (rx = Hx.contextTypes) && void 0 !== rx) ? Fh(xx, Kx) : Ph), Hx = new Hx(Ox, hx), xx.memoizedState = null !== Hx.state && void 0 !== Hx.state ? Hx.state :  … [truncated]
```

#### 215. `bundles/bloxd.io/main.js` (Changed code · before: `L5280` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5283) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5280)

```diff
-             "object" === typeof Ds && null !== Ds ? ws.context = GK(Ds) : (Ds = JD(Qs) ? dD : ZD.current, ws.context = tD(ss, Ds)), dK(ss, fs, ws, Ts), ws.state = ss.memoizedState, "function" === typeof(Ds = Qs.getDerivedStateFromProps) && (rK(ss, Qs, Ds, fs), ws.state = ss.memoi … [truncated]
+             "object" === typeof hx && null !== hx ? Kx.context = Ac(hx) : (hx = uh(Hx) ? Yh : zh.current, Kx.context = Fh(xx, hx)), Yc(xx, Ox, Kx, rx), Kx.state = xx.memoizedState, "function" === typeof(hx = Hx.getDerivedStateFromProps) && (dc(xx, Hx, hx, Ox), Kx.state = xx.memoi … [truncated]
```

#### 216. `bundles/bloxd.io/main.js` (Changed code · before: `L5332` → after: `L5335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5335) · [Before (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5332)

```diff
-               return Qs.index = Ts, ss ? null !== (Ts = Qs.alternate) ? (Ts = Ts.index) < fs ? (Qs.flags = 2, fs) : Ts : (Qs.flags = 2, fs) : fs
+               return Hx.index = rx, xx ? null !== (rx = Hx.alternate) ? (rx = rx.index) < Ox ? (Hx.flags = 2, Ox) : rx : (Hx.flags = 2, Ox) : Ox
```

#### 217. `bundles/bloxd.io/main.js` (Changed code · before: `L5355` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5358) · [Before (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5355)

```diff
-             function as(ss, Qs, fs) {
+             function ix(xx, Hx, Ox) {
```

#### 218. `bundles/bloxd.io/main.js` (Changed code · before: `L5359` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5362) · [Before (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5359)

```diff
-                   case Gs:
+                   case zx:
```

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L5361` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5364) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5361)

```diff
-                   case Cs:
+                   case Wx:
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L5375` → after: `L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5378) · [Before (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5375)

```diff
-                   case Gs:
+                   case zx:
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L5377` → after: `L5380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5380) · [Before (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5377)

```diff
-                   case Cs:
+                   case Wx:
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L5390-L5393` → after: `L5393-L5396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5393-L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5393-L5396) · [Before (L5390-L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5390-L5393)

```diff
-                   case Gs:
-                     return ss = ss.get(null === Ts.key ? fs : Ts.key) || null, Ts.type === ks ? Hs(Qs, ss, Ts.props.children, ws, Ts.key) : vs(Qs, ss, Ts, ws);
-                   case Cs:
-                     return Us(Qs, ss = ss.get(null === Ts.key ? fs : Ts.key) || null, Ts, ws)
+                   case zx:
+                     return xx = xx.get(null === rx.key ? Ox : rx.key) || null, rx.type === Yx ? ox(Hx, xx, rx.props.children, Kx, rx.key) : Sx(Hx, xx, rx, Kx);
+                   case Wx:
+                     return Dx(Hx, xx = xx.get(null === rx.key ? Ox : rx.key) || null, rx, Kx)
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L5409` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5412) · [Before (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5409)

```diff
-                 ss && Hs && null === ys.alternate && Qs(ws, Hs), Ks = Ds(ys, Ks, As), null === Us ? vs = ys : Us.sibling = ys, Us = ys, Hs = Ms
+                 xx && ox && null === Ax.alternate && Hx(Kx, ox), cx = hx(Ax, cx, jx), null === Dx ? Sx = Ax : Dx.sibling = Ax, Dx = Ax, ox = Nx
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L5413` → after: `L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5416) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5413)

```diff
-                 for (; As < ls.length; As++) null !== (Hs = as(ws, ls[As], Fs)) && (Ks = Ds(Hs, Ks, As), null === Us ? vs = Hs : Us.sibling = Hs, Us = Hs);
+                 for (; jx < Jx.length; jx++) null !== (ox = ix(Kx, Jx[jx], tx)) && (cx = hx(ox, cx, jx), null === Dx ? Sx = ox : Dx.sibling = ox, Dx = ox);
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L5416` → after: `L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5419) · [Before (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5416)

```diff
-               for (Hs = Ts(ws, Hs); As < ls.length; As++) null !== (Ms = Os(Hs, ws, As, ls[As], Fs)) && (ss && null !== Ms.alternate && Hs.delete(null === Ms.key ? As : Ms.key), Ks = Ds(Ms, Ks, As), null === Us ? vs = Ms : Us.sibling = Ms, Us = Ms);
+               for (ox = rx(Kx, ox); jx < Jx.length; jx++) null !== (Nx = Ix(ox, Kx, jx, Jx[jx], tx)) && (xx && null !== Nx.alternate && ox.delete(null === Nx.key ? jx : Nx.key), cx = hx(Nx, cx, jx), null === Dx ? Sx = Nx : Dx.sibling = Nx, Dx = Nx);
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L5433` → after: `L5436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5436) · [Before (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5433)

```diff
-                 ss && As && null === ns.alternate && Qs(ws, As), ls = Ds(ns, ls, Ms), null === Hs ? Us = ns : Hs.sibling = ns, Hs = ns, As = ys
+                 xx && jx && null === Tx.alternate && Hx(Kx, jx), Jx = hx(Tx, Jx, Nx), null === ox ? Dx = Tx : ox.sibling = Tx, ox = Tx, jx = Ax
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L5437` → after: `L5440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5440) · [Before (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5437)

```diff
-                 for (; !es.done; Ms++, es = Fs.next()) null !== (es = as(ws, es.value, vs)) && (ls = Ds(es, ls, Ms), null === Hs ? Us = es : Hs.sibling = es, Hs = es);
+                 for (; !fx.done; Nx++, fx = tx.next()) null !== (fx = ix(Kx, fx.value, Sx)) && (Jx = hx(fx, Jx, Nx), null === ox ? Dx = fx : ox.sibling = fx, ox = fx);
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L5440` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5443) · [Before (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5440)

```diff
-               for (As = Ts(ws, As); !es.done; Ms++, es = Fs.next()) null !== (es = Os(As, ws, Ms, es.value, vs)) && (ss && null !== es.alternate && As.delete(null === es.key ? Ms : es.key), ls = Ds(es, ls, Ms), null === Hs ? Us = es : Hs.sibling = es, Hs = es);
+               for (jx = rx(Kx, jx); !fx.done; Nx++, fx = tx.next()) null !== (fx = Ix(jx, Kx, Nx, fx.value, Sx)) && (xx && null !== fx.alternate && jx.delete(null === fx.key ? Nx : fx.key), Jx = hx(fx, Jx, Nx), null === ox ? Dx = fx : ox.sibling = fx, ox = fx);
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L5450-L5451` → after: `L5453-L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5453-L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5453-L5454) · [Before (L5450-L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5450-L5451)

```diff
-                 case Gs:
-                   ss: {
+                 case zx:
+                   xx: {
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L5471-L5472` → after: `L5474-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5474-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5474-L5475) · [Before (L5471-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5471-L5472)

```diff
-                 case Cs:
-                   ss: {
+                 case Wx:
+                   xx: {
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L5610` → after: `L5613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5613) · [Before (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5610)

```diff
-               ss: {
+               xx: {
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L5660` → after: `L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5663) · [Before (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5660)

```diff
-             if (Ml = Ds, yl = Qs, Qs.memoizedState = null, Qs.updateQueue = null, Qs.lanes = 0, Ol.current = null === ss || null === ss.memoizedState ? ol : Sl, ss = fs(Ts, ws), cl) {
+             if (oJ = hx, iJ = Hx, Hx.memoizedState = null, Hx.updateQueue = null, Hx.lanes = 0, SJ.current = null === xx || null === xx.memoizedState ? BJ : ZJ, xx = Ox(rx, Kx), NJ) {
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L5679` → after: `L5682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5682) · [Before (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5679)

```diff
-             return null === nl ? yl.memoizedState = nl = ss : nl = nl.next = ss, nl
+             return null === IJ ? iJ.memoizedState = IJ = xx : IJ = IJ.next = xx, IJ
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L5697` → after: `L5700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5700) · [Before (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5697)

```diff
-               }, null === nl ? yl.memoizedState = nl = ss : nl = nl.next = ss
+               }, null === IJ ? iJ.memoizedState = IJ = xx : IJ = IJ.next = xx
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L5746` → after: `L5749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5749) · [Before (L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5746)

```diff
-               null === Fs ? Ds = Ts : Fs.next = ls, Gw(Ts, Qs.memoizedState) || (fF = !0), Qs.memoizedState = Ts, Qs.baseState = Ds, Qs.baseQueue = Fs, fs.lastRenderedState = Ts
+               null === tx ? hx = rx : tx.next = Jx, AK(rx, Hx.memoizedState) || (kJ = !0), Hx.memoizedState = rx, Hx.baseState = hx, Hx.baseQueue = tx, Ox.lastRenderedState = rx
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L5774` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5777) · [Before (L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5774)

```diff
-             if (null !== ws ? ss = ws === Ts : (ss = ss.mutableReadLanes, (ss = (Ml & ss) === ss) && (Qs._workInProgressVersionPrimary = Ts, al.push(Qs))), ss) return fs(Qs._source);
+             if (null !== Kx ? xx = Kx === rx : (xx = xx.mutableReadLanes, (xx = (oJ & xx) === xx) && (Hx._workInProgressVersionPrimary = rx, JJ.push(Hx))), xx) return Ox(Hx._source);
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L5790-L5791` → after: `L5793-L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5793-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5793-L5794) · [Before (L5790-L5791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5790-L5791)

```diff
-             var as = ss.memoizedState,
-               Bs = as.refs,
+             var ix = xx.memoizedState,
+               Xx = ix.refs,
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L5793-L5794` → after: `L5796-L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5796-L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5796-L5797) · [Before (L5793-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5793-L5794)

```diff
-               As = as.source;
-             as = as.subscribe;
+               jx = ix.source;
+             ix = ix.subscribe;
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L5825` → after: `L5828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5828) · [Before (L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5825)

```diff
-             }), [Qs, Ts]), Gw(Os, fs) && Gw(As, Qs) && Gw(as, Ts) || ((ss = {
+             }), [Hx, rx]), AK(Ix, Ox) && AK(jx, Hx) && AK(ix, rx) || ((xx = {
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L5856` → after: `L5859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5859) · [Before (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5856)

```diff
-             }, yl.updateQueue = Qs, Qs.lastEffect = ss.next = ss) : null === (fs = Qs.lastEffect) ? Qs.lastEffect = ss.next = ss : (Ts = fs.next, fs.next = ss, ss.next = Ts, Qs.lastEffect = ss), ss
+             }, iJ.updateQueue = Hx, Hx.lastEffect = xx.next = xx) : null === (Ox = Hx.lastEffect) ? Hx.lastEffect = xx.next = xx : (rx = Ox.next, Ox.next = xx, xx.next = rx, Hx.lastEffect = xx), xx
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L5951` → after: `L5954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/main.js#L5954) · [Before (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/main.js#L5951)

```diff
-             if (null === Ks ? Ds.next = Ds : (Ds.next = Ks.next, Ks.next = Ds), Qs.pending = Ds, Ks = ss.alternate, ss === yl || null !== Ks && Ks === yl) cl = Nl = !0;
+             if (null === cx ? hx.next = hx : (hx.next = cx.next, cx.next = hx), Hx.pending = hx, cx = xx.alternate, xx === iJ || null !== cx && cx === iJ) NJ = jJ = !0;
```
