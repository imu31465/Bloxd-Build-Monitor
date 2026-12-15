# Changed — Bundle Modifications Report (Part 074 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `74 / 80` (**392** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 073](part-073.md) · [Part 075 →](part-075.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (1161 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed)

#### 742. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7258` → after: `L7258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7258) · [Before (L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7258)

```diff
-                       Vp = new Zp.h(Tp.pitFloorYPerturbNoiseParams, `${pp}yPitPerturb${zp}`);
+                       SD = new kD.k(sD.pitFloorYPerturbNoiseParams, `${DD}yPitPerturb${UD}`);
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7260-L7261` → after: `L7260-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7260-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7260-L7261) · [Before (L7260-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7260-L7261)

```diff
-                     null !== Tp.pitHeightPerturbNoiseParams && (vp = new Zp.h(Tp.pitHeightPerturbNoiseParams, `${pp}heightPitPerturb${zp}`));
-                     const Sp = new Zp.h(Tp.pitMidpointNoiseParams, `${pp}edgesPitPerturb${zp}`),
+                     null !== sD.pitHeightPerturbNoiseParams && (fD = new kD.k(sD.pitHeightPerturbNoiseParams, `${DD}heightPitPerturb${UD}`));
+                     const nD = new kD.k(sD.pitMidpointNoiseParams, `${DD}edgesPitPerturb${UD}`),
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7331) · [Before (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7331)

```diff
-                     lp = new Zp.h(Ip.ravineXZPerturbNoiseParams, `${pp}DistRavPerturb${Op}`);
+                     jD = new kD.k(zD.ravineXZPerturbNoiseParams, `${DD}DistRavPerturb${xD}`);
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7334-L7336` → after: `L7334-L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7334-L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7334-L7336) · [Before (L7334-L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7334-L7336)

```diff
-                   const jp = new Zp.h(Ip.ravineYPerturbNoiseParams, `${pp}yRavinePerturb${Op}`),
-                     qp = `${pp}RavineGen${Op}`,
-                     Cp = new Bp.e("caveRav", Ip.numChunksBetweenRavines, !0, !1, qp, 100, op),
+                   const eD = new kD.k(zD.ravineYPerturbNoiseParams, `${DD}yRavinePerturb${xD}`),
+                     yD = `${DD}RavineGen${xD}`,
+                     hD = new pD.b("caveRav", zD.numChunksBetweenRavines, !0, !1, yD, 100, JD),
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7338` → after: `L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7338) · [Before (L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7338)

```diff
-                   console.assert(ip.chunkSearchRadius <= Ip.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${ip.chunkSearchRadius} ${Ip.numChunksBetweenRavines/2}`);
+                   console.assert(rD.chunkSearchRadius <= zD.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${rD.chunkSearchRadius} ${zD.numChunksBetweenRavines/2}`);
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7343` → after: `L7343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7343) · [Before (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7343)

```diff
-                     vp = new Dp.l(-1, 1);
+                     fD = new dD.m(-1, 1);
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7385` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7385) · [Before (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7385)

```diff
-                     lp = new Zp.h(Ip.sphereXZPerturbNoiseParams, `${pp}DistSpherePerturb${Op}`);
+                     jD = new kD.k(zD.sphereXZPerturbNoiseParams, `${DD}DistSpherePerturb${xD}`);
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7388-L7389` → after: `L7388-L7389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7388-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7388-L7389) · [Before (L7388-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7388-L7389)

```diff
-                   const jp = `${pp}SphereGen${Op}`,
-                     qp = new Bp.e("caveSph", Ip.numChunksBetweenSpheres, !0, !1, jp, 100, op),
+                   const eD = `${DD}SphereGen${xD}`,
+                     yD = new pD.b("caveSph", zD.numChunksBetweenSpheres, !0, !1, eD, 100, JD),
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7391` → after: `L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7391) · [Before (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7391)

```diff
-                   console.assert(Cp.chunkSearchRadius <= Ip.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${Cp.chunkSearchRadius} ${Ip.numChunksBetweenSpheres/2}`);
+                   console.assert(hD.chunkSearchRadius <= zD.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${hD.chunkSearchRadius} ${zD.numChunksBetweenSpheres/2}`);
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7427-L7428` → after: `L7427-L7428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7427-L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7427-L7428) · [Before (L7427-L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7427-L7428)

```diff
-             if (!(0, Tp.G)(gp)) return gp;
-             const Zp = [(0, Tp.w)(pp), (0, Tp.w)(op)],
+             if (!(0, sD.B)(FD)) return FD;
+             const kD = [(0, sD.u)(DD), (0, sD.u)(JD)],
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7446` → after: `L7446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7446) · [Before (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7446)

```diff
-                   Bp = new Dp.h(`pit${Op}|${ap}|${Tp}${this.seed}`),
+                   pD = new dD.g(`pit${xD}|${uD}|${sD}${this.seed}`),
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7456` → after: `L7456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7456) · [Before (L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7456)

```diff
-                   dp = null !== (gp = null === (Zp = zp.pitCeilingThicknessDistribution) || void 0 === Zp ? void 0 : Zp.sample(Bp)) && void 0 !== gp ? gp : 0;
+                   LD = null !== (FD = null === (kD = UD.pitCeilingThicknessDistribution) || void 0 === kD ? void 0 : kD.sample(pD)) && void 0 !== FD ? FD : 0;
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7489` → after: `L7489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7489) · [Before (L7489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7489)

```diff
-                   ap = new Dp.h(`rav${zp}|${Op}|${gp}${this.seed}`),
+                   uD = new dD.g(`rav${UD}|${xD}|${FD}${this.seed}`),
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7495` → after: `L7495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7495) · [Before (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7495)

```diff
-                 (0, Zp.z)(jp);
+                 (0, kD.G)(eD);
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7526` → after: `L7526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7526) · [Before (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7526)

```diff
-                   Op = new Dp.h(`sph${Tp}|${zp}|${gp}${this.seed}`),
+                   xD = new dD.g(`sph${sD}|${UD}|${FD}${this.seed}`),
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7546` → after: `L7546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7546) · [Before (L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7546)

```diff
-       55045: (pp, op, gp) => {
+       55882: (DD, JD, FD) => {
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7548` → after: `L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7548) · [Before (L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7548)

```diff
-           d: () => ip
+           b: () => rD
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7550-L7552` → after: `L7550-L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7550-L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7550-L7552) · [Before (L7550-L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7550-L7552)

```diff
-         var Zp = gp(55039),
-           Tp = gp(55022),
-           zp = gp(2202),
+         var kD = FD(55874),
+           sD = FD(55864),
+           UD = FD(2149),
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7554-L7555` → after: `L7554-L7555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7554-L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7554-L7555) · [Before (L7554-L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7554-L7555)

```diff
-           Dp = gp(776),
-           ap = gp(44190),
+           dD = FD(723),
+           uD = FD(45377),
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7557-L7560` → after: `L7557-L7560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7557-L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7557-L7560) · [Before (L7557-L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7557-L7560)

```diff
-           Ip = gp(42114),
-           lp = gp(55049),
-           bp = gp(55055),
-           jp = gp(55061);
+           zD = FD(43066),
+           jD = FD(55890),
+           tD = FD(55899),
+           eD = FD(55908);
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7563` → after: `L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7563) · [Before (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7563)

```diff
-           const Zp = new bp.c;
+           const kD = new tD.b;
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7566` → after: `L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7566) · [Before (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7566)

```diff
-             if (!(0, Dp.G)(pp)) throw new Error(`Duplicate chunk at ${Tp.chunkX}, ${Tp.chunkY}, ${Tp.chunkZ}`);
+             if (!(0, dD.B)(DD)) throw new Error(`Duplicate chunk at ${sD.chunkX}, ${sD.chunkY}, ${sD.chunkZ}`);
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7569` → after: `L7569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7569) · [Before (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7569)

```diff
-           return new lp.e(pp, {
+           return new jD.b(DD, {
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7584` → after: `L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7584) · [Before (L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7584)

```diff
-             rle: (0, jp.e)("EAABgQEHHAGBARcAAR8HAAEf1wcAAYEBBxwBgQEXAAGBAQIcASIDHAEiAYEBFwABHwcAAR+1BwADgQEHHAOBARMAA4EBBxwDgQETAAGIAQKBAQEcAiICHAIiA4EBEwABiAECgQEHAAOBARMAA4EBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAMdBwABHAIdFQABHQcAAh3KBQANgQEHHAiBAQQAAYgBAR0BiAEKgQEHHAiBAQQA … [truncated]
+             rle: (0, eD.b)("EAABgQEHHAGBARcAAR8HAAEf1wcAAYEBBxwBgQEXAAGBAQIcASIDHAEiAYEBFwABHwcAAR+1BwADgQEHHAOBARMAA4EBBxwDgQETAAGIAQKBAQEcAiICHAIiA4EBEwABiAECgQEHAAOBARMAA4EBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAMdBwABHAIdFQABHQcAAh3KBQANgQEHHAiBAQQAAYgBAR0BiAEKgQEHHAiBAQQA … [truncated]
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7589` → after: `L7589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7589) · [Before (L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7589)

```diff
-             rle: (0, jp.e)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB … [truncated]
+             rle: (0, eD.b)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB … [truncated]
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7594` → after: `L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7594) · [Before (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7594)

```diff
-             rle: (0, jp.e)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwAB … [truncated]
+             rle: (0, eD.b)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwAB … [truncated]
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7599` → after: `L7599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7599) · [Before (L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7599)

```diff
-             rle: (0, jp.e)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI … [truncated]
+             rle: (0, eD.b)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI … [truncated]
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7609` → after: `L7609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7609) · [Before (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7609)

```diff
-             rle: (0, jp.e)("IATgBwAHBAwCBwQGAgcADAQHAAYECwABlgG0BwADBBICAwQIAgMAEgQDAAKBAQYCDAABlgELAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAIEHgICABYECAIXAAGWAQWBAQMcGAAFgQEDHBgA … [truncated]
+             rle: (0, eD.b)("IATgBwAHBAwCBwQGAgcADAQHAAYECwABlgG0BwADBBICAwQIAgMAEgQDAAKBAQYCDAABlgELAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAIEHgICABYECAIXAAGWAQWBAQMcGAAFgQEDHBgA … [truncated]
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7614` → after: `L7614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7614) · [Before (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7614)

```diff
-             rle: (0, jp.e)("IATgBwAJAgkECAIPBAkACAQEAAGeAQYAAZYBugcADAIEBA0CAwQIAgQEBAANBAMAAxwBHQGIAQOBARsAAYgBA4EBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAHgICBAgCFgQCAAMcBYEBDQABlgEKAAMcBYEBGwABHwOBAQEfHAAD … [truncated]
+             rle: (0, eD.b)("IATgBwAJAgkECAIPBAkACAQEAAGeAQYAAZYBugcADAIEBA0CAwQIAgQEBAANBAMAAxwBHQGIAQOBARsAAYgBA4EBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAHgICBAgCFgQCAAMcBYEBDQABlgEKAAMcBYEBGwABHwOBAQEfHAAD … [truncated]
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7619` → after: `L7619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7619) · [Before (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7619)

```diff
-             rle: (0, jp.e)("AQQfAgEAAQQeAgIAAR0EHBUABBwDAAMcFwADHAQAAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx0AAYgBBIEBHAABzRcBgQEBzRccAASBAQGIARwAAc0XAYEBAc0XHAAFgQGZAgABBB8CAQABBB4CAgABHQQcFQAEHAMAAxwXAAMcBAAB7w8fAAHvDx8A … [truncated]
+             rle: (0, eD.b)("AQQfAgEAAQQeAgIAAR0EHBUABBwDAAMcFwADHAQAAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx0AAYgBBIEBHAABzRcBgQEBzRccAASBAQGIARwAAc0XAYEBAc0XHAAFgQGZAgABBB8CAQABBB4CAgABHQQcFQAEHAMAAxwXAAMcBAAB7w8fAAHvDx8A … [truncated]
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7624` → after: `L7624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7624) · [Before (L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7624)

```diff
-             rle: (0, jp.e)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGB … [truncated]
+             rle: (0, eD.b)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGB … [truncated]
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7629` → after: `L7629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7629) · [Before (L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7629)

```diff
-             this.dl = op, this.chunkToFixedPointPrefabs = void 0;
+             this.cj = JD, this.chunkToFixedPointPrefabs = void 0;
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7633` → after: `L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7633) · [Before (L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7633)

```diff
-                 sZ: Tp,
+                 ND: sD,
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7640` → after: `L7640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7640) · [Before (L7640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7640)

```diff
-               if (void 0 === pp) throw new Error(`Fixed-point prefab "${Tp}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
+               if (void 0 === DD) throw new Error(`Fixed-point prefab "${sD}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7691` → after: `L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7691) · [Before (L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7691)

```diff
-               nearestFixedPrefabInfoForChunk: Tp.n.create(this.dl, [pp, op], Zp.j.NumFields, Dp)
+               nearestFixedPrefabInfoForChunk: sD.q.create(this.cj, [DD, JD], kD.f.NumFields, dD)
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7696` → after: `L7696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7696) · [Before (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7696)

```diff
-             const zp = Tp.getOrGenerate(pp, op, Zp.j.DistanceToNearestFixedPrefab);
+             const UD = sD.getOrGenerate(DD, JD, kD.f.DistanceToNearestFixedPrefab);
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7700` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7700) · [Before (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7700)

```diff
-             const Dp = Tp.getOrGenerate(pp, op, Zp.j.HeightOfNearestFixedPrefab);
+             const dD = sD.getOrGenerate(DD, JD, kD.f.HeightOfNearestFixedPrefab);
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7705` → after: `L7705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7705) · [Before (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7705)

```diff
-             return gp.getOrGenerate(pp, op, Zp.j.DistanceToNearestFixedPrefab) <= rp
+             return FD.getOrGenerate(DD, JD, kD.f.DistanceToNearestFixedPrefab) <= BD
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7709` → after: `L7709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7709) · [Before (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7709)

```diff
-             return 0 === gp.getOrGenerate(pp, op, Zp.j.DistanceToNearestFixedPrefab)
+             return 0 === FD.getOrGenerate(DD, JD, kD.f.DistanceToNearestFixedPrefab)
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7727` → after: `L7727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7727) · [Before (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7727)

```diff
-             return `${pp}|${op}`
+             return `${DD}|${JD}`
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7732` → after: `L7732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7732) · [Before (L7732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7732)

```diff
-             if (!(0, Dp.G)(gp)) return gp;
+             if (!(0, dD.B)(FD)) return FD;
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7736-L7740` → after: `L7736-L7740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7736-L7740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7736-L7740) · [Before (L7736-L7740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7736-L7740)

```diff
-             for (let zp = 0; zp < Zp.x; zp += Dp.y)
-               for (let op = 0; op < Zp.y; op += Dp.y)
-                 for (let gp = 0; gp < Zp.z; gp += Dp.y) {
-                   const Op = Bp()(new Uint16Array(Dp.y * Dp.y * Dp.y), [Dp.y, Dp.y, Dp.y]),
-                     ap = pp.getRLEChunk((0, Dp.N)(zp), (0, Dp.N)(op), (0, Dp.N)(gp));
+             for (let UD = 0; UD < kD.x; UD += dD.x)
+               for (let JD = 0; JD < kD.y; JD += dD.x)
+                 for (let FD = 0; FD < kD.z; FD += dD.x) {
+                   const xD = pD()(new Uint16Array(dD.x * dD.x * dD.x), [dD.x, dD.x, dD.x]),
+                     uD = DD.getRLEChunk((0, dD.J)(UD), (0, dD.J)(JD), (0, dD.J)(FD));
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7742-L7744` → after: `L7742-L7744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7742-L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7742-L7744) · [Before (L7742-L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7742-L7744)

```diff
-                   const lp = Math.min(Dp.y, Zp.x - zp),
-                     bp = Math.min(Dp.y, Zp.y - op),
-                     jp = Math.min(Dp.y, Zp.z - gp);
+                   const jD = Math.min(dD.x, kD.x - UD),
+                     tD = Math.min(dD.x, kD.y - JD),
+                     eD = Math.min(dD.x, kD.z - FD);
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7779` → after: `L7779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7779) · [Before (L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7779)

```diff
-             gp.set(pp, op, Zp.j.DistanceToNearestFixedPrefab, Tp), gp.set(pp, op, Zp.j.HeightOfNearestFixedPrefab, zp)
+             FD.set(DD, JD, kD.f.DistanceToNearestFixedPrefab, sD), FD.set(DD, JD, kD.f.HeightOfNearestFixedPrefab, UD)
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7784` → after: `L7784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7784) · [Before (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7784)

```diff
-       55017: (pp, op, gp) => {
+       55855: (DD, JD, FD) => {
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7786-L7788` → after: `L7786-L7788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7786-L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7786-L7788) · [Before (L7786-L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7786-L7788)

```diff
-           c: () => Bp,
-           f: () => ap,
-           h: () => Dp
+           e: () => pD,
+           g: () => uD,
+           i: () => dD
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7790-L7793` → after: `L7790-L7793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7790-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7790-L7793) · [Before (L7790-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7790-L7793)

```diff
-         var Zp = gp(55022),
-           Tp = gp(55039),
-           zp = gp(55031),
-           Op = gp(55045);
+         var kD = FD(55864),
+           sD = FD(55874),
+           UD = FD(55871),
+           xD = FD(55882);
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7796` → after: `L7796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7796) · [Before (L7796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7796)

```diff
-           return new Zp.h([{
+           return new kD.k([{
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7802` → after: `L7802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7802) · [Before (L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7802)

```diff
-           }], `${pp}GlobalHeightmapOffset`)
+           }], `${DD}GlobalHeightmapOffset`)
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7838` → after: `L7838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7838) · [Before (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7838)

```diff
-             null !== jp && (Bp = jp, Ip = zp.l, lp = jp - zp.g, bp = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(pp, op, Tp, Op, gp, Bp, Ip, lp, bp)
+             null !== eD && (pD = eD, zD = UD.q, jD = eD - UD.e, tD = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(DD, JD, sD, xD, FD, pD, zD, jD, tD)
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7862` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7862) · [Before (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7862)

```diff
-                 op < 1 && (jp = Bp + Math.floor((ap - Bp) * op), bp >= jp && (jp = zp.l, Cp = zp.h))
+                 JD < 1 && (eD = pD + Math.floor((uD - pD) * JD), tD >= eD && (eD = UD.q, hD = UD.i))
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7870` → after: `L7870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7870) · [Before (L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7870)

```diff
-               qp = bp - zp.g
+               yD = tD - UD.e
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7880-L7881` → after: `L7880-L7881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7880-L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7880-L7881) · [Before (L7880-L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7880-L7881)

```diff
-             const bp = Op.d.smoothHeightmapForFixedPointPrefab(Math.round(pp + gp / 4), Math.round(op + Zp / 4), ap, this.nearestFixedPrefabInfoForChunk);
-             null !== bp && Bp > (ap = bp) && (Bp = zp.l, lp = 0), Dp.set(pp, op, Tp.f.GroundHeight, ap), Dp.set(pp, op, Tp.f.WaterHeight, Bp), Dp.set(pp, op, Tp.f.CavesAllowedBelowY, Ip), Dp.set(pp, op, Tp.f.IsLake, lp), this.shouldCurtailCave(pp, op, null !== bp) && Dp.set(pp, o … [truncated]
+             const tD = xD.b.smoothHeightmapForFixedPointPrefab(Math.round(DD + FD / 4), Math.round(JD + kD / 4), uD, this.nearestFixedPrefabInfoForChunk);
+             null !== tD && pD > (uD = tD) && (pD = UD.q, jD = 0), dD.set(DD, JD, sD.e.GroundHeight, uD), dD.set(DD, JD, sD.e.WaterHeight, pD), dD.set(DD, JD, sD.e.CavesAllowedBelowY, zD), dD.set(DD, JD, sD.e.IsLake, jD), this.shouldCurtailCave(DD, JD, null !== tD) && dD.set(DD, J … [truncated]
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7893` → after: `L7893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7893) · [Before (L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7893)

```diff
-       55075: (pp, op, gp) => {
+       55917: (DD, JD, FD) => {
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7895` → after: `L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7895) · [Before (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7895)

```diff
-           e: () => Bp
+           b: () => pD
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7897-L7898` → after: `L7897-L7898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7897-L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7897-L7898) · [Before (L7897-L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7897-L7898)

```diff
-         var Zp = gp(55022),
-           Tp = gp(55080),
+         var kD = FD(55864),
+           sD = FD(55923),
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7900-L7902` → after: `L7900-L7902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7900-L7902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7900-L7902) · [Before (L7900-L7902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7900-L7902)

```diff
-           Op = gp(3961),
-           Dp = gp(55116);
-         const ap = new Dp.e("point cells", 500, 6e4);
+           xD = FD(3873),
+           dD = FD(55977);
+         const uD = new dD.b("point cells", 500, 6e4);
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7919` → after: `L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7919) · [Before (L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7919)

```diff
-             if (this.gridSize < gp) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${gp} (chunkSize=${pp}, halfBox=${op}). Points near chunk edges would be missed.`)
+             if (this.gridSize < FD) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${FD} (chunkSize=${DD}, halfBox=${JD}). Points near chunk edges would be missed.`)
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7926` → after: `L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7926) · [Before (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7926)

```diff
-             return !!Zp.has((0, Dp.h)(pp, op))
+             return !!kD.has((0, dD.c)(DD, JD))
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7935` → after: `L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7935) · [Before (L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7935)

```diff
-               const gp = (0, Zp.D)(ap, pp, op);
+               const FD = (0, kD.I)(uD, DD, JD);
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7964` → after: `L7964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7964) · [Before (L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7964)

```diff
-               const pp = (0, Zp.D)(Bp, op, gp);
+               const DD = (0, kD.I)(pD, JD, FD);
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7976` → after: `L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7976) · [Before (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7976)

```diff
-               const lp = (0, Zp.D)(Ip, op, gp) - Op;
+               const jD = (0, kD.I)(zD, JD, FD) - xD;
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8009) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8009)

```diff
-               const zp = new Op.h(`${pp}${op}${this.seed}jitter`);
+               const UD = new xD.g(`${DD}${JD}${this.seed}jitter`);
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8020` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8020) · [Before (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8020)

```diff
-               const Dp = new Op.h(`${pp}${op}${this.seed}pts`),
+               const dD = new xD.g(`${DD}${JD}${this.seed}pts`),
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8048` → after: `L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8048) · [Before (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8048)

```diff
-               for (const pp of Tp) ap.add((0, Dp.h)(pp[0], pp[1]))
+               for (const DD of sD) uD.add((0, dD.c)(DD[0], DD[1]))
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8052` → after: `L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8052) · [Before (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8052)

```diff
-               points: this.useKthClosestPoint ? Tp : null
+               points: this.useKthClosestPoint ? sD : null
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8057` → after: `L8057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8057) · [Before (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8057)

```diff
-       55132: (pp, op, gp) => {
+       55998: (DD, JD, FD) => {
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8061-L8070` → after: `L8061-L8070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8061-L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8061-L8070) · [Before (L8061-L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8061-L8070)

```diff
-         var Zp = gp(55022),
-           Tp = gp(55075),
-           zp = gp(55039),
-           Op = gp(55031),
-           Dp = gp(42114),
-           ap = gp(55129),
-           Bp = gp(747),
-           Ip = gp(776),
-           lp = gp(55055),
-           bp = gp(3961);
+         var kD = FD(55864),
+           sD = FD(55917),
+           UD = FD(55874),
+           xD = FD(55871),
+           dD = FD(43066),
+           uD = FD(55989),
+           pD = FD(699),
+           zD = FD(723),
+           jD = FD(55899),
+           tD = FD(3873);
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8081` → after: `L8081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8081) · [Before (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8081)

```diff
-             return null !== (op = qp[this.suffixMapping[pp]]) && void 0 !== op ? op : []
+             return null !== (JD = yD[this.suffixMapping[DD]]) && void 0 !== JD ? JD : []
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8100` → after: `L8100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8100) · [Before (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8100)

```diff
-               op[gp] = (null !== (Dp = op[gp]) && void 0 !== Dp ? Dp : 0) + 1, op[gp] >= ip && Tp.splice(Tp.indexOf(gp), 1)
+               JD[FD] = (null !== (dD = JD[FD]) && void 0 !== dD ? dD : 0) + 1, JD[FD] >= rD && sD.splice(sD.indexOf(FD), 1)
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8167` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8167) · [Before (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8167)

```diff
-             return `r${pp}|m${Number(op)}`
+             return `r${DD}|m${Number(JD)}`
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8201` → after: `L8201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8201) · [Before (L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8201)

```diff
-             const [, jp, qp] = null !== (Tp = Vp.exec(lp)) && void 0 !== Tp ? Tp : [];
+             const [, eD, yD] = null !== (sD = SD.exec(jD)) && void 0 !== sD ? sD : [];
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8204` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8204) · [Before (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8204)

```diff
-               bp = null !== (Cp = null === (ip = zp[`${Ip}|meta|${[dp.split("").filter(((pp,op)=>jp.split("").some((pp=>{const gp=dp.indexOf(pp);return((Zp?3-gp:gp)+Op)%4===op})))).join(""),qp].filter(Boolean).join("|")}`]) || void 0 === ip ? void 0 : ip.id) && void 0 !== Cp ? Cp … [truncated]
+               tD = null !== (hD = null === (rD = UD[`${zD}|meta|${[LD.split("").filter(((DD,JD)=>eD.split("").some((DD=>{const FD=LD.indexOf(DD);return((kD?3-FD:FD)+xD)%4===JD})))).join(""),yD].filter(Boolean).join("|")}`]) || void 0 === rD ? void 0 : rD.id) && void 0 !== hD ? hD … [truncated]
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8209-L8210` → after: `L8209-L8210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8209-L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8209-L8210) · [Before (L8209-L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8209-L8210)

```diff
-               let op = lp.replace(`rot${Bp}`, `rot${pp}`);
-               Zp && ap.stairsCorner && (op = op.replace(/(Left|Right)$/, (pp => "Left" === pp ? "Right" : "Left"))), Zp && "Chest" === Ip && (op = op.replace(/\|(left|right)$/, ((pp, op) => "left" === op ? "|right" : "|left"))), Zp && "door" === (null === (Up = zp[Ip]) || void 0  … [truncated]
+               let JD = jD.replace(`rot${pD}`, `rot${DD}`);
+               kD && uD.stairsCorner && (JD = JD.replace(/(Left|Right)$/, (DD => "Left" === DD ? "Right" : "Left"))), kD && "Chest" === zD && (JD = JD.replace(/\|(left|right)$/, ((DD, JD) => "left" === JD ? "|right" : "|left"))), kD && "door" === (null === (GD = UD[zD]) || void 0  … [truncated]
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8214` → after: `L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8214) · [Before (L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8214)

```diff
-                 op = `${Tp[1]}|${pp.join("")}`
+                 JD = `${sD[1]}|${DD.join("")}`
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8216-L8217` → after: `L8216-L8217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8216-L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8216-L8217) · [Before (L8216-L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8216-L8217)

```diff
-               const Op = `${Ip}|${op}`;
-               if (bp = null !== (vp = null === (Sp = zp[Op]) || void 0 === Sp ? void 0 : Sp.id) && void 0 !== vp ? vp : null, null === bp) {
+               const xD = `${zD}|${JD}`;
+               if (tD = null !== (fD = null === (nD = UD[xD]) || void 0 === nD ? void 0 : nD.id) && void 0 !== fD ? fD : null, null === tD) {
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8225` → after: `L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8225) · [Before (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8225)

```diff
-         var Rp = gp(44190),
+         var qD = FD(45377),
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8241` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8241) · [Before (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8241)

```diff
-         var yp = gp(55045);
+         var CD = FD(55882);
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8246-L8248` → after: `L8246-L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8246-L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8246-L8248) · [Before (L8246-L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8246-L8248)

```diff
-             const ap = gp.getOrGenerate(pp, op, Dp, zp.b.FloorY);
-             if (ap === Op.k) continue;
-             Lp(Tp, ap, gp.getOrGenerate(pp, op, Dp, zp.b.CeilingY))
+             const uD = FD.getOrGenerate(DD, JD, dD, UD.c.FloorY);
+             if (uD === xD.m) continue;
+             bD(sD, uD, FD.getOrGenerate(DD, JD, dD, UD.c.CeilingY))
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8269` → after: `L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8269) · [Before (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8269)

```diff
-         const kp = new bp.g([{
+         const TD = new tD.e([{
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8282` → after: `L8282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8282) · [Before (L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8282)

```diff
-           Mp = new bp.g([{
+           iD = new tD.e([{
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8292` → after: `L8292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8292) · [Before (L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8292)

```diff
-         const mp = new bp.g(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Oth … [truncated]
+         const ED = new tD.e(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Oth … [truncated]
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8301` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8301) · [Before (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8301)

```diff
-             const op = `${mp.sample(pp)} ${this.mobType}`;
+             const JD = `${ED.sample(DD)} ${this.mobType}`;
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8322` → after: `L8322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8322) · [Before (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8322)

```diff
-                   Zp = null !== (gp = op.itemAttributesDistribution) && void 0 !== gp ? gp : null;
+                   kD = null !== (FD = JD.itemAttributesDistribution) && void 0 !== FD ? FD : null;
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8332` → after: `L8332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8332) · [Before (L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8332)

```diff
-               const zp = new bp.g(Tp);
+               const UD = new tD.e(sD);
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8341` → after: `L8341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8341) · [Before (L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8341)

```diff
-             const gp = Array(Ip.g).fill(null);
+             const FD = Array(zD.j).fill(null);
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8349-L8351` → after: `L8349-L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8349-L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8349-L8351) · [Before (L8349-L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8349-L8351)

```diff
-                   jp = null !== (Tp = null === (zp = lp.amountDistribution) || void 0 === zp ? void 0 : zp.sample(pp)) && void 0 !== Tp ? Tp : null,
-                   qp = null !== (Op = null === (Dp = lp.attributesDistribution) || void 0 === Dp ? void 0 : Dp.sample(pp)) && void 0 !== Op ? Op : {},
-                   Cp = null !== (ap = this.getEnchantmentAttributesForItem(pp, op, bp)) && void 0 !== ap ? ap : {};
+                   eD = null !== (sD = null === (UD = jD.amountDistribution) || void 0 === UD ? void 0 : UD.sample(DD)) && void 0 !== sD ? sD : null,
+                   yD = null !== (xD = null === (dD = jD.attributesDistribution) || void 0 === dD ? void 0 : dD.sample(DD)) && void 0 !== xD ? xD : {},
+                   hD = null !== (uD = this.getEnchantmentAttributesForItem(DD, JD, tD)) && void 0 !== uD ? uD : {};
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8358` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8358) · [Before (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8358)

```diff
-                       ...null !== (Bp = qp.customAttributes) && void 0 !== Bp ? Bp : {},
+                       ...null !== (pD = yD.customAttributes) && void 0 !== pD ? pD : {},
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8365` → after: `L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8365) · [Before (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8365)

```diff
-             return (0, bp.n)(gp, pp), gp
+             return (0, tD.o)(FD, DD), FD
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8652` → after: `L8652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8652) · [Before (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8652)

```diff
-             name: `${pp} Pickaxe`,
+             name: `${DD} Pickaxe`,
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8656` → after: `L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8656) · [Before (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8656)

```diff
-             name: `${pp} Axe`,
+             name: `${DD} Axe`,
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8660` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8660) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8660)

```diff
-             name: `${pp} Spade`,
+             name: `${DD} Spade`,
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8664` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8664) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8664)

```diff
-             name: `${pp} Hoe`,
+             name: `${DD} Hoe`,
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8671)

```diff
-           if (op < 0 || op > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${op}`);
+           if (JD < 0 || JD > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${JD}`);
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8695` → after: `L8695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8695) · [Before (L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8695)

```diff
-             name: `${pp} Sword`,
+             name: `${DD} Sword`,
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8699` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8699) · [Before (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8699)

```diff
-             name: `${pp} Bow`,
+             name: `${DD} Bow`,
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8703` → after: `L8703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8703) · [Before (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8703)

```diff
-             name: `${pp} Crossbow`,
+             name: `${DD} Crossbow`,
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8716` → after: `L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8716) · [Before (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8716)

```diff
-           if (pp === wp.STONE) throw new Error(`${pp} armour is not supported`);
+           if (DD === aD.STONE) throw new Error(`${DD} armour is not supported`);
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8718` → after: `L8718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8718) · [Before (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8718)

```diff
-               name: `${pp} Helmet`,
+               name: `${DD} Helmet`,
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8722` → after: `L8722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8722) · [Before (L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8722)

```diff
-               name: `${pp} Chestplate`,
+               name: `${DD} Chestplate`,
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8726` → after: `L8726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8726) · [Before (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8726)

```diff
-               name: `${pp} Gauntlets`,
+               name: `${DD} Gauntlets`,
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8730` → after: `L8730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8730) · [Before (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8730)

```diff
-               name: `${pp} Leggings`,
+               name: `${DD} Leggings`,
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8734` → after: `L8734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8734) · [Before (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8734)

```diff
-               name: `${pp} Boots`,
+               name: `${DD} Boots`,
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8742` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8742) · [Before (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8742)

```diff
-           [Ip.f.COMMON]: new cp({
+           [zD.h.COMMON]: new MD({
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8771` → after: `L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8771) · [Before (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8771)

```diff
-           [Ip.f.UNCOMMON]: new cp({
+           [zD.h.UNCOMMON]: new MD({
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8800` → after: `L8800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8800) · [Before (L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8800)

```diff
-           [Ip.f.RARE]: new cp({
+           [zD.h.RARE]: new MD({
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8829` → after: `L8829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8829) · [Before (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8829)

```diff
-           [Ip.f.EPIC]: new cp({
+           [zD.h.EPIC]: new MD({
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8866` → after: `L8866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8866) · [Before (L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8866)

```diff
-           [Ip.f.LEGENDARY]: new cp({
+           [zD.h.LEGENDARY]: new MD({
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8992` → after: `L8992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8992) · [Before (L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8992)

```diff
-               op = new bp.h(`${pp}|lootChestIds`),
+               JD = new tD.g(`${DD}|lootChestIds`),
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8996` → after: `L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8996) · [Before (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8996)

```diff
-               Zp = this.lootChestInventoryDistribution.sample(new bp.h(`${pp}|lootChest`), gp);
+               kD = this.lootChestInventoryDistribution.sample(new tD.g(`${DD}|lootChest`), FD);
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9010` → after: `L9010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9010) · [Before (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9010)

```diff
-             this.seed = void 0, this.dl = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
+             this.seed = void 0, this.cj = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9013` → after: `L9013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9013) · [Before (L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9013)

```diff
-               dl: gp,
+               cj: FD,
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9019` → after: `L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9019) · [Before (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9019)

```diff
-             zo.BLOCK_ID_MAPPINGS || (zo.BLOCK_ID_MAPPINGS = new Sp(Zp)), np || (np = new jp(Op)), this.seed = op, this.dl = gp, this.invisibleSolidBlockId = Zp["Invisible Solid"].id, this.emptySpawnerBlockId = Zp["Empty Spawner Block"].id, this.chestToLootChestBlockId = new Bp.d( … [truncated]
+             sJ.BLOCK_ID_MAPPINGS || (sJ.BLOCK_ID_MAPPINGS = new nD(kD)), mD || (mD = new eD(xD)), this.seed = JD, this.cj = FD, this.invisibleSolidBlockId = kD["Invisible Solid"].id, this.emptySpawnerBlockId = kD["Empty Spawner Block"].id, this.chestToLootChestBlockId = new pD.b( … [truncated]
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9026` → after: `L9026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9026) · [Before (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9026)

```diff
-             for (const Tp of zp.s) Ip[Tp] = Zp[`${Tp} Spawner Block`].id;
+             for (const sD of UD.l) zD[sD] = kD[`${sD} Spawner Block`].id;
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9041` → after: `L9041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9041) · [Before (L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9041)

```diff
-                   ap = new Tp.e(`prefab|${pp}|${Op}`, Dp.minDistanceBetweenPrefabs, !1, !0, op, Zp, gp, null, !0)
+                   uD = new sD.b(`prefab|${DD}|${xD}`, dD.minDistanceBetweenPrefabs, !1, !0, JD, kD, FD, null, !0)
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9055` → after: `L9055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9055) · [Before (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9055)

```diff
-             return new bp.h(`${pp}|${op}|${this.seed}|prefabGenerator`)
+             return new tD.g(`${DD}|${JD}|${this.seed}|prefabGenerator`)
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9084` → after: `L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9084) · [Before (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9084)

```diff
-               Bp = this.dl >> 1,
+               pD = this.cj >> 1,
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9086` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9086) · [Before (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9086)

```diff
-               bp = pp + this.dl + this.prefabRadius,
+               tD = DD + this.cj + this.prefabRadius,
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9088` → after: `L9088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9088) · [Before (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9088)

```diff
-               qp = op + this.dl + this.prefabRadius;
+               yD = JD + this.cj + this.prefabRadius;
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9096` → after: `L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9096) · [Before (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9096)

```diff
-                 if (ip === zp.q.SURFACE && rp === zp.m.VERY_HIGH && !Dp.regionMayHaveVeryHighSurfacePrefabs(Ip, jp, bp, qp)) continue;
+                 if (rD === UD.k.SURFACE && BD === UD.h.VERY_HIGH && !dD.regionMayHaveVeryHighSurfacePrefabs(zD, eD, tD, yD)) continue;
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9106` → after: `L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9106) · [Before (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9106)

```diff
-                   if (ip === zp.q.SURFACE && !Bp.canPlaceSurfacePrefab(op, Dp)) continue;
+                   if (rD === UD.k.SURFACE && !pD.canPlaceSurfacePrefab(JD, dD)) continue;
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9125` → after: `L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9125) · [Before (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9125)

```diff
-                       console.error(`Invalid prefab rotation: ${dp}`)
+                       console.error(`Invalid prefab rotation: ${LD}`)
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9142` → after: `L9142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9142) · [Before (L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9142)

```diff
-                   if (ip === zp.q.SURFACE && null !== Bp.maxSurfacePrefabRelief) {
+                   if (rD === UD.k.SURFACE && null !== pD.maxSurfacePrefabRelief) {
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9149` → after: `L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9149) · [Before (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9149)

```diff
-                   const Jp = new lp.c;
+                   const VD = new jD.b;
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9157` → after: `L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9157) · [Before (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9157)

```diff
-                   const Lp = new lp.c;
+                   const bD = new jD.b;
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9188` → after: `L9188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9188) · [Before (L9188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9188)

```diff
-                 const Zp = Tp.getOrGenerate(pp + Ip, op + gp, zp.f.GroundHeight);
+                 const kD = sD.getOrGenerate(DD + zD, JD + FD, UD.e.GroundHeight);
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9209-L9210` → after: `L9209-L9210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9209-L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9209-L9210) · [Before (L9209-L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9209-L9210)

```diff
-                 MZ: pp,
-                 nZ: gp
+                 gD: DD,
+                 vD: FD
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9223` → after: `L9223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9223) · [Before (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9223)

```diff
-                   if (gp.getOrGenerate(Bp, pp, zp.f.WaterHeight) !== Op.l) return {
+                   if (FD.getOrGenerate(pD, DD, UD.e.WaterHeight) !== xD.q) return {
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9227-L9228` → after: `L9227-L9228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9227-L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9227-L9228) · [Before (L9227-L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9227-L9228)

```diff
-                   const op = gp.getOrGenerate(Bp, pp, zp.f.GroundHeight);
-                   if (ap.c.isInCave(Bp, op, pp, Zp)) return {
+                   const JD = FD.getOrGenerate(pD, DD, UD.e.GroundHeight);
+                   if (uD.d.isInCave(pD, JD, DD, kD)) return {
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9232` → after: `L9232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9232) · [Before (L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9232)

```diff
-                   if (yp.d.isNearFixedPointPrefab(Bp, pp, Tp)) return {
+                   if (CD.b.isNearFixedPointPrefab(pD, DD, sD)) return {
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9279-L9280` → after: `L9279-L9280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9279-L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9279-L9280) · [Before (L9279-L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9279-L9280)

```diff
-             if (Dp === this.emptySpawnerBlockId && (Dp = null !== (ap = Zp.spawnerBlockLocationToBlockId.get(pp, op, gp)) && void 0 !== ap ? ap : this.defaultSpawnerBlockId), Dp < 0) return Dp;
-             if (Dp = null !== (zp = null === (Op = Zp.blockIdMapping) || void 0 === Op ? void 0 : Op[Dp]) && void 0 !== zp ? zp : Dp, void 0 !== this.chestToLootChestBlockId.reverseGet(Dp)) {
+             if (dD === this.emptySpawnerBlockId && (dD = null !== (uD = kD.spawnerBlockLocationToBlockId.get(DD, JD, FD)) && void 0 !== uD ? uD : this.defaultSpawnerBlockId), dD < 0) return dD;
+             if (dD = null !== (UD = null === (xD = kD.blockIdMapping) || void 0 === xD ? void 0 : xD[dD]) && void 0 !== UD ? UD : dD, void 0 !== this.chestToLootChestBlockId.reverseGet(dD)) {
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9282` → after: `L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9282) · [Before (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9282)

```diff
-               const zp = null !== (Bp = Zp.chestLocationToQuality.get(pp, op, gp)) && void 0 !== Bp ? Bp : zo.DEFAULT_CHEST_QUALITY,
+               const UD = null !== (pD = kD.chestLocationToQuality.get(DD, JD, FD)) && void 0 !== pD ? pD : sJ.DEFAULT_CHEST_QUALITY,
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9309` → after: `L9309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9309) · [Before (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9309)

```diff
-             } = pp, zp = Fp()(new Int32Array(gp * Zp * Tp), [gp, Zp, Tp]), Op = new lp.c;
+             } = DD, UD = ID()(new Int32Array(FD * kD * sD), [FD, kD, sD]), xD = new jD.b;
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9311` → after: `L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9311) · [Before (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9311)

```diff
-             const ap = new lp.c;
+             const uD = new jD.b;
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9313-L9317` → after: `L9313-L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9313-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9313-L9317) · [Before (L9313-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9313-L9317)

```diff
-             for (let Bp = 0; Bp < gp; Bp += Ip.y)
-               for (let op = 0; op < Zp; op += Ip.y)
-                 for (let lp = 0; lp < Tp; lp += Ip.y) {
-                   const bp = Fp()(new Uint16Array(Ip.y * Ip.y * Ip.y), [Ip.y, Ip.y, Ip.y]),
-                     jp = pp.schematic.getRLEChunk((0, Ip.N)(Bp), (0, Ip.N)(op), (0, Ip.N)(lp));
+             for (let pD = 0; pD < FD; pD += zD.x)
+               for (let JD = 0; JD < kD; JD += zD.x)
+                 for (let jD = 0; jD < sD; jD += zD.x) {
+                   const tD = ID()(new Uint16Array(zD.x * zD.x * zD.x), [zD.x, zD.x, zD.x]),
+                     eD = DD.schematic.getRLEChunk((0, zD.J)(pD), (0, zD.J)(JD), (0, zD.J)(jD));
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9319-L9321` → after: `L9319-L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9319-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9319-L9321) · [Before (L9319-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9319-L9321)

```diff
-                   const qp = Math.min(Ip.y, gp - Bp),
-                     Cp = Math.min(Ip.y, Zp - op),
-                     ip = Math.min(Ip.y, Tp - lp);
+                   const yD = Math.min(zD.x, FD - pD),
+                     hD = Math.min(zD.x, kD - JD),
+                     rD = Math.min(zD.x, sD - jD);
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9330` → after: `L9330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9330) · [Before (L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9330)

```diff
-                         else if (this.emptySpawnerBlockId === Dp) ap.get(Ip, jp, qp) || console.error(`Empty spawner block found in prefab ${pp.schematic.name} at (${Ip}, ${jp}, ${qp}) with no mob type specified. Defaulting to "${zo.DEFAULT_MOB_TYPE}" mob type.`);
+                         else if (this.emptySpawnerBlockId === dD) uD.get(zD, eD, yD) || console.error(`Empty spawner block found in prefab ${DD.schematic.name} at (${zD}, ${eD}, ${yD}) with no mob type specified. Defaulting to "${sJ.DEFAULT_MOB_TYPE}" mob type.`);
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9333` → after: `L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9333) · [Before (L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9333)

```diff
-                           void 0 !== op && (Op.get(Ip, jp, qp) || console.error(`Chest found in prefab ${pp.schematic.name} at (${Ip}, ${jp}, ${qp}) with no quality specified. Defaulting to "${zo.DEFAULT_CHEST_QUALITY}" quality.`), Dp = op)
+                           void 0 !== JD && (xD.get(zD, eD, yD) || console.error(`Chest found in prefab ${DD.schematic.name} at (${zD}, ${eD}, ${yD}) with no quality specified. Defaulting to "${sJ.DEFAULT_CHEST_QUALITY}" quality.`), dD = JD)
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9359-L9360` → after: `L9359-L9360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9359-L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9359-L9360) · [Before (L9359-L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9359-L9360)

```diff
-             MZ: op,
-             nZ: op + gp.dimensionY - 1,
+             gD: JD,
+             vD: JD + FD.dimensionY - 1,
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9370` → after: `L9370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9370) · [Before (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9370)

```diff
-           }(pp, pp.shouldSwapXZ ? gp : op)
+           }(DD, DD.shouldSwapXZ ? FD : JD)
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9377` → after: `L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9377) · [Before (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9377)

```diff
-           }(pp, pp.shouldSwapXZ ? op : gp)
+           }(DD, DD.shouldSwapXZ ? JD : FD)
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9379` → after: `L9379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9379) · [Before (L9379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9379)

```diff
-         zo.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, zo.BLOCK_ID_MAPPINGS = void 0, zo.DEFAULT_MOB_TYPE = "Draugr Zombie", zo.DEFAULT_CHEST_QUALITY = Ip.f.COMMON;
+         sJ.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, sJ.BLOCK_ID_MAPPINGS = void 0, sJ.DEFAULT_MOB_TYPE = "Draugr Zombie", sJ.DEFAULT_CHEST_QUALITY = zD.h.COMMON;
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9409` → after: `L9409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9409) · [Before (L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9409)

```diff
-             this.dl = gp, this.seed = Zp, this.blockMetadata = zp, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
+             this.cj = FD, this.seed = kD, this.blockMetadata = UD, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9552-L9553` → after: `L9552-L9553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9552-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9552-L9553) · [Before (L9552-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9552-L9553)

```diff
-               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((pp => zp[pp].id)), this.maxTreeRadius = pp.maxTreeRadius, this.dl <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
-             if (this.dl <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
+               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((DD => UD[DD].id)), this.maxTreeRadius = DD.maxTreeRadius, this.cj <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
+             if (this.cj <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9627` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9627) · [Before (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9627)

```diff
-               if (pp.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${pp.radius} for canopy type "${Tp}" is larger than tree radius ${this.maxTreeRadius}`)
+               if (DD.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${DD.radius} for canopy type "${sD}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9631-L9632` → after: `L9631-L9632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9631-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9631-L9632) · [Before (L9631-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9631-L9632)

```diff
-             for (const Tp of pp.biomeSelector.NZ) Tp.biome.treeMinDist && (Dp = Math.min(Dp, Tp.biome.treeMinDist), ap = Math.max(ap, Tp.biome.treeMinDist));
-             this.treePointGen = new Tp.e("tree", 6, !0, !1, Zp, 300, gp, {
+             for (const sD of DD.biomeSelector.zJ) sD.biome.treeMinDist && (dD = Math.min(dD, sD.biome.treeMinDist), uD = Math.max(uD, sD.biome.treeMinDist));
+             this.treePointGen = new sD.b("tree", 6, !0, !1, kD, 300, FD, {
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9640-L9641` → after: `L9640-L9641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9640-L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9640-L9641) · [Before (L9640-L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9640-L9641)

```diff
-             for (let jp = pp - this.maxTreeRadius; jp < pp + this.dl + this.maxTreeRadius; jp++)
-               for (let pp = op - this.maxTreeRadius; pp < op + this.dl + this.maxTreeRadius; pp++) {
+             for (let eD = DD - this.maxTreeRadius; eD < DD + this.cj + this.maxTreeRadius; eD++)
+               for (let DD = JD - this.maxTreeRadius; DD < JD + this.cj + this.maxTreeRadius; DD++) {
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9645-L9647` → after: `L9645-L9647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9645-L9647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9645-L9647) · [Before (L9645-L9647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9645-L9647)

```diff
-                   if (op.getTotalTreeChance() <= 0 && console.error("Biome", op, "has 0 total tree chance"), gp.getOrGenerate(jp, pp, zp.f.WaterHeight) !== Op.l) continue;
-                   const Zp = gp.getOrGenerate(jp, pp, zp.f.GroundHeight);
-                   if (ap.c.isInCave(jp, Zp, pp, Tp)) continue;
+                   if (JD.getTotalTreeChance() <= 0 && console.error("Biome", JD, "has 0 total tree chance"), FD.getOrGenerate(eD, DD, UD.e.WaterHeight) !== xD.q) continue;
+                   const kD = FD.getOrGenerate(eD, DD, UD.e.GroundHeight);
+                   if (uD.d.isInCave(eD, kD, DD, sD)) continue;
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9649-L9650` → after: `L9649-L9650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9649-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9649-L9650) · [Before (L9649-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9649-L9650)

```diff
-                   if (yp.d.isNearFixedPointPrefab(jp, pp, Bp)) continue;
-                   const qp = new bp.h(`${jp}${pp}${this.seed}treeHeight`),
+                   if (CD.b.isNearFixedPointPrefab(eD, DD, pD)) continue;
+                   const yD = new tD.g(`${eD}${DD}${this.seed}treeHeight`),
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9659` → after: `L9659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9659) · [Before (L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9659)

```diff
-                       if (gp.getOrGenerate(0 === Up ? jp + op : jp, 0 === Up ? pp : pp + op, zp.f.GroundHeight) !== Zp) {
+                       if (FD.getOrGenerate(0 === GD ? eD + JD : eD, 0 === GD ? DD : DD + JD, UD.e.GroundHeight) !== kD) {
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9680-L9681` → after: `L9680-L9681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9680-L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9680-L9681) · [Before (L9680-L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9680-L9681)

```diff
-               zp = null !== (gp = Tp.minHeight) && void 0 !== gp ? gp : this.minTreeHeight,
-               Op = null !== (Zp = Tp.maxHeight) && void 0 !== Zp ? Zp : this.maxTreeHeight;
+               UD = null !== (FD = sD.minHeight) && void 0 !== FD ? FD : this.minTreeHeight,
+               xD = null !== (kD = sD.maxHeight) && void 0 !== kD ? kD : this.maxTreeHeight;
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9696` → after: `L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9696) · [Before (L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9696)

```diff
-               const Tp = new bp.h(`${zp.treeX}|${zp.treeZ}|${zp.trunkBase}|tree`);
+               const sD = new tD.g(`${UD.treeX}|${UD.treeZ}|${UD.trunkBase}|tree`);
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9714` → after: `L9714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9714) · [Before (L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9714)

```diff
-                 Tp >= op && Tp < op + this.dl && zp >= gp && zp < gp + this.dl && Dp >= Zp && Dp < Zp + this.dl && pp.set(Tp - op, zp - gp, Dp - Zp, Op)
+                 sD >= JD && sD < JD + this.cj && UD >= FD && UD < FD + this.cj && dD >= kD && dD < kD + this.cj && DD.set(sD - JD, UD - FD, dD - kD, xD)
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9718` → after: `L9718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9718) · [Before (L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9718)

```diff
-               for (let pp = -1; pp < lp - 1; pp++) bp(0 === Tp.vineDir ? Dp + pp : Dp, Bp, 0 === Tp.vineDir ? ap : ap + pp);
+               for (let DD = -1; DD < jD - 1; DD++) tD(0 === sD.vineDir ? dD + DD : dD, pD, 0 === sD.vineDir ? uD : uD + DD);
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9743` → after: `L9743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9743) · [Before (L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9743)

```diff
-               Cp = Math.min(jp, gp + this.dl - 1);
+               hD = Math.min(eD, FD + this.cj - 1);
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9746` → after: `L9746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9746) · [Before (L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9746)

```diff
-               Up = Math.min(Op + lp.radius, op + this.dl - 1);
+               GD = Math.min(xD + jD.radius, JD + this.cj - 1);
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9749` → after: `L9749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9749) · [Before (L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9749)

```diff
-               dp = Math.min(Dp + lp.radius, Zp + this.dl - 1);
+               LD = Math.min(dD + jD.radius, kD + this.cj - 1);
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9824` → after: `L9824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9824) · [Before (L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9824)

```diff
-               if (Cp !== Co.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Cp}`);
+               if (hD !== eJ.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${hD}`);
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9831-L9833` → after: `L9831-L9833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9831-L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9831-L9833) · [Before (L9831-L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9831-L9833)

```diff
-             const Op = op + this.dl,
-               Dp = gp + this.dl,
-               ap = Zp + this.dl,
+             const xD = JD + this.cj,
+               dD = FD + this.cj,
+               uD = kD + this.cj,
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9859` → after: `L9859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9859) · [Before (L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9859)

```diff
-             const op = this.dl >> 1,
+             const JD = this.cj >> 1,
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9881` → after: `L9881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9881) · [Before (L9881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9881)

```diff
-         var ro = gp(55116);
+         var rJ = FD(55977);
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9885` → after: `L9885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9885) · [Before (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9885)

```diff
-             this.biomeSelector = pp, this.noWaterHeightmapGenerator = op, this.hydrology = gp, this.lakeRadiusNoiseModifier = zp, this.seed = Op, this.needOutsideWaterDist = ap, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
+             this.biomeSelector = DD, this.noWaterHeightmapGenerator = JD, this.hydrology = FD, this.lakeRadiusNoiseModifier = UD, this.seed = xD, this.needOutsideWaterDist = uD, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9895` → after: `L9895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9895) · [Before (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9895)

```diff
-               if ((0, Zp.E)(lp, pp, op) > zp) continue;
+               if ((0, kD.L)(jD, DD, JD) > UD) continue;
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9899` → after: `L9899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9899) · [Before (L9899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9899)

```diff
-               const Tp = (0, Zp.D)(gp.origin, pp, op),
+               const sD = (0, kD.I)(FD.origin, DD, JD),
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9916` → after: `L9916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9916) · [Before (L9916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9916)

```diff
-             if (!(0, Ip.G)(op)) return op.lake;
+             if (!(0, zD.B)(JD)) return JD.lake;
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9929` → after: `L9929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9929) · [Before (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9929)

```diff
-             } = this, zp = new bp.h(`${pp[0]}|${pp[1]}${this.seed}oasisLake`), Op = this.hydrology.getHydrologyWaterGenInfo(pp[0], pp[1]), Dp = Math.floor(Op.distFromWater - Op.waterRadius - Tp);
+             } = this, UD = new tD.g(`${DD[0]}|${DD[1]}${this.seed}oasisLake`), xD = this.hydrology.getHydrologyWaterGenInfo(DD[0], DD[1]), dD = Math.floor(xD.distFromWater - xD.waterRadius - sD);
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9949` → after: `L9949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9949) · [Before (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9949)

```diff
-             this.biomeSelector = pp, this.noWaterHeightmapGenerator = op, this.needOutsideWaterBodyDist = Op, this.mZ = ap, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+             this.biomeSelector = DD, this.noWaterHeightmapGenerator = JD, this.needOutsideWaterBodyDist = xD, this.lD = uD, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9961` → after: `L9961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9961) · [Before (L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9961)

```diff
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Ro || (Ro = new ro.e("water cells", Dp ? 800 : 60, 6e4)), this.waterBodyInfos = Ro.partition();
+             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, SJ || (SJ = new rJ.b("water cells", dD ? 800 : 60, 6e4)), this.waterBodyInfos = SJ.partition();
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9963` → after: `L9963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9963) · [Before (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9963)

```diff
-             this.cellCenterMaxOffset = this.gridSize / 2 - Bp, this.seed = gp, this.lakeRadiusNoiseModifier = new Zp.h([{
+             this.cellCenterMaxOffset = this.gridSize / 2 - pD, this.seed = FD, this.lakeRadiusNoiseModifier = new kD.k([{
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9969` → after: `L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9969) · [Before (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9969)

```diff
-             }], `${gp}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, Zp.w)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new vo(pp, op, this, this.lakeRadiusNoiseModifier, gp, Tp, Op, Dp)
+             }], `${FD}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, kD.C)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new BJ(DD, JD, this, this.lakeRadiusNoiseModifier, FD, sD, xD, dD)
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9973` → after: `L9973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9973) · [Before (L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9973)

```diff
-             if (!this.mZ) return yo(this.needOutsideWaterBodyDist);
+             if (!this.lD) return qJ(this.needOutsideWaterBodyDist);
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9977` → after: `L9977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9977) · [Before (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9977)

```diff
-             return null === Tp || Ao(Zp) <= Ao(Tp) ? Zp : Tp
+             return null === sD || nJ(kD) <= nJ(sD) ? kD : sD
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10003` → after: `L10003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10003) · [Before (L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10003)

```diff
-                 Wa: pp,
+                 Dp: DD,
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10006` → after: `L10006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10006) · [Before (L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10006)

```diff
-               } = (0, Zp.u)(gp, Tp.origin, Tp.downhill.origin);
+               } = (0, kD.y)(FD, sD.origin, sD.downhill.origin);
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10018` → after: `L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10018) · [Before (L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10018)

```diff
-                 Wa: pp,
+                 Dp: DD,
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10021` → after: `L10021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10021) · [Before (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10021)

```diff
-               } = (0, Zp.u)(gp, bp.origin, Tp.origin), qp = Math.floor(pp);
+               } = (0, kD.y)(FD, tD.origin, sD.origin), yD = Math.floor(DD);
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10042` → after: `L10042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10042) · [Before (L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10042)

```diff
-                 Op *= zp.lakeRadius / this.lakeSettings.maxRadius, bp = zp.lakeRadius - Op, gp = (0, Zp.D)(Tp.origin, pp, op) - bp
+                 xD *= UD.lakeRadius / this.lakeSettings.maxRadius, tD = UD.lakeRadius - xD, FD = (0, kD.I)(sD.origin, DD, JD) - tD
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10056` → after: `L10056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10056) · [Before (L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10056)

```diff
-                 const gp = (0, Zp.D)(Tp.origin, pp, op),
+                 const FD = (0, kD.I)(sD.origin, DD, JD),
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10083` → after: `L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10083) · [Before (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10083)

```diff
-             if (!(0, Ip.G)(gp)) return this.lastReadInfo.cellX = pp, this.lastReadInfo.cellZ = op, this.lastReadInfo.info = gp, gp;
+             if (!(0, zD.B)(FD)) return this.lastReadInfo.cellX = DD, this.lastReadInfo.cellZ = JD, this.lastReadInfo.info = FD, FD;
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10147` → after: `L10147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10147) · [Before (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10147)

```diff
-             return -1 !== Tp ? Zp : null
+             return -1 !== sD ? kD : null
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10152` → after: `L10152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10152) · [Before (L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10152)

```diff
-               Tp = new bp.h(`${pp}${op}${this.seed}riverCell`);
+               sD = new tD.g(`${DD}${JD}${this.seed}riverCell`);
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10192-L10195` → after: `L10192-L10195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10192-L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10192-L10195) · [Before (L10192-L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10192-L10195)

```diff
-           DT: 40,
-           MZ: -85,
-           nZ: -85,
-           aT: .5
+           BJ: 40,
+           gD: -85,
+           vD: -85,
+           LJ: .5
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10199-L10202` → after: `L10199-L10202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10199-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10199-L10202) · [Before (L10199-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10199-L10202)

```diff
-           DT: 13,
-           MZ: -100,
-           nZ: -85,
-           aT: .28
+           BJ: 13,
+           gD: -100,
+           vD: -85,
+           LJ: .28
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10206-L10209` → after: `L10206-L10209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10206-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10206-L10209) · [Before (L10206-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10206-L10209)

```diff
-           DT: 10,
-           MZ: -100,
-           nZ: -75,
-           aT: .4
+           BJ: 10,
+           gD: -100,
+           vD: -75,
+           LJ: .4
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10213-L10216` → after: `L10213-L10216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10213-L10216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10213-L10216) · [Before (L10213-L10216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10213-L10216)

```diff
-           DT: 5,
-           MZ: -80,
-           nZ: 15,
-           aT: .5
+           BJ: 5,
+           gD: -80,
+           vD: 15,
+           LJ: .5
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10220-L10223` → after: `L10220-L10223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10220-L10223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10220-L10223) · [Before (L10220-L10223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10220-L10223)

```diff
-           DT: 4,
-           MZ: -60,
-           nZ: 40,
-           aT: .5
+           BJ: 4,
+           gD: -60,
+           vD: 40,
+           LJ: .5
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10227-L10228` → after: `L10227-L10228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10227-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10227-L10228) · [Before (L10227-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10227-L10228)

```diff
-             this.seed = op, this.dl = gp, this.zT = void 0, this.zT = Zp.map((Zp => {
-               const zp = new Tp.e("ore", Zp.DT, !1, !0, `${op}${Zp.blockName}`, 20, gp, null, !0);
+             this.seed = JD, this.cj = FD, this.rJ = void 0, this.rJ = kD.map((kD => {
+               const UD = new sD.b("ore", kD.BJ, !1, !0, `${JD}${kD.blockName}`, 20, FD, null, !0);
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10230` → after: `L10230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10230) · [Before (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10230)

```diff
-                 SO: (0, Ip.C)(Zp.blockName, pp),
+                 az: (0, zD.A)(kD.blockName, DD),
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10232-L10235` → after: `L10232-L10235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10232-L10235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10232-L10235) · [Before (L10232-L10235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10232-L10235)

```diff
-                 DT: Zp.DT,
-                 MZ: Zp.MZ,
-                 nZ: Zp.nZ,
-                 aT: Zp.aT,
+                 BJ: kD.BJ,
+                 gD: kD.gD,
+                 vD: kD.vD,
+                 LJ: kD.LJ,
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10242-L10245` → after: `L10242-L10245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10242-L10245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10242-L10245) · [Before (L10242-L10245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10242-L10245)

```diff
-               Tp = new bp.h(`${pp}${op}${this.seed}oreExists`);
-             for (const zp of this.zT) {
-               const Op = zp.pointGenerator.getPointsAroundPoint(pp + this.dl / 2, op + this.dl / 2),
-                 Dp = pp + this.dl + zp.radius,
+               sD = new tD.g(`${DD}${JD}${this.seed}oreExists`);
+             for (const UD of this.rJ) {
+               const xD = UD.pointGenerator.getPointsAroundPoint(DD + this.cj / 2, JD + this.cj / 2),
+                 dD = DD + this.cj + UD.radius,
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10247` → after: `L10247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10247) · [Before (L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10247)

```diff
-                 Bp = op + this.dl + zp.radius,
+                 pD = JD + this.cj + UD.radius,
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10251-L10252` → after: `L10251-L10252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10251-L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10251-L10252) · [Before (L10251-L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10251-L10252)

```diff
-                 const Op = new bp.h(`${lp[0]}${lp[1]}${this.seed}ore`),
-                   jp = Math.floor(Op.next() * (zp.nZ + 1 - zp.MZ)) + zp.MZ,
+                 const xD = new tD.g(`${jD[0]}${jD[1]}${this.seed}ore`),
+                   eD = Math.floor(xD.next() * (UD.vD + 1 - UD.gD)) + UD.gD,
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10254` → after: `L10254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10254) · [Before (L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10254)

```diff
-                   Cp = Math.min(pp + this.dl - 1, lp[0] + zp.radius),
+                   hD = Math.min(DD + this.cj - 1, jD[0] + UD.radius),
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10256` → after: `L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10256) · [Before (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10256)

```diff
-                   Up = Math.min(op + this.dl - 1, lp[1] + zp.radius);
+                   GD = Math.min(JD + this.cj - 1, jD[1] + UD.radius);
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10259` → after: `L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10259) · [Before (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10259)

```diff
-                     (0, Zp.x)(lp, pp, op) > zp.radius || (Tp.next() >= zp.aT || gp.push(pp, jp, op, zp.SO))
+                     (0, kD.E)(jD, DD, JD) > UD.radius || (sD.next() >= UD.LJ || FD.push(DD, eD, JD, UD.az))
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10266` → after: `L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10266) · [Before (L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10266)

```diff
-             const ap = gp + this.dl,
+             const uD = FD + this.cj,
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10273` → after: `L10273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10273) · [Before (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10273)

```diff
-               if (Bp < Op.get(lp, bp, zp.f.GroundHeight) - Tp) {
+               if (pD < xD.get(jD, tD, UD.e.GroundHeight) - sD) {
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10280` → after: `L10280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10280) · [Before (L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10280)

```diff
-         var Lo = gp(55118);
+         var CJ = FD(55979);
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10290-L10291` → after: `L10290-L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10290-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10290-L10291) · [Before (L10290-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10290-L10291)

```diff
-             xZ: gp,
-             eZ: Zp,
+             FJ: FD,
+             dJ: kD,
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10301` → after: `L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10301) · [Before (L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10301)

```diff
-           return gp.HZ && Zp.push({
+           return FD.AD && kD.push({
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10303-L10304` → after: `L10303-L10304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10303-L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10303-L10304) · [Before (L10303-L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10303-L10304)

```diff
-             SO: pp[op].id
-           }), gp.uZ && Zp.push({
+             az: DD[JD].id
+           }), FD.DJ && kD.push({
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10306` → after: `L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10306) · [Before (L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10306)

```diff
-             SO: pp[`${op}|meta|rot2|side`].id
+             az: DD[`${JD}|meta|rot2|side`].id
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10309` → after: `L10309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10309) · [Before (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10309)

```diff
-             SO: pp[`${op}|meta|rot4|side`].id
+             az: DD[`${JD}|meta|rot4|side`].id
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10312` → after: `L10312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10312) · [Before (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10312)

```diff
-             SO: pp[`${op}|meta|rot1|side`].id
+             az: DD[`${JD}|meta|rot1|side`].id
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10315-L10316` → after: `L10315-L10316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10315-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10315-L10316) · [Before (L10315-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10315-L10316)

```diff
-             SO: pp[`${op}|meta|rot3|side`].id
-           }), gp.YZ && Zp.push({
+             az: DD[`${JD}|meta|rot3|side`].id
+           }), FD.JJ && kD.push({
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10318` → after: `L10318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10318) · [Before (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10318)

```diff
-             SO: pp[`${op}|meta|rot1|top`].id
+             az: DD[`${JD}|meta|rot1|top`].id
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10327-L10329` → after: `L10327-L10329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10327-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10327-L10329) · [Before (L10327-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10327-L10329)

```diff
-                 HZ: !0,
-                 uZ: !0,
-                 YZ: !0
+                 AD: !0,
+                 DJ: !0,
+                 JJ: !0
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10332-L10335` → after: `L10332-L10335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10332-L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10332-L10335) · [Before (L10332-L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10332-L10335)

```diff
-               QZ: .8,
-               EZ: 0,
-               xZ: .12,
-               eZ: .25,
+               kJ: .8,
+               sJ: 0,
+               FJ: .12,
+               dJ: .25,
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10341-L10343` → after: `L10341-L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10341-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10341-L10343) · [Before (L10341-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10341-L10343)

```diff
-                 HZ: !0,
-                 uZ: !0,
-                 YZ: !1
+                 AD: !0,
+                 DJ: !0,
+                 JJ: !1
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10346-L10348` → after: `L10346-L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10346-L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10346-L10348) · [Before (L10346-L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10346-L10348)

```diff
-               QZ: .7,
-               EZ: 2,
-               xZ: .58
+               kJ: .7,
+               sJ: 2,
+               FJ: .58
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10351` → after: `L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10351) · [Before (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10351)

```diff
-             const gp = op.hZ;
+             const FD = JD.UJ;
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10355-L10357` → after: `L10355-L10357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10355-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10355-L10357) · [Before (L10355-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10355-L10357)

```diff
-                 HZ: op.HZ,
-                 uZ: op.uZ,
-                 YZ: op.YZ
+                 AD: JD.AD,
+                 DJ: JD.DJ,
+                 JJ: JD.JJ
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10360-L10365` → after: `L10360-L10365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10360-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10360-L10365) · [Before (L10360-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10360-L10365)

```diff
-               QZ: op.QZ,
-               EZ: op.EZ,
-               xZ: op.xZ,
-               eZ: null === gp || void 0 === gp ? void 0 : gp.eZ,
-               shallowClusterY: null === gp || void 0 === gp ? void 0 : gp.fZ,
-               deepClusterY: null === gp || void 0 === gp ? void 0 : gp.KZ
+               kJ: JD.kJ,
+               sJ: JD.sJ,
+               FJ: JD.FJ,
+               dJ: null === FD || void 0 === FD ? void 0 : FD.dJ,
+               shallowClusterY: null === FD || void 0 === FD ? void 0 : FD.uJ,
+               deepClusterY: null === FD || void 0 === FD ? void 0 : FD.pJ
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10384` → after: `L10384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10384) · [Before (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10384)

```diff
-             const Zp = this.heightmapVals.getOrGenerate(pp, op, zp.f.GroundHeight) - this.surfaceMargin,
+             const kD = this.heightmapVals.getOrGenerate(DD, JD, UD.e.GroundHeight) - this.surfaceMargin,
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10391` → after: `L10391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10391) · [Before (L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10391)

```diff
-               pp - zp.floorY + 1 < Tp || Op.push(pp === zp.ceilingY ? zp : {
+               DD - UD.floorY + 1 < sD || xD.push(DD === UD.ceilingY ? UD : {
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10401` → after: `L10401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10401) · [Before (L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10401)

```diff
-             this.heightmapVals = pp, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new Zp.k(new Po(op)), this.decoratableCavesCache = new Zp.k(new Ho(op, pp, gp, Tp))
+             this.heightmapVals = DD, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new kD.o(new MJ(JD)), this.decoratableCavesCache = new kD.o(new NJ(JD, DD, FD, sD))
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10407` → after: `L10407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10407) · [Before (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10407)

```diff
-             return this.heightmapVals.getOrGenerate(pp, op, zp.f.GroundHeight)
+             return this.heightmapVals.getOrGenerate(DD, JD, UD.e.GroundHeight)
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10426` → after: `L10426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10426) · [Before (L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10426)

```diff
-             Yo(pp + ap.offset[0], op + ap.offset[1], gp + ap.offset[2], zp) && (ap.offset === ko ? Op = ap : Dp.push(ap))
+             RJ(DD + uD.offset[0], JD + uD.offset[1], FD + uD.offset[2], UD) && (uD.offset === ZJ ? xD = uD : dD.push(uD))
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10428` → after: `L10428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10428) · [Before (L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10428)

```diff
-           return null !== Op ? Op : 0 === Dp.length ? null : Dp[Math.floor(Tp * Dp.length)]
+           return null !== xD ? xD : 0 === dD.length ? null : dD[Math.floor(sD * dD.length)]
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10433` → after: `L10433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10433) · [Before (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10433)

```diff
-             this.dl = op, this.seed = gp, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
+             this.cj = JD, this.seed = FD, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10439` → after: `L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10439) · [Before (L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10439)

```diff
-               if (!Number.isInteger(Tp.clusterBoxSize) || Tp.clusterBoxSize < 2 || Tp.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Tp.seedPrefix}" has invalid clusterBoxSize (${Tp.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
+               if (!Number.isInteger(sD.clusterBoxSize) || sD.clusterBoxSize < 2 || sD.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${sD.seedPrefix}" has invalid clusterBoxSize (${sD.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10441` → after: `L10441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10441) · [Before (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10441)

```diff
-               pp > Op && (Op = pp), Dp += Math.max(Tp.xZ, null !== (ap = Tp.eZ) && void 0 !== ap ? ap : Tp.xZ)
+               DD > xD && (xD = DD), dD += Math.max(sD.FJ, null !== (uD = sD.dJ) && void 0 !== uD ? uD : sD.FJ)
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10443-L10444` → after: `L10443-L10444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10443-L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10443-L10444) · [Before (L10443-L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10443-L10444)

```diff
-             if (Dp > 1) throw new Error(`Cave decoration cluster chances sum to ${Dp} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
-             this.pointsGen = new Tp.e("caveDeco", 10, !1, !0, gp, 4, op, null, !0), this.pointsGen.assertReachableFromChunkCentre(op, Op), this.configs = zp, this.maxHalfBox = Op
+             if (dD > 1) throw new Error(`Cave decoration cluster chances sum to ${dD} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
+             this.pointsGen = new sD.b("caveDeco", 10, !1, !0, FD, 4, JD, null, !0), this.pointsGen.assertReachableFromChunkCentre(JD, xD), this.configs = UD, this.maxHalfBox = xD
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10448` → after: `L10448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10448) · [Before (L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10448)

```diff
-               zp = this.dl,
+               UD = this.cj,
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10465` → after: `L10465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10465) · [Before (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10465)

```diff
-             for (const Dp of zp) Dp.y >= gp && Dp.y < Op && pp.set(Dp.x - op, Dp.y - gp, Dp.z - Zp, Dp.SO)
+             for (const dD of UD) dD.y >= FD && dD.y < xD && DD.set(dD.x - JD, dD.y - FD, dD.z - kD, dD.az)
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10470` → after: `L10470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10470) · [Before (L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10470)

```diff
-             const Bp = new bp.h(`${this.seed}|${pp}|${op}|cluster`),
+             const pD = new tD.g(`${this.seed}|${DD}|${JD}|cluster`),
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10484` → after: `L10484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10484) · [Before (L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10484)

```diff
-             if (this.scatterClusterCells(pp, Cp, op, Up, Op, Bp, rp), !(rp.length < Up.EZ))
+             if (this.scatterClusterCells(DD, hD, JD, GD, xD, pD, BD), !(BD.length < GD.sJ))
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10490` → after: `L10490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10490) · [Before (L10490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10490)

```diff
-               QZ: ap,
+               kJ: uD,
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10510` → after: `L10510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10510) · [Before (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10510)

```diff
-                     SO: rp.SO
+                     az: BD.az
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10523-L10524` → after: `L10523-L10524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10523-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10523-L10524) · [Before (L10523-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10523-L10524)

```diff
-           constructor(pp, op, gp, Zp, zp, Op, Dp) {
-             this.prefabGenerator = Zp, this.seed = void 0, this.dl = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.waterId = void 0,  … [truncated]
+           constructor(DD, JD, FD, kD, UD, xD, dD, uD) {
+             this.prefabGenerator = kD, this.seed = void 0, this.cj = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10527` → after: `L10527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10527) · [Before (L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10527)

```diff
-             if (gp + this.dl <= Op.p.bedrockLevel) return {
+             if (FD + this.cj <= xD.t.bedrockLevel) return {
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10530` → after: `L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10530) · [Before (L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10530)

```diff
-             const dp = new lp.c,
+             const LD = new jD.b,
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10534-L10536` → after: `L10534-L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10534-L10536) · [Before (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10534-L10536)

```diff
-             if (vp >= gp && Vp < gp + this.dl)
-               for (let Zp = op; Zp < op + this.dl; Zp++)
-                 for (let ap = Tp; ap < Tp + this.dl; ap++) {
+             if (fD >= FD && SD < FD + this.cj)
+               for (let kD = JD; kD < JD + this.cj; kD++)
+                 for (let uD = sD; uD < sD + this.cj; uD++) {
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10539-L10541` → after: `L10539-L10541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10539-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10539-L10541) · [Before (L10539-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10539-L10541)

```diff
-                     lp = Dp.get(Zp, ap, zp.f.GroundHeight);
-                   if (lp >= gp && lp < gp + this.dl) {
-                     const Bp = Dp.get(Zp, ap, zp.f.IsLake) === Op.h ? Ip.getDryBedBlock(Zp, lp, ap) : Ip.getTopsoilBlock(Zp, lp, ap);
+                     jD = dD.get(kD, uD, UD.e.GroundHeight);
+                   if (jD >= FD && jD < FD + this.cj) {
+                     const pD = dD.get(kD, uD, UD.e.IsLake) === xD.i ? zD.getDryBedBlock(kD, jD, uD) : zD.getTopsoilBlock(kD, jD, uD);
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10545-L10547` → after: `L10545-L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10545-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10545-L10547) · [Before (L10545-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10545-L10547)

```diff
-             if (vp + 1 >= gp && Vp - 4 < gp + this.dl)
-               for (let Zp = op; Zp < op + this.dl; Zp++)
-                 for (let Op = Tp; Op < Tp + this.dl; Op++) {
+             if (fD + 1 >= FD && SD - 4 < FD + this.cj)
+               for (let kD = JD; kD < JD + this.cj; kD++)
+                 for (let xD = sD; xD < sD + this.cj; xD++) {
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10550-L10551` → after: `L10550-L10551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10550-L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10550-L10551) · [Before (L10550-L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10550-L10551)

```diff
-                     Ip = Dp.get(Zp, Op, zp.f.GroundHeight),
-                     lp = Math.min(Ip, gp + this.dl);
+                     zD = dD.get(kD, xD, UD.e.GroundHeight),
+                     jD = Math.min(zD, FD + this.cj);
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10559-L10560` → after: `L10559-L10560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10559-L10560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10559-L10560) · [Before (L10559-L10560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10559-L10560)

```diff
-               for (let gp = Math.max(Tp - 4, 0); gp < Math.min(Tp, this.dl); gp++) pp.set(op, gp, zp, this.dirtId);
-               Tp >= 0 && Tp < this.dl && pp.set(op, Tp, zp, this.grassBlockId)
+               for (let FD = Math.max(sD - 4, 0); FD < Math.min(sD, this.cj); FD++) DD.set(JD, FD, UD, this.dirtId);
+               sD >= 0 && sD < this.cj && DD.set(JD, sD, UD, this.grassBlockId)
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10564-L10565` → after: `L10564-L10565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10564-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10564-L10565) · [Before (L10564-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10564-L10565)

```diff
-               for (let Op = op; Op < op + this.dl; Op++)
-                 for (let ap = Tp; ap < Tp + this.dl; ap++) {
+               for (let xD = JD; xD < JD + this.cj; xD++)
+                 for (let uD = sD; uD < sD + this.cj; uD++) {
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10567-L10568` → after: `L10567-L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10567-L10568) · [Before (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10567-L10568)

```diff
-                     Ip = Dp.get(Op, ap, zp.f.GroundHeight),
-                     lp = Math.min(Ip - 4, gp + this.dl),
+                     zD = dD.get(xD, uD, UD.e.GroundHeight),
+                     jD = Math.min(zD - 4, FD + this.cj),
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10573` → after: `L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10573) · [Before (L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10573)

```diff
-                     pp.set(Op - op, Zp - gp, ap - Tp, 0 !== zp ? zp : Bp)
+                     DD.set(xD - JD, kD - FD, uD - sD, 0 !== UD ? UD : pD)
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10577-L10579` → after: `L10577-L10579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10577-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10577-L10579) · [Before (L10577-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10577-L10579)

```diff
-             if (vp - 4 >= gp && this.oreGenerator.addOresToChunk(pp, op, gp, Tp, 4, Dp, qp), vp >= gp && (ap.c.addCavesToChunk(pp, op, gp, Tp, Dp, jp), Qo.addCaveDecorationsToChunk(pp, op, gp, Tp, this.dl, Up)), Op.p.bedrockLevel >= gp && Op.p.bedrockLevel < gp + this.dl)
-               for (let Zp = op; Zp < op + this.dl; Zp++)
-                 for (let zp = Tp; zp < Tp + this.dl; zp++) pp.set(Zp - op, Op.p.bedrockLevel - gp, zp - Tp, this.bedrockId);
+             if (fD - 4 >= FD && this.oreGenerator.addOresToChunk(DD, JD, FD, sD, 4, dD, yD), fD >= FD && (uD.d.addCavesToChunk(DD, JD, FD, sD, dD, eD), oJ.addCaveDecorationsToChunk(DD, JD, FD, sD, this.cj, GD)), xD.t.bedrockLevel >= FD && xD.t.bedrockLevel < FD + this.cj)
+               for (let kD = JD; kD < JD + this.cj; kD++)
+                 for (let UD = sD; UD < sD + this.cj; UD++) DD.set(kD - JD, xD.t.bedrockLevel - FD, UD - sD, this.bedrockId);
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10583-L10585` → after: `L10583-L10585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10583-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10583-L10585) · [Before (L10583-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10583-L10585)

```diff
-                 Op = Math.min(op + this.dl - 1, zp.maxX),
-                 Dp = Math.min(gp + this.dl - 1, zp.nZ),
-                 ap = Math.min(Tp + this.dl - 1, zp.maxZ);
+                 xD = Math.min(JD + this.cj - 1, UD.maxX),
+                 dD = Math.min(FD + this.cj - 1, UD.vD),
+                 uD = Math.min(sD + this.cj - 1, UD.maxZ);
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10587` → after: `L10587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10587) · [Before (L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10587)

```diff
-                 for (let Op = Math.max(gp, zp.MZ); Op <= Dp; Op++)
+                 for (let xD = Math.max(FD, UD.gD); xD <= dD; xD++)
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10600-L10601` → after: `L10600-L10604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10600-L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10600-L10604) · [Before (L10600-L10601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10600-L10601)

```diff
-               for (let gp = Math.max(zp, 0); gp < Math.min(Op, this.dl); gp++) pp.set(op, gp, Tp, this.waterId);
-               Op >= 0 && Op < this.dl && pp.set(op, Op, Tp, Fp[Zp + 4])
+               for (let FD = Math.max(UD, 0); FD < Math.min(xD, this.cj); FD++) DD.set(JD, FD, sD, this.spanWaterId);
+               if (xD >= 0 && xD < this.cj) {
+                 const FD = ID[kD + 4];
+                 DD.set(JD, xD, sD, FD === this.stillWaterId ? this.spanWaterId : FD)
+               }
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10604-L10609` → after: `L10607-L10612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10607-L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10607-L10612) · [Before (L10604-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10604-L10609)

```diff
-             if (this.addSurfaceBlocks(pp, gp, rp.lilyPads), Sp && vp >= gp && Vp < gp + this.dl)
-               for (let ap = op; ap < op + this.dl; ap++)
-                 for (let Bp = Tp; Bp < Tp + this.dl; Bp++) {
-                   const Ip = Dp.get(ap, Bp, zp.f.WaterHeight),
-                     lp = Dp.get(ap, Bp, zp.f.GroundHeight);
-                   if (Ip !== Op.l && lp >= gp && lp < gp + this.dl)
+             if (this.addSurfaceBlocks(DD, FD, BD.lilyPads), nD && fD >= FD && SD < FD + this.cj)
+               for (let uD = JD; uD < JD + this.cj; uD++)
+                 for (let pD = sD; pD < sD + this.cj; pD++) {
+                   const zD = dD.get(uD, pD, UD.e.WaterHeight),
+                     jD = dD.get(uD, pD, UD.e.GroundHeight);
+                   if (zD !== xD.q && jD >= FD && jD < FD + this.cj)
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10613` → after: `L10616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10616) · [Before (L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10613)

```diff
-                       if ((0, Zp.E)(zp, ap, Bp) < 100) Ap === zp[0] && sp === zp[1] || (Ap = zp[0], sp = zp[1], Jp = new bp.h(`${this.seed}${Ap}${sp}`).next() < .3 ? this.chalkId : this.clayId), pp.set(ap - op, lp - gp, Bp - Tp, Jp), lp - 1 >= gp && pp.set(ap - op, lp - 1 - gp, B … [truncated]
+                       if ((0, kD.L)(UD, uD, pD) < 100) cD === UD[0] && ZD === UD[1] || (cD = UD[0], ZD = UD[1], VD = new tD.g(`${this.seed}${cD}${ZD}`).next() < .3 ? this.chalkId : this.clayId), DD.set(uD - JD, jD - FD, pD - sD, VD), jD - 1 >= FD && DD.set(uD - JD, jD - 1 - FD, p … [truncated]
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10622-L10625` → after: `L10625-L10628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10625-L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10625-L10628) · [Before (L10622-L10625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10622-L10625)

```diff
-               for (let zp = op; zp < op + this.dl; zp++)
-                 for (let Op = gp; Op < gp + this.dl; Op++)
-                   for (let Dp = Tp; Dp < Tp + this.dl; Dp++) {
-                     const ap = yp.d.getBlockFromFixedPointPrefab(zp, Op, Dp, Zp);
+               for (let UD = JD; UD < JD + this.cj; UD++)
+                 for (let xD = FD; xD < FD + this.cj; xD++)
+                   for (let dD = sD; dD < sD + this.cj; dD++) {
+                     const uD = CD.b.getBlockFromFixedPointPrefab(UD, xD, dD, kD);
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10646` → after: `L10649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10649) · [Before (L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10646)

```diff
-               Tp >= 0 && Tp < this.dl && pp.set(gp[Zp], Tp, gp[Zp + 2], gp[Zp + 3])
+               sD >= 0 && sD < this.cj && DD.set(FD[kD], sD, FD[kD + 2], FD[kD + 3])
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10660` → after: `L10663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10663) · [Before (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10660)

```diff
-             this.dl = pp, this.biomeSelector = op, this.seed = gp, this.random = new bp.h(""), this.lilyPadId = void 0, this.lilyPadId = Zp["Lily Pad"].id
+             this.cj = DD, this.biomeSelector = JD, this.seed = FD, this.random = new tD.g(""), this.lilyPadId = void 0, this.lilyPadId = kD["Lily Pad"].id
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10670-L10671` → after: `L10673-L10674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10673-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10673-L10674) · [Before (L10670-L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10670-L10671)

```diff
-             for (let ip = pp; ip < pp + this.dl; ip++)
-               for (let Up = op; Up < op + this.dl; Up++) {
+             for (let rD = DD; rD < DD + this.cj; rD++)
+               for (let GD = JD; GD < JD + this.cj; GD++) {
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10673-L10674` → after: `L10676-L10677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10676-L10677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10676-L10677) · [Before (L10673-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10673-L10674)

```diff
-                   dp = gp.getOrGenerate(ip, Up, zp.f.GroundHeight),
-                   Vp = gp.getOrGenerate(ip, Up, zp.f.WaterHeight);
+                   LD = FD.getOrGenerate(rD, GD, UD.e.GroundHeight),
+                   SD = FD.getOrGenerate(rD, GD, UD.e.WaterHeight);
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10678-L10679` → after: `L10681-L10682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10681-L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10681-L10682) · [Before (L10678-L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10678-L10679)

```diff
-                 if (Vp !== Op.l) {
-                   Cp = !0, dp < Vp && Bp.push(vp, Sp, dp + 1, Vp, rp.topwaterBlockType), rp.hasScatteredLakes && 1 === gp.getOrGenerate(ip, Up, zp.f.IsLake) && (this.random.reseed(`${ip}|${Up}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(ip, Up, gp) && lp … [truncated]
+                 if (SD !== xD.q) {
+                   hD = !0, LD < SD && pD.push(fD, nD, LD + 1, SD, BD.topwaterBlockType), BD.hasScatteredLakes && 1 === FD.getOrGenerate(rD, GD, UD.e.IsLake) && (this.random.reseed(`${rD}|${GD}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(rD, GD, FD) && jD … [truncated]
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10683-L10684` → after: `L10686-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10686-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10686-L10687) · [Before (L10683-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10683-L10684)

```diff
-                 if (rp.hasScatteredLakes && this.isBesideLake(ip, Up, gp) && (this.random.reseed(`${ip}|${Up}|${this.seed}oasisShore`), this.random.next() < .85 && (Ip.push(vp, dp, Sp), Rp = this.biomeSelector.baseBiome.floraGenerator)), !ap.c.isInCave(ip, dp, Up, Zp) && !yp.d.is … [truncated]
-                   for (let gp = dp + 1; gp <= dp + rp.maxFloraHeight; gp += this.dl) bp.startY = gp, Rp.addBiomeFloraToColumn(bp, pp, op, ip, gp, Up, dp)
+                 if (BD.hasScatteredLakes && this.isBesideLake(rD, GD, FD) && (this.random.reseed(`${rD}|${GD}|${this.seed}oasisShore`), this.random.next() < .85 && (zD.push(fD, LD, nD), qD = this.biomeSelector.baseBiome.floraGenerator)), !uD.d.isInCave(rD, LD, GD, kD) && !CD.b.is … [truncated]
+                   for (let FD = LD + 1; FD <= LD + BD.maxFloraHeight; FD += this.cj) tD.startY = FD, qD.addBiomeFloraToColumn(tD, DD, JD, rD, FD, GD, LD)
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10697` → after: `L10700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10700) · [Before (L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10697)

```diff
-             return gp.getOrGenerate(pp + 1, op, zp.f.WaterHeight) !== Op.l && gp.getOrGenerate(pp - 1, op, zp.f.WaterHeight) !== Op.l && gp.getOrGenerate(pp, op + 1, zp.f.WaterHeight) !== Op.l && gp.getOrGenerate(pp, op - 1, zp.f.WaterHeight) !== Op.l
+             return FD.getOrGenerate(DD + 1, JD, UD.e.WaterHeight) !== xD.q && FD.getOrGenerate(DD - 1, JD, UD.e.WaterHeight) !== xD.q && FD.getOrGenerate(DD, JD + 1, UD.e.WaterHeight) !== xD.q && FD.getOrGenerate(DD, JD - 1, UD.e.WaterHeight) !== xD.q
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10703` → after: `L10706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10706) · [Before (L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10703)

```diff
-             return gp.getOrGenerate(pp, op, zp.f.WaterHeight) !== Op.l && 1 === gp.getOrGenerate(pp, op, zp.f.IsLake)
+             return FD.getOrGenerate(DD, JD, UD.e.WaterHeight) !== xD.q && 1 === FD.getOrGenerate(DD, JD, UD.e.IsLake)
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10706` → after: `L10709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10709) · [Before (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10706)

```diff
-         var fo = gp(55017);
+         var OJ = FD(55855);
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10709` → after: `L10712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10712) · [Before (L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10709)

```diff
-           constructor(pp, op, gp, Tp, Op, Dp, Bp, Ip, lp) {
+           constructor(DD, JD, FD, sD, xD, dD, pD, zD, jD, tD) {
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10711` → after: `L10714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10714) · [Before (L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10711)

```diff
-             if (this.dl = pp, this.hashChunkContents = lp, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             if (this.cj = DD, this.hashChunkContents = jD, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10713` → after: `L10716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10716) · [Before (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10713)

```diff
-               Ko = new ro.e("chunk columns", pp, 4e4)
+               QJ = new rJ.b("chunk columns", DD, 4e4)
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10715-L10716` → after: `L10718-L10719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10718-L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10718-L10719) · [Before (L10715-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10715-L10716)

```diff
-             this.chunkColumnInfos = Ko.partition(), this.caveGenerator = new ap.c(Tp, pp, op, null !== (bp = null === Bp || void 0 === Bp ? void 0 : Bp.WZ.GZ) && void 0 !== bp ? bp : "Lava");
-             const dp = new Jo(op, Tp, pp, null !== (jp = null === Bp || void 0 === Bp ? void 0 : Bp.zT) && void 0 !== jp ? jp : [...so, ...null !== (qp = null === Ip || void 0 === Ip ? void 0 : Ip.qT) && void 0 !== qp ? qp : []]),
+             this.chunkColumnInfos = QJ.partition(), this.caveGenerator = new uD.d(sD, DD, JD, null !== (eD = null === pD || void 0 === pD ? void 0 : pD.OD.XD) && void 0 !== eD ? eD : "Lava");
+             const SD = new cJ(JD, sD, DD, null !== (yD = null === pD || void 0 === pD ? void 0 : pD.rJ) && void 0 !== yD ? yD : [...IJ, ...null !== (hD = null === zD || void 0 === zD ? void 0 : zD.IJ) && void 0 !== hD ? hD : []]),
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10718` → after: `L10721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10721) · [Before (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10718)

```diff
-                 dl: pp,
+                 cj: DD,
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10726-L10729` → after: `L10729-L10732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10729-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10729-L10732) · [Before (L10726-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10726-L10729)

```diff
-               vp = null !== (Cp = null === Bp || void 0 === Bp ? void 0 : Bp.NZ) && void 0 !== Cp ? Cp : null,
-               Sp = null !== (ip = null === Ip || void 0 === Ip ? void 0 : Ip.buildBiomes) && void 0 !== ip ? ip : null,
-               Rp = null !== vp ? (0, Lo.f)(vp, Vp) : null !== Sp ? this.buildTerrainBiomes(Sp, Vp) : (0, Lo.j)(Vp);
-             this.biomeSelector = new Lo.b(this, dp, Tp, pp, op, Rp), this.treeGenerator = new io(this, this.biomeSelector, pp, Tp, op), this.fixedPointPrefabTracker = new yp.d(Dp, pp), this.prefabGenerator = new zo({
+               nD = null !== (rD = null === pD || void 0 === pD ? void 0 : pD.zJ) && void 0 !== rD ? rD : null,
+               qD = null !== (GD = null === zD || void 0 === zD ? void 0 : zD.buildBiomes) && void 0 !== GD ? GD : null,
+               ID = null !== nD ? (0, CJ.h)(nD, fD) : null !== qD ? this.buildTerrainBiomes(qD, fD) : (0, CJ.l)(fD);
+             this.biomeSelector = new CJ.d(this, SD, sD, DD, JD, ID), this.treeGenerator = new yJ(this, this.biomeSelector, DD, sD, JD), this.fixedPointPrefabTracker = new CD.b(dD, DD), this.prefabGenerator = new sJ({
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10731` → after: `L10734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10734) · [Before (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10731)

```diff
-               dl: pp,
+               cj: DD,
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10735` → after: `L10738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10738) · [Before (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10735)

```diff
-                 [zp.q.SURFACE]: {
+                 [UD.k.SURFACE]: {
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10737` → after: `L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10740) · [Before (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10737)

```diff
-                     [zp.m.MEDIUM]: {
+                     [UD.h.MEDIUM]: {
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10740` → after: `L10743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10743) · [Before (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10740)

```diff
-                     [zp.m.HIGH]: {
+                     [UD.h.HIGH]: {
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10743` → after: `L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10746) · [Before (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10743)

```diff
-                     [zp.m.VERY_HIGH]: {
+                     [UD.h.VERY_HIGH]: {
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10748` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10751) · [Before (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10748)

```diff
-                 [zp.q.UNDERGROUND]: {
+                 [UD.k.UNDERGROUND]: {
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10750` → after: `L10753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10753) · [Before (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10750)

```diff
-                     [zp.m.MEDIUM]: {
+                     [UD.h.MEDIUM]: {
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10753-L10754` → after: `L10756-L10757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10756-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10756-L10757) · [Before (L10753-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10753-L10754)

```diff
-                     [zp.m.HIGH]: null,
-                     [zp.m.VERY_HIGH]: null
+                     [UD.h.HIGH]: null,
+                     [UD.h.VERY_HIGH]: null
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10759` → after: `L10762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10762) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10759)

```diff
-             }), this.noWaterHeightmapGenerator = new fo.f((0, fo.h)(Tp)), this.heightmapPerturb = new Zp.h([{
+             }), this.noWaterHeightmapGenerator = new OJ.g((0, OJ.i)(sD)), this.heightmapPerturb = new kD.k([{
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10768` → after: `L10771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10771) · [Before (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10768)

```diff
-             }], `${Tp}HeightmapPerturb`);
+             }], `${sD}HeightmapPerturb`);
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10774` → after: `L10777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10777) · [Before (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10774)

```diff
-             this.waterBodyGenerator = new Fo(this.biomeSelector, this.noWaterHeightmapGenerator, Tp, pp, Fp, this.needOutsideWaterDist, Op, null === (Up = null === Bp || void 0 === Bp ? void 0 : Bp.mZ) || void 0 === Up || Up), this.caveDecorationGenerator = new Qo(op, pp, Tp, nul … [truncated]
+             this.waterBodyGenerator = new fJ(this.biomeSelector, this.noWaterHeightmapGenerator, sD, DD, cD, this.needOutsideWaterDist, xD, null === (BD = null === pD || void 0 === pD ? void 0 : pD.lD) || void 0 === BD || BD), this.caveDecorationGenerator = new oJ(JD, DD, sD, nul … [truncated]
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10793` → after: `L10796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10796) · [Before (L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10793)

```diff
-             const gp = this.dl,
+             const FD = this.cj,
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10811` → after: `L10814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10814) · [Before (L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10811)

```diff
-               if ((null !== (Tp = Zp.get(zp.key)) && void 0 !== Tp ? Tp : zp) !== zp) throw new Error(`A world-gen terrain built two biomes keyed "${zp.key}"`);
+               if ((null !== (sD = kD.get(UD.key)) && void 0 !== sD ? sD : UD) !== UD) throw new Error(`A world-gen terrain built two biomes keyed "${UD.key}"`);
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10821-L10822` → after: `L10824-L10825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10824-L10825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10824-L10825) · [Before (L10821-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10821-L10822)

```diff
-               const pp = `${Math.floor(ap.x/this.dl)}|${Math.floor(ap.z/this.dl)}`,
-                 op = null !== (Op = zp.get(pp)) && void 0 !== Op ? Op : [];
+               const DD = `${Math.floor(uD.x/this.cj)}|${Math.floor(uD.z/this.cj)}`,
+                 JD = null !== (xD = UD.get(DD)) && void 0 !== xD ? xD : [];
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10827-L10828` → after: `L10830-L10831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10830-L10831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10830-L10831) · [Before (L10827-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10827-L10828)

```diff
-               const pp = Math.floor(ap[0].x / this.dl) * this.dl,
-                 op = Math.floor(ap[0].z / this.dl) * this.dl,
+               const DD = Math.floor(uD[0].x / this.cj) * this.cj,
+                 JD = Math.floor(uD[0].z / this.cj) * this.cj,
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10849` → after: `L10852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10852) · [Before (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10849)

```diff
-                   sZ: Bp.prefab.name
+                   ND: pD.prefab.name
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10882` → after: `L10885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10885) · [Before (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10882)

```diff
-               Ip = Zp.getOrGenerate(pp + Math.floor(this.dl / 2), op + Math.floor(this.dl / 2))[0].biome.oreGenerator.getOreBlocksForChunk(pp, op),
+               zD = kD.getOrGenerate(DD + Math.floor(this.cj / 2), JD + Math.floor(this.cj / 2))[0].biome.oreGenerator.getOreBlocksForChunk(DD, JD),
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10900` → after: `L10903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10903) · [Before (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10900)

```diff
-             return Zp.o.create(this.dl, [pp, op], this.biomeSelector)
+             return kD.t.create(this.cj, [DD, JD], this.biomeSelector)
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10903-L10904` → after: `L10906-L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10906-L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10906-L10907) · [Before (L10903-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10903-L10904)

```diff
-             const Op = new fo.c(gp, Tp, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
-             return Zp.n.create(this.dl, [pp, op], zp.f.NumFields, Op)
+             const xD = new OJ.e(FD, sD, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
+             return kD.q.create(this.cj, [DD, JD], UD.e.NumFields, xD)
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10908` → after: `L10911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10911) · [Before (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10908)

```diff
-       55022: (pp, op, gp) => {
+       55864: (DD, JD, FD) => {
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10910` → after: `L10913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10913) · [Before (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10910)

```diff
-           e: () => Pp,
+           c: () => RD,
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10915` → after: `L10916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10916) · [Before (L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10915)

```diff
-           n: () => Wp,
+           m: () => ID,
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10917` → after: `L10918-L10919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10918-L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10918-L10919) · [Before (L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10917)

```diff
-           r: () => Vp,
+           q: () => YD,
+           t: () => bD,
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10919-L10923` → after: `L10921-L10926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10921-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10921-L10926) · [Before (L10919-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10919-L10923)

```diff
-           w: () => Sp,
-           x: () => Cp,
-           z: () => vp,
-           D: () => rp,
-           E: () => Up
+           y: () => LD,
+           C: () => nD,
+           E: () => hD,
+           G: () => fD,
+           I: () => BD,
+           L: () => GD
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10925` → after: `L10928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10928) · [Before (L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10925)

```diff
-         var Zp = gp(44190),
+         var kD = FD(45377),
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10938` → after: `L10941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10941) · [Before (L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10938)

```diff
-             const op = "function" == typeof pp ? pp : function(pp) {
+             const JD = "function" == typeof DD ? DD : function(DD) {
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11147` → after: `L11150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11150) · [Before (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11147)

```diff
-         var qp = gp(55031);
+         var yD = FD(55871);
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11176` → after: `L11179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11179) · [Before (L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11176)

```diff
-             Wa: rp(pp, zp, Op),
+             Dp: BD(DD, UD, xD),
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11207` → after: `L11210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11210) · [Before (L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11207)

```diff
-             for (let gp = 0; gp < pp.length; gp++) this._simplexes.push(new jp(`${op}${gp}`))
+             for (let FD = 0; FD < DD.length; FD++) this._simplexes.push(new eD(`${JD}${FD}`))
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11232` → after: `L11235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11235) · [Before (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11232)

```diff
-             for (let Tp = 0; Tp < pp.length; Tp++) this._simplexes.push(new jp(`${gp}${Tp}`));
+             for (let sD = 0; sD < DD.length; sD++) this._simplexes.push(new eD(`${FD}${sD}`));
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11240` → after: `L11243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11243) · [Before (L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11240)

```diff
-               if (gp - this.remainingAmplitudes[Zp] > this.threshold.high || gp + this.remainingAmplitudes[Zp] < this.threshold.low) return qp.e;
+               if (FD - this.remainingAmplitudes[kD] > this.threshold.high || FD + this.remainingAmplitudes[kD] < this.threshold.low) return yD.c;
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11388` → after: `L11391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11391) · [Before (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11388)

```diff
-             if (void 0 === Zp) throw new Error(`Number not found for x=${pp}, z=${op}, thirdIndex=${gp}`);
+             if (void 0 === kD) throw new Error(`Number not found for x=${DD}, z=${JD}, thirdIndex=${FD}`);
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11437` → after: `L11440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11440) · [Before (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11437)

```diff
-             if (void 0 === Tp) throw new Error(`Number not found for x=${pp}, z=${op}, thirdIndex=${gp}, fourthIndex=${Zp}`);
+             if (void 0 === sD) throw new Error(`Number not found for x=${DD}, z=${JD}, thirdIndex=${FD}, fourthIndex=${kD}`);
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11467` → after: `L11470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11470) · [Before (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11467)

```diff
-       55031: (pp, op, gp) => {
+       55871: (DD, JD, FD) => {
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11470-L11473` → after: `L11474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11474) · [Before (L11470-L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11470-L11473)

```diff
-           g: () => Op,
-           h: () => Bp,
-           j: () => zp,
-           k: () => Dp,
+           i: () => pD,
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11475` → after: `L11476-L11478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11476-L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11476-L11478) · [Before (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11475)

```diff
-           p: () => Zp
+           m: () => dD,
+           q: () => sD,
+           t: () => kD
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11488` → after: `L11491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11491) · [Before (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11488)

```diff
-       55039: (pp, op, gp) => {
+       55874: (DD, JD, FD) => {
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11490` → after: `L11493-L11494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11493-L11494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11493-L11494) · [Before (L11490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11490)

```diff
-           b: () => Tp,
+           c: () => sD,
+           e: () => kD,
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11492-L11495` → after: `L11496-L11498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11496-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11496-L11498) · [Before (L11492-L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11492-L11495)

```diff
-           j: () => ap,
-           m: () => Dp,
-           q: () => Op,
-           s: () => zp
+           h: () => dD,
+           k: () => xD,
+           l: () => UD
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11514` → after: `L11517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11517) · [Before (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11514)

```diff
-       3961: (pp, op, gp) => {
+       3873: (DD, JD, FD) => {
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11520-L11521` → after: `L11523-L11524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11523-L11524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11523-L11524) · [Before (L11520-L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11520-L11521)

```diff
-           l: () => Op,
-           n: () => Tp
+           m: () => xD,
+           o: () => sD
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11547` → after: `L11550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11550) · [Before (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11547)

```diff
-             if (this.distribution = void 0, pp.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(pp)}`);
+             if (this.distribution = void 0, DD.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(DD)}`);
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11552` → after: `L11555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11555) · [Before (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11552)

```diff
-               if (op.has(Zp)) throw new Error(`Values must be unique: ${JSON.stringify(pp)}`);
+               if (JD.has(kD)) throw new Error(`Values must be unique: ${JSON.stringify(DD)}`);
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11555` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11558) · [Before (L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11555)

```diff
-               if (zp <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(pp)}`);
+               if (UD <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(DD)}`);
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11580` → after: `L11583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11583) · [Before (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11580)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, pp > op) throw new Error(`Min must be less than or equal to Max, but Min=${pp} and Max=${op}`);
+             if (this.offset = void 0, this.multiplier = void 0, DD > JD) throw new Error(`Min must be less than or equal to Max, but Min=${DD} and Max=${JD}`);
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11590` → after: `L11593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11593) · [Before (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11590)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Op(pp, op, gp), !Number.isInteger(pp) || !Number.isInteger(op)) throw new Error(`Min and Max must be integers, but Min=${pp} and Max=${op}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new xD(DD, JD, FD), !Number.isInteger(DD) || !Number.isInteger(JD)) throw new Error(`Min and Max must be integers, but Min=${DD} and Max=${JD}`)
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11606` → after: `L11609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11609) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11606)

```diff
-       776: (pp, op, gp) => {
+       723: (DD, JD, FD) => {
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11608-L11613` → after: `L11611-L11616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11611-L11616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11611-L11616) · [Before (L11608-L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11608-L11613)

```diff
-           C: () => qp,
-           G: () => ap,
-           N: () => lp,
-           b: () => Dp,
-           f: () => Op,
-           g: () => Tp,
+           A: () => yD,
+           B: () => uD,
+           J: () => jD,
+           e: () => dD,
+           h: () => xD,
+           j: () => sD,
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11615-L11616` → after: `L11618-L11619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11618-L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11618-L11619) · [Before (L11615-L11616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11615-L11616)

```diff
-           w: () => bp,
-           y: () => Bp,
+           u: () => tD,
+           x: () => pD,
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11619` → after: `L11622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11622) · [Before (L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11619)

```diff
-         var Zp = gp(784);
+         var kD = FD(730);
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11657` → after: `L11660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11660) · [Before (L11657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11657)

```diff
-       784: (pp, op, gp) => {
+       730: (DD, JD, FD) => {
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11661` → after: `L11664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11664) · [Before (L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11661)

```diff
-         const Zp = 889
+         const kD = 890
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11663` → after: `L11666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11666) · [Before (L11663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11663)

```diff
-       413: pp => {
+       400: DD => {
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11668` → after: `L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11671) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11668)

```diff
-         op.keys = () => [], op.resolve = op, op.id = 413, pp.exports = op
+         JD.keys = () => [], JD.resolve = JD, JD.id = 400, DD.exports = JD
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11691-L11698` → after: `L11694-L11701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11694-L11701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11694-L11701) · [Before (L11691-L11698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11691-L11698)

```diff
-   }, gp.f = {}, gp.e = pp => Promise.all(Object.keys(gp.f).reduce(((op, Zp) => (gp.f[Zp](pp, op), op)), [])), gp.u = pp => "static/js/wzxp2c." + (94 === pp ? "worldgenTables" : pp) + "." + {
-     94: "482c299e",
-     97: "7fcee6e2",
-     98: "19cd6807",
-     99: "a7676c33",
-     100: "5f57bc44",
-     101: "ad5948d5",
-     102: "936efb0d"
+   }, FD.f = {}, FD.e = DD => Promise.all(Object.keys(FD.f).reduce(((JD, kD) => (FD.f[kD](DD, JD), JD)), [])), FD.u = DD => "static/js/f5x29." + (97 === DD ? "worldgenTables" : DD) + "." + {
+     97: "95ebdb0f",
+     100: "f2e10ef0",
+     101: "1fbd894c",
+     102: "03324782",
+     103: "2bcccb77",
+     104: "e5a67616",
+     105: "a4932f72"
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11705` → after: `L11708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11708) · [Before (L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11705)

```diff
-   }, gp.j = 95, gp.p = "/", (() => {
+   }, FD.j = 98, FD.p = "/", (() => {
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11740` → after: `L11743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11743) · [Before (L11740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11740)

```diff
-         95: 0
+         98: 0
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11775` → after: `L11778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11778) · [Before (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11775)

```diff
-       gp = op < 0 ? this.length + op : op;
+       FD = JD < 0 ? this.length + JD : JD;
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11790-L11792` → after: `L11793-L11795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11793-L11795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11793-L11795) · [Before (L11790-L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11790-L11792)

```diff
-     ob: () => wp,
-     gb: () => Pp,
-     To: () => Hp,
+     et: () => aD,
+     yt: () => RD,
+     ID: () => HD,
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11795-L11805` → after: `L11798-L11808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11798-L11808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11798-L11808) · [Before (L11795-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11795-L11805)

```diff
-     Do: () => Yp,
-     Zb: () => xp,
-     Tb: () => Qp,
-     zb: () => Ep,
-     Ob: () => hp,
-     Db: () => tp,
-     ab: () => ep,
-     Bb: () => fp,
-     Ib: () => Kp,
-     lb: () => Np,
-     bb: () => po
+     HD: () => oD,
+     ht: () => gD,
+     rt: () => vD,
+     Gt: () => PD,
+     Bt: () => lD,
+     Lt: () => OD,
+     St: () => QD,
+     ft: () => XD,
+     nt: () => wD,
+     qt: () => WD,
+     ct: () => AD
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11812` → after: `L11815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11815) · [Before (L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11812)

```diff
-   var Bp = gp(44190),
+   var pD = FD(45377),
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11848` → after: `L11851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11851) · [Before (L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11848)

```diff
-     return null === Cp ? "not failed" : `${Cp}: ${(pp=ip)instanceof Error?`${pp.name}: ${pp.message}`:String(pp)}`;
+     return null === hD ? "not failed" : `${hD}: ${(DD=rD)instanceof Error?`${DD.name}: ${DD.message}`:String(DD)}`;
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11853` → after: `L11856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11856) · [Before (L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11853)

```diff
-     if (!yp()) throw new Error(`Bloxd wasm is not ready (${sp()}): check isBloxdWasmReady() first`);
+     if (!CD()) throw new Error(`Bloxd wasm is not ready (${ZD()}): check isBloxdWasmReady() first`);
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11891` → after: `L11894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11894) · [Before (L11891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11891)

```diff
-       Ib: Tp
+       nt: sD
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11912` → after: `L11915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11915) · [Before (L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11912)

```diff
-     qp = "failed", Cp = op, ip = pp, Up = !1, console.error(`Bloxd wasm failed (${op}):`, pp);
+     yD = "failed", hD = JD, rD = DD, GD = !1, console.error(`Bloxd wasm failed (${JD}):`, DD);
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11931-L11932` → after: `L11934-L11935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11934-L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11934-L11935) · [Before (L11931-L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11931-L11932)

```diff
-       reserveUpFront: op => pp().zb(op),
-       reserveAhead: op => pp().Tb(op),
+       reserveUpFront: JD => DD().Gt(JD),
+       reserveAhead: JD => DD().rt(JD),
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11934` → after: `L11937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11937) · [Before (L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11934)

```diff
-         pp().Ob(op)
+         DD().Bt(JD)
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11936` → after: `L11939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11939) · [Before (L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11936)

```diff
-       lowWater: () => cp[pp().Zb()] ?? "none",
+       lowWater: () => MD[DD().ht()] ?? "none",
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11959-L11961` → after: `L11962-L11964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11962-L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11962-L11964) · [Before (L11959-L11961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11959-L11961)

```diff
-       }(pp().Db()),
-       takeBallast: () => pp().ab(),
-       takePressure: () => pp().Bb()
+       }(DD().Lt()),
+       takeBallast: () => DD().St(),
+       takePressure: () => DD().ft()
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11971` → after: `L11974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11974) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11971)

```diff
-       vo.atV6(pp, 0)
+       BJ.vVCH(DD, 0)
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11974` → after: `L11977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11977) · [Before (L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11974)

```diff
-       const op = bo(pp, vo.Xp0R, vo.iEhA),
+       const JD = zJ(DD, BJ.n4Ne, BJ.nSQp),
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11976` → after: `L11979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11979) · [Before (L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11976)

```diff
-       vo.qIx7(this.__wbg_ptr, op, gp)
+       BJ.Kkm4(this.__wbg_ptr, JD, FD)
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11979` → after: `L11982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11982) · [Before (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11979)

```diff
-       return vo.obAI(this.__wbg_ptr) >>> 0
+       return BJ.zCoG(this.__wbg_ptr) >>> 0
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11982` → after: `L11985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11985) · [Before (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11982)

```diff
-       const pp = vo.qtrN();
+       const DD = BJ.Lsns();
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11986` → after: `L11989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11989) · [Before (L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11986)

```diff
-       return vo.ANv5(this.__wbg_ptr) >>> 0
+       return BJ.p3bR(this.__wbg_ptr) >>> 0
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11989` → after: `L11992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11992) · [Before (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11989)

```diff
-       return vo.dwFQ(this.__wbg_ptr) >>> 0
+       return BJ.GkYq(this.__wbg_ptr) >>> 0
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11992` → after: `L11995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11995) · [Before (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11992)

```diff
-       return vo.kry6(this.__wbg_ptr) >>> 0
+       return BJ.NhUy(this.__wbg_ptr) >>> 0
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12003` → after: `L12006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12006) · [Before (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12003)

```diff
-       vo.Uomt(pp, 0)
+       BJ.bDKg(DD, 0)
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12006` → after: `L12009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12009) · [Before (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12006)

```diff
-       return vo.OcAT(this.__wbg_ptr, pp) >>> 0
+       return BJ.WkMv(this.__wbg_ptr, DD) >>> 0
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12009` → after: `L12012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12012) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12009)

```diff
-       return vo.T6SV(this.__wbg_ptr, pp) >>> 0
+       return BJ.lEdq(this.__wbg_ptr, DD) >>> 0
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12012` → after: `L12015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12015) · [Before (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12012)

```diff
-       const op = vo.qE6j(void 0 === (gp = pp) || null === gp ? Number.MAX_SAFE_INTEGER : pp >>> 0);
+       const JD = BJ.rdXW(void 0 === (FD = DD) || null === FD ? Number.MAX_SAFE_INTEGER : DD >>> 0);
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017` → after: `L12020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12020) · [Before (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12017)

```diff
-       return vo.s5gD(this.__wbg_ptr) >>> 0
+       return BJ.ln2f(this.__wbg_ptr) >>> 0
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12020` → after: `L12023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12023) · [Before (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12020)

```diff
-       return vo.nclk(this.__wbg_ptr) >>> 0
+       return BJ.kTF6(this.__wbg_ptr) >>> 0
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12023` → after: `L12026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12026) · [Before (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12023)

```diff
-       return vo.GcGp(this.__wbg_ptr, pp) >>> 0
+       return BJ.MbeV(this.__wbg_ptr, DD) >>> 0
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12028` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12031) · [Before (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12028)

```diff
-     const gp = bo(pp, vo.Xp0R, vo.iEhA),
+     const FD = zJ(DD, BJ.n4Ne, BJ.nSQp),
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12030` → after: `L12033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12033) · [Before (L12030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12030)

```diff
-       Tp = vo.WZGX(gp, Zp, op);
+       sD = BJ.rEgx(FD, kD, JD);
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12035` → after: `L12038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12038) · [Before (L12035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12035)

```diff
-     vo.THSh()
+     BJ.Bxh8()
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12039` → after: `L12042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12042) · [Before (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12039)

```diff
-     return vo.jEyG() >>> 0
+     return BJ.YdIj() >>> 0
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12043` → after: `L12046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12046) · [Before (L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12043)

```diff
-     return 0 !== vo.pHWo(pp)
+     return 0 !== BJ.tzch(DD)
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12047` → after: `L12050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12050) · [Before (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12047)

```diff
-     return 0 !== vo.whiI(pp)
+     return 0 !== BJ.fEwa(DD)
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12051` → after: `L12054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12054) · [Before (L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12051)

```diff
-     vo.ijEU(pp)
+     BJ.j6Fl(DD)
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12055` → after: `L12058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12058) · [Before (L12055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12055)

```diff
-     return vo.vuAA() >>> 0
+     return BJ.B04L() >>> 0
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12059` → after: `L12062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12062) · [Before (L12059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12059)

```diff
-     return vo.H6a1() >>> 0
+     return BJ.uIGL() >>> 0
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12063` → after: `L12066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12066) · [Before (L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12063)

```diff
-     return 0 !== vo.LzzW()
+     return 0 !== BJ.fguT()
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12067` → after: `L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12070) · [Before (L12067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12067)

```diff
-     return vo.eMjJ() >>> 0
+     return BJ.CU0K() >>> 0
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12073` → after: `L12076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12076) · [Before (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12073)

```diff
-       const gp = vo.kJXL();
+       const FD = BJ.obKQ();
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12076` → after: `L12079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12079) · [Before (L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12076)

```diff
-       vo.qPA3(pp, op, 1)
+       BJ.YQfK(DD, JD, 1)
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12081` → after: `L12084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12084) · [Before (L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12081)

```diff
-     vo.XFxI(To(pp))
+     BJ.Vy7U(kJ(DD))
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12087` → after: `L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12090) · [Before (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12087)

```diff
-       KHbt: {
+       gsbz: {
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12089` → after: `L12092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12092) · [Before (L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12089)

```diff
-         ETsf: function(pp, op) {
+         VN36: function(DD, JD) {
```

#### 1104. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12092` → after: `L12095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12095) · [Before (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12092)

```diff
-         EsgJ: function(pp, op) {
+         COtB: function(DD, JD) {
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12095` → after: `L12098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12098) · [Before (L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12095)

```diff
-         ICVX: function(pp) {
+         HlbV: function(DD) {
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12098` → after: `L12101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12101) · [Before (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12098)

```diff
-         dwBA: function(pp, op) {
+         ZXiC: function(DD, JD) {
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12101` → after: `L12104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12104) · [Before (L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12101)

```diff
-         Cgwx: function(pp) {
+         aCWk: function(DD) {
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12111` → after: `L12114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12114) · [Before (L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12111)

```diff
-     } : new FinalizationRegistry((pp => vo.atV6(pp, 1))),
+     } : new FinalizationRegistry((DD => BJ.vVCH(DD, 1))),
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12115` → after: `L12118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12118) · [Before (L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12115)

```diff
-     } : new FinalizationRegistry((pp => vo.Uomt(pp, 1)));
+     } : new FinalizationRegistry((DD => BJ.bDKg(DD, 1)));
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12192` → after: `L12195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12195) · [Before (L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12192)

```diff
-     return Vo = pp, vo = pp.exports, ro = op, Oo = null, vo.LDr4(), vo
+     return GJ = DD, BJ = DD.exports, rJ = JD, UJ = null, BJ.yGfa(), BJ
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12216` → after: `L12219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12219) · [Before (L12216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12216)

```diff
-         if (!pp.ok) throw new Error(`failed to fetch Wasm: ${pp.status} ${pp.statusText} fetching '${pp.url}'`);
+         if (!DD.ok) throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching '${DD.url}'`);
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12246-L12247` → after: `L12249-L12250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12249-L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12249-L12250) · [Before (L12246-L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12246-L12247)

```diff
-       if (!yp()) throw new Error(`Bloxd wasm is not ready (${sp()}): check isBloxdWasmReady() first`);
-       if (vp !== pp) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${op}`)
+       if (!CD()) throw new Error(`Bloxd wasm is not ready (${ZD()}): check isBloxdWasmReady() first`);
+       if (fD !== DD) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${JD}`)
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12250` → after: `L12253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12253) · [Before (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12250)

```diff
-   var so = gp(776);
+   var IJ = FD(723);
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12257` → after: `L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12265) · [Before (L12257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12257)

```diff
-       } = gp(55132), jp = function(pp, op, gp) {
+       } = FD(55998), hD = function(DD, JD, FD) {
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12259` → after: `L12267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12267) · [Before (L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12259)

```diff
-         for (const Dp of pp.qT) mo(Dp, gp);
+         for (const dD of DD.IJ) iJ(dD, FD);
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12262` → after: `L12270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12270) · [Before (L12262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12262)

```diff
-           qT: pp.qT,
+           IJ: DD.IJ,
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12268` → after: `L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12276) · [Before (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12268)

```diff
-           throw new Error(`Custom world-gen terrain "${Zp.name}" is not in this generator's catalogue (${pp.length>0?pp.join(", "):"empty"})`)
+           throw new Error(`Custom world-gen terrain "${kD.name}" is not in this generator's catalogue (${DD.length>0?DD.join(", "):"empty"})`)
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12273` → after: `L12281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12281) · [Before (L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12273)

```diff
-               if (null !== pp.jT) throw new Error(`Custom world-gen terrain "${pp.name}" takes no options`);
+               if (null !== DD.qJ) throw new Error(`Custom world-gen terrain "${DD.name}" takes no options`);
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12277-L12278` → after: `L12285-L12286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12285-L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12285-L12286) · [Before (L12277-L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12277-L12278)

```diff
-             if (null !== pp.jT) try {
-               gp = JSON.parse(pp.jT)
+             if (null !== DD.qJ) try {
+               FD = JSON.parse(DD.qJ)
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12280` → after: `L12288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12288) · [Before (L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12280)

```diff
-               throw new Error(`Custom world-gen terrain "${pp.name}" has invalid optionsJson: ${String(Zp)}`, {
+               throw new Error(`Custom world-gen terrain "${DD.name}" has invalid optionsJson: ${String(kD)}`, {
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12287` → after: `L12295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12295) · [Before (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12287)

```diff
-           qT: pp.qT,
+           IJ: DD.IJ,
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12290-L12292` → after: `L12298-L12300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12298-L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12298-L12300) · [Before (L12290-L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12290-L12292)

```diff
-       }(null !== (Ip = null === Dp || void 0 === Dp ? void 0 : Dp.IT) && void 0 !== Ip ? Ip : null, ap, op);
-       this.defaultGenerator = new bp(pp, op, Zp, Tp, zp, Op, null, jp, Bp);
-       const qp = null !== (lp = null === Dp || void 0 === Dp ? void 0 : Dp.layers) && void 0 !== lp ? lp : [];
+       }(null !== (zD = null === dD || void 0 === dD ? void 0 : dD.SJ) && void 0 !== zD ? zD : null, uD, JD);
+       this.defaultGenerator = new yD(DD, JD, kD, sD, UD, xD, null, hD, pD, eD);
+       const rD = null !== (jD = null === dD || void 0 === dD ? void 0 : dD.layers) && void 0 !== jD ? jD : [];
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12295` → after: `L12303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12303) · [Before (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12295)

```diff
-         const gp = [...pp].sort(((pp, op) => pp.MZ - op.MZ));
+         const FD = [...DD].sort(((DD, JD) => DD.gD - JD.gD));
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12297` → after: `L12305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12305) · [Before (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12297)

```diff
-           if (gp[Zp].MZ < gp[Zp - 1].nZ) throw new Error(`Custom world-gen layers overlap: [${gp[Zp-1].MZ}, ${gp[Zp-1].nZ}) and [${gp[Zp].MZ}, ${gp[Zp].nZ})`)
+           if (FD[kD].gD < FD[kD - 1].vD) throw new Error(`Custom world-gen layers overlap: [${FD[kD-1].gD}, ${FD[kD-1].vD}) and [${FD[kD].gD}, ${FD[kD].vD})`)
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12300` → after: `L12308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12308) · [Before (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12300)

```diff
-         generator: new bp(pp, op, Zp, Tp, zp, Op, gp, null, Bp)
+         generator: new yD(DD, JD, kD, sD, UD, xD, FD, null, pD, eD)
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12309` → after: `L12317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12317) · [Before (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12309)

```diff
-         if (gp >= Tp.MZ && gp < Tp.nZ) return zp.getChunk(pp, op, gp - Tp.XZ, Zp);
+         if (FD >= sD.gD && FD < sD.vD) return UD.getChunk(DD, JD, FD - sD.PD, kD);
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12327-L12328` → after: `L12335-L12336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12335-L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12335-L12336) · [Before (L12327-L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12327-L12328)

```diff
-     if (pp.MZ >= pp.nZ) throw new Error(`Custom world-gen layer has minY (${pp.MZ}) >= maxY (${pp.nZ})`);
-     if (pp.MZ % so.y !== 0 || pp.nZ % so.y !== 0 || pp.XZ % so.y !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${so.y}); got minY=${pp.MZ}, maxY=${pp.nZ}, groundY=${pp.XZ}`);
+     if (DD.gD >= DD.vD) throw new Error(`Custom world-gen layer has minY (${DD.gD}) >= maxY (${DD.vD})`);
+     if (DD.gD % IJ.x !== 0 || DD.vD % IJ.x !== 0 || DD.PD % IJ.x !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${IJ.x}); got minY=${DD.gD}, maxY=${DD.vD}, groundY=${DD.PD}`);
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12330-L12333` → after: `L12338-L12341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12338-L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12338-L12341) · [Before (L12330-L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12330-L12333)

```diff
-         if (void 0 === (0, so.C)(pp.GZ, op)) throw new Error(`Custom world-gen caves lavaPitBlock "${pp.GZ}" not found in blockMetadata`);
-         if (pp.wZ)
-           for (const gp of pp.wZ) ko(gp, op)
-       }(pp.WZ, op), 0 === pp.NZ.length) throw new Error("Custom world-gen layer must have at least one biome");
+         if (void 0 === (0, IJ.A)(DD.XD, JD)) throw new Error(`Custom world-gen caves lavaPitBlock "${DD.XD}" not found in blockMetadata`);
+         if (DD.wD)
+           for (const FD of DD.wD) ZJ(FD, JD)
+       }(DD.OD, JD), 0 === DD.zJ.length) throw new Error("Custom world-gen layer must have at least one biome");
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12335` → after: `L12343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12343) · [Before (L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12335)

```diff
-     for (const Zp of pp.NZ) Xo(Zp, op), gp += Zp.frequency;
+     for (const kD of DD.zJ) TJ(kD, JD), FD += kD.frequency;
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12337` → after: `L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12345) · [Before (L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12337)

```diff
-     for (const Zp of pp.zT) mo(Zp, op)
+     for (const kD of DD.rJ) iJ(kD, JD)
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12343-L12345` → after: `L12351-L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12351-L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12351-L12353) · [Before (L12343-L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12343-L12345)

```diff
-       HZ: Zp,
-       uZ: Tp,
-       YZ: zp
+       AD: kD,
+       DJ: sD,
+       JJ: UD
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12347-L12348` → after: `L12355-L12356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12355-L12356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12355-L12356) · [Before (L12347-L12348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12347-L12348)

```diff
-     if (void 0 === (0, so.C)(gp, op)) throw new Error(`Custom world-gen cave decoration blockName "${gp}" not found in blockMetadata`);
-     if (!Zp && !Tp && !zp) throw new Error(`Custom world-gen cave decoration "${gp}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (void 0 === (0, IJ.A)(FD, JD)) throw new Error(`Custom world-gen cave decoration blockName "${FD}" not found in blockMetadata`);
+     if (!kD && !sD && !UD) throw new Error(`Custom world-gen cave decoration "${FD}" must allow at least one of floor/walls/ceiling anchoring`);
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12351-L12352` → after: `L12359-L12360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12359-L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12359-L12360) · [Before (L12351-L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12351-L12352)

```diff
-     if (zp && Mo(gp, "meta|rot1|top", op), no(pp.xZ, gp, "xZ"), no(pp.QZ, gp, "QZ"), !Number.isInteger(pp.EZ) || pp.EZ < 0) throw new Error(`Custom world-gen cave decoration "${gp}" minPlacements must be a non-negative integer, got ${pp.EZ}`);
-     if (!(0, so.G)(pp.hZ) && (no(pp.hZ.eZ, gp, "depthRamp.deepClusterChance"), pp.hZ.fZ <= pp.hZ.KZ)) throw new Error(`Custom world-gen cave decoration "${gp}" deepY must be strictly smaller than shallowY, but ${pp.hZ.fZ} <= ${pp.hZ.KZ} `)
+     if (UD && VJ(FD, "meta|rot1|top", JD), bJ(DD.FJ, FD, "FJ"), bJ(DD.kJ, FD, "kJ"), !Number.isInteger(DD.sJ) || DD.sJ < 0) throw new Error(`Custom world-gen cave decoration "${FD}" minPlacements must be a non-negative integer, got ${DD.sJ}`);
+     if (!(0, IJ.B)(DD.UJ) && (bJ(DD.UJ.dJ, FD, "depthRamp.deepClusterChance"), DD.UJ.uJ <= DD.UJ.pJ)) throw new Error(`Custom world-gen cave decoration "${FD}" deepY must be strictly smaller than shallowY, but ${DD.UJ.uJ} <= ${DD.UJ.pJ} `)
```
