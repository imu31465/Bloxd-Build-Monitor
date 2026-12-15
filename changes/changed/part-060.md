# Changed — Bundle Modifications Report (Part 060 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `60 / 80` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 059](part-059.md) · [Part 061 →](part-061.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (1974 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1)

#### 906. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9393` → after: `L9393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9393) · [Before (L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9393)

```diff
-             zo.BLOCK_ID_MAPPINGS || (zo.BLOCK_ID_MAPPINGS = new Sp(Zp)), np || (np = new jp(Op)), this.seed = op, this.dl = gp, this.invisibleSolidBlockId = Zp["Invisible Solid"].id, this.emptySpawnerBlockId = Zp["Empty Spawner Block"].id, this.chestToLootChestBlockId = new Bp.d( … [truncated]
+             sJ.BLOCK_ID_MAPPINGS || (sJ.BLOCK_ID_MAPPINGS = new nD(kD)), mD || (mD = new eD(xD)), this.seed = JD, this.cj = FD, this.invisibleSolidBlockId = kD["Invisible Solid"].id, this.emptySpawnerBlockId = kD["Empty Spawner Block"].id, this.chestToLootChestBlockId = new pD.b( … [truncated]
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9400` → after: `L9400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9400) · [Before (L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9400)

```diff
-             for (const Tp of zp.s) Ip[Tp] = Zp[`${Tp} Spawner Block`].id;
+             for (const sD of UD.l) zD[sD] = kD[`${sD} Spawner Block`].id;
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9415` → after: `L9415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9415) · [Before (L9415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9415)

```diff
-                   ap = new Tp.e(`prefab|${pp}|${Op}`, Dp.minDistanceBetweenPrefabs, !1, !0, op, Zp, gp, null, !0)
+                   uD = new sD.b(`prefab|${DD}|${xD}`, dD.minDistanceBetweenPrefabs, !1, !0, JD, kD, FD, null, !0)
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9429` → after: `L9429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9429) · [Before (L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9429)

```diff
-             return new bp.h(`${pp}|${op}|${this.seed}|prefabGenerator`)
+             return new tD.g(`${DD}|${JD}|${this.seed}|prefabGenerator`)
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9458` → after: `L9458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9458) · [Before (L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9458)

```diff
-               Bp = this.dl >> 1,
+               pD = this.cj >> 1,
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9460` → after: `L9460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9460) · [Before (L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9460)

```diff
-               bp = pp + this.dl + this.prefabRadius,
+               tD = DD + this.cj + this.prefabRadius,
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9462` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9462) · [Before (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9462)

```diff
-               qp = op + this.dl + this.prefabRadius;
+               yD = JD + this.cj + this.prefabRadius;
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9470` → after: `L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9470) · [Before (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9470)

```diff
-                 if (ip === zp.q.SURFACE && rp === zp.m.VERY_HIGH && !Dp.regionMayHaveVeryHighSurfacePrefabs(Ip, jp, bp, qp)) continue;
+                 if (rD === UD.k.SURFACE && BD === UD.h.VERY_HIGH && !dD.regionMayHaveVeryHighSurfacePrefabs(zD, eD, tD, yD)) continue;
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9480` → after: `L9480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9480) · [Before (L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9480)

```diff
-                   if (ip === zp.q.SURFACE && !Bp.canPlaceSurfacePrefab(op, Dp)) continue;
+                   if (rD === UD.k.SURFACE && !pD.canPlaceSurfacePrefab(JD, dD)) continue;
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9499` → after: `L9499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9499) · [Before (L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9499)

```diff
-                       console.error(`Invalid prefab rotation: ${dp}`)
+                       console.error(`Invalid prefab rotation: ${LD}`)
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9516` → after: `L9516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9516) · [Before (L9516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9516)

```diff
-                   if (ip === zp.q.SURFACE && null !== Bp.maxSurfacePrefabRelief) {
+                   if (rD === UD.k.SURFACE && null !== pD.maxSurfacePrefabRelief) {
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9523` → after: `L9523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9523) · [Before (L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9523)

```diff
-                   const Jp = new lp.c;
+                   const VD = new jD.b;
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9531` → after: `L9531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9531) · [Before (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9531)

```diff
-                   const Lp = new lp.c;
+                   const bD = new jD.b;
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9562` → after: `L9562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9562) · [Before (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9562)

```diff
-                 const Zp = Tp.getOrGenerate(pp + Ip, op + gp, zp.f.GroundHeight);
+                 const kD = sD.getOrGenerate(DD + zD, JD + FD, UD.e.GroundHeight);
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9583-L9584` → after: `L9583-L9584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9583-L9584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9583-L9584) · [Before (L9583-L9584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9583-L9584)

```diff
-                 MZ: pp,
-                 nZ: gp
+                 gD: DD,
+                 vD: FD
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9597` → after: `L9597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9597) · [Before (L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9597)

```diff
-                   if (gp.getOrGenerate(Bp, pp, zp.f.WaterHeight) !== Op.l) return {
+                   if (FD.getOrGenerate(pD, DD, UD.e.WaterHeight) !== xD.q) return {
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9601-L9602` → after: `L9601-L9602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9601-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9601-L9602) · [Before (L9601-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9601-L9602)

```diff
-                   const op = gp.getOrGenerate(Bp, pp, zp.f.GroundHeight);
-                   if (ap.c.isInCave(Bp, op, pp, Zp)) return {
+                   const JD = FD.getOrGenerate(pD, DD, UD.e.GroundHeight);
+                   if (uD.d.isInCave(pD, JD, DD, kD)) return {
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9606` → after: `L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9606) · [Before (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9606)

```diff
-                   if (yp.d.isNearFixedPointPrefab(Bp, pp, Tp)) return {
+                   if (CD.b.isNearFixedPointPrefab(pD, DD, sD)) return {
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9653-L9654` → after: `L9653-L9654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9653-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9653-L9654) · [Before (L9653-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9653-L9654)

```diff
-             if (Dp === this.emptySpawnerBlockId && (Dp = null !== (ap = Zp.spawnerBlockLocationToBlockId.get(pp, op, gp)) && void 0 !== ap ? ap : this.defaultSpawnerBlockId), Dp < 0) return Dp;
-             if (Dp = null !== (zp = null === (Op = Zp.blockIdMapping) || void 0 === Op ? void 0 : Op[Dp]) && void 0 !== zp ? zp : Dp, void 0 !== this.chestToLootChestBlockId.reverseGet(Dp)) {
+             if (dD === this.emptySpawnerBlockId && (dD = null !== (uD = kD.spawnerBlockLocationToBlockId.get(DD, JD, FD)) && void 0 !== uD ? uD : this.defaultSpawnerBlockId), dD < 0) return dD;
+             if (dD = null !== (UD = null === (xD = kD.blockIdMapping) || void 0 === xD ? void 0 : xD[dD]) && void 0 !== UD ? UD : dD, void 0 !== this.chestToLootChestBlockId.reverseGet(dD)) {
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9656` → after: `L9656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9656) · [Before (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9656)

```diff
-               const zp = null !== (Bp = Zp.chestLocationToQuality.get(pp, op, gp)) && void 0 !== Bp ? Bp : zo.DEFAULT_CHEST_QUALITY,
+               const UD = null !== (pD = kD.chestLocationToQuality.get(DD, JD, FD)) && void 0 !== pD ? pD : sJ.DEFAULT_CHEST_QUALITY,
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9683` → after: `L9683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9683) · [Before (L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9683)

```diff
-             } = pp, zp = Fp()(new Int32Array(gp * Zp * Tp), [gp, Zp, Tp]), Op = new lp.c;
+             } = DD, UD = ID()(new Int32Array(FD * kD * sD), [FD, kD, sD]), xD = new jD.b;
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9685` → after: `L9685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9685) · [Before (L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9685)

```diff
-             const ap = new lp.c;
+             const uD = new jD.b;
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9687-L9691` → after: `L9687-L9691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9687-L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9687-L9691) · [Before (L9687-L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9687-L9691)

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

#### 929. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9693-L9695` → after: `L9693-L9695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9693-L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9693-L9695) · [Before (L9693-L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9693-L9695)

```diff
-                   const qp = Math.min(Ip.y, gp - Bp),
-                     Cp = Math.min(Ip.y, Zp - op),
-                     ip = Math.min(Ip.y, Tp - lp);
+                   const yD = Math.min(zD.x, FD - pD),
+                     hD = Math.min(zD.x, kD - JD),
+                     rD = Math.min(zD.x, sD - jD);
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9704` → after: `L9704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9704) · [Before (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9704)

```diff
-                         else if (this.emptySpawnerBlockId === Dp) ap.get(Ip, jp, qp) || console.error(`Empty spawner block found in prefab ${pp.schematic.name} at (${Ip}, ${jp}, ${qp}) with no mob type specified. Defaulting to "${zo.DEFAULT_MOB_TYPE}" mob type.`);
+                         else if (this.emptySpawnerBlockId === dD) uD.get(zD, eD, yD) || console.error(`Empty spawner block found in prefab ${DD.schematic.name} at (${zD}, ${eD}, ${yD}) with no mob type specified. Defaulting to "${sJ.DEFAULT_MOB_TYPE}" mob type.`);
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9707` → after: `L9707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9707) · [Before (L9707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9707)

```diff
-                           void 0 !== op && (Op.get(Ip, jp, qp) || console.error(`Chest found in prefab ${pp.schematic.name} at (${Ip}, ${jp}, ${qp}) with no quality specified. Defaulting to "${zo.DEFAULT_CHEST_QUALITY}" quality.`), Dp = op)
+                           void 0 !== JD && (xD.get(zD, eD, yD) || console.error(`Chest found in prefab ${DD.schematic.name} at (${zD}, ${eD}, ${yD}) with no quality specified. Defaulting to "${sJ.DEFAULT_CHEST_QUALITY}" quality.`), dD = JD)
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9733-L9734` → after: `L9733-L9734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9733-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9733-L9734) · [Before (L9733-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9733-L9734)

```diff
-             MZ: op,
-             nZ: op + gp.dimensionY - 1,
+             gD: JD,
+             vD: JD + FD.dimensionY - 1,
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9744` → after: `L9744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9744) · [Before (L9744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9744)

```diff
-           }(pp, pp.shouldSwapXZ ? gp : op)
+           }(DD, DD.shouldSwapXZ ? FD : JD)
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9751` → after: `L9751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9751) · [Before (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9751)

```diff
-           }(pp, pp.shouldSwapXZ ? op : gp)
+           }(DD, DD.shouldSwapXZ ? JD : FD)
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9753` → after: `L9753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9753) · [Before (L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9753)

```diff
-         zo.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, zo.BLOCK_ID_MAPPINGS = void 0, zo.DEFAULT_MOB_TYPE = "Draugr Zombie", zo.DEFAULT_CHEST_QUALITY = Ip.f.COMMON;
+         sJ.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, sJ.BLOCK_ID_MAPPINGS = void 0, sJ.DEFAULT_MOB_TYPE = "Draugr Zombie", sJ.DEFAULT_CHEST_QUALITY = zD.h.COMMON;
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9783` → after: `L9783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9783) · [Before (L9783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9783)

```diff
-             this.dl = gp, this.seed = Zp, this.blockMetadata = zp, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
+             this.cj = FD, this.seed = kD, this.blockMetadata = UD, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9926-L9927` → after: `L9926-L9927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R9926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L9926-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9926-L9927) · [Before (L9926-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L9926-L9927)

```diff
-               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((pp => zp[pp].id)), this.maxTreeRadius = pp.maxTreeRadius, this.dl <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
-             if (this.dl <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
+               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((DD => UD[DD].id)), this.maxTreeRadius = DD.maxTreeRadius, this.cj <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
+             if (this.cj <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10001` → after: `L10001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10001) · [Before (L10001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10001)

```diff
-               if (pp.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${pp.radius} for canopy type "${Tp}" is larger than tree radius ${this.maxTreeRadius}`)
+               if (DD.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${DD.radius} for canopy type "${sD}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10005-L10006` → after: `L10005-L10006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10005-L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10005-L10006) · [Before (L10005-L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10005-L10006)

```diff
-             for (const Tp of pp.biomeSelector.NZ) Tp.biome.treeMinDist && (Dp = Math.min(Dp, Tp.biome.treeMinDist), ap = Math.max(ap, Tp.biome.treeMinDist));
-             this.treePointGen = new Tp.e("tree", 6, !0, !1, Zp, 300, gp, {
+             for (const sD of DD.biomeSelector.zJ) sD.biome.treeMinDist && (dD = Math.min(dD, sD.biome.treeMinDist), uD = Math.max(uD, sD.biome.treeMinDist));
+             this.treePointGen = new sD.b("tree", 6, !0, !1, kD, 300, FD, {
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10014-L10015` → after: `L10014-L10015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10014-L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10014-L10015) · [Before (L10014-L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10014-L10015)

```diff
-             for (let jp = pp - this.maxTreeRadius; jp < pp + this.dl + this.maxTreeRadius; jp++)
-               for (let pp = op - this.maxTreeRadius; pp < op + this.dl + this.maxTreeRadius; pp++) {
+             for (let eD = DD - this.maxTreeRadius; eD < DD + this.cj + this.maxTreeRadius; eD++)
+               for (let DD = JD - this.maxTreeRadius; DD < JD + this.cj + this.maxTreeRadius; DD++) {
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10019-L10021` → after: `L10019-L10021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10019-L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10019-L10021) · [Before (L10019-L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10019-L10021)

```diff
-                   if (op.getTotalTreeChance() <= 0 && console.error("Biome", op, "has 0 total tree chance"), gp.getOrGenerate(jp, pp, zp.f.WaterHeight) !== Op.l) continue;
-                   const Zp = gp.getOrGenerate(jp, pp, zp.f.GroundHeight);
-                   if (ap.c.isInCave(jp, Zp, pp, Tp)) continue;
+                   if (JD.getTotalTreeChance() <= 0 && console.error("Biome", JD, "has 0 total tree chance"), FD.getOrGenerate(eD, DD, UD.e.WaterHeight) !== xD.q) continue;
+                   const kD = FD.getOrGenerate(eD, DD, UD.e.GroundHeight);
+                   if (uD.d.isInCave(eD, kD, DD, sD)) continue;
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10023-L10024` → after: `L10023-L10024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10023-L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10023-L10024) · [Before (L10023-L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10023-L10024)

```diff
-                   if (yp.d.isNearFixedPointPrefab(jp, pp, Bp)) continue;
-                   const qp = new bp.h(`${jp}${pp}${this.seed}treeHeight`),
+                   if (CD.b.isNearFixedPointPrefab(eD, DD, pD)) continue;
+                   const yD = new tD.g(`${eD}${DD}${this.seed}treeHeight`),
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10033` → after: `L10033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10033) · [Before (L10033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10033)

```diff
-                       if (gp.getOrGenerate(0 === Up ? jp + op : jp, 0 === Up ? pp : pp + op, zp.f.GroundHeight) !== Zp) {
+                       if (FD.getOrGenerate(0 === GD ? eD + JD : eD, 0 === GD ? DD : DD + JD, UD.e.GroundHeight) !== kD) {
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10054-L10055` → after: `L10054-L10055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10054-L10055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10054-L10055) · [Before (L10054-L10055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10054-L10055)

```diff
-               zp = null !== (gp = Tp.minHeight) && void 0 !== gp ? gp : this.minTreeHeight,
-               Op = null !== (Zp = Tp.maxHeight) && void 0 !== Zp ? Zp : this.maxTreeHeight;
+               UD = null !== (FD = sD.minHeight) && void 0 !== FD ? FD : this.minTreeHeight,
+               xD = null !== (kD = sD.maxHeight) && void 0 !== kD ? kD : this.maxTreeHeight;
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10070` → after: `L10070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10070) · [Before (L10070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10070)

```diff
-               const Tp = new bp.h(`${zp.treeX}|${zp.treeZ}|${zp.trunkBase}|tree`);
+               const sD = new tD.g(`${UD.treeX}|${UD.treeZ}|${UD.trunkBase}|tree`);
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10088` → after: `L10088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10088) · [Before (L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10088)

```diff
-                 Tp >= op && Tp < op + this.dl && zp >= gp && zp < gp + this.dl && Dp >= Zp && Dp < Zp + this.dl && pp.set(Tp - op, zp - gp, Dp - Zp, Op)
+                 sD >= JD && sD < JD + this.cj && UD >= FD && UD < FD + this.cj && dD >= kD && dD < kD + this.cj && DD.set(sD - JD, UD - FD, dD - kD, xD)
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10092` → after: `L10092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10092) · [Before (L10092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10092)

```diff
-               for (let pp = -1; pp < lp - 1; pp++) bp(0 === Tp.vineDir ? Dp + pp : Dp, Bp, 0 === Tp.vineDir ? ap : ap + pp);
+               for (let DD = -1; DD < jD - 1; DD++) tD(0 === sD.vineDir ? dD + DD : dD, pD, 0 === sD.vineDir ? uD : uD + DD);
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10117` → after: `L10117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10117) · [Before (L10117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10117)

```diff
-               Cp = Math.min(jp, gp + this.dl - 1);
+               hD = Math.min(eD, FD + this.cj - 1);
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10120` → after: `L10120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10120) · [Before (L10120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10120)

```diff
-               Up = Math.min(Op + lp.radius, op + this.dl - 1);
+               GD = Math.min(xD + jD.radius, JD + this.cj - 1);
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10123` → after: `L10123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10123) · [Before (L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10123)

```diff
-               dp = Math.min(Dp + lp.radius, Zp + this.dl - 1);
+               LD = Math.min(dD + jD.radius, kD + this.cj - 1);
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10198` → after: `L10198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10198) · [Before (L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10198)

```diff
-               if (Cp !== Co.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Cp}`);
+               if (hD !== eJ.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${hD}`);
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10205-L10207` → after: `L10205-L10207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10205-L10207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10205-L10207) · [Before (L10205-L10207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10205-L10207)

```diff
-             const Op = op + this.dl,
-               Dp = gp + this.dl,
-               ap = Zp + this.dl,
+             const xD = JD + this.cj,
+               dD = FD + this.cj,
+               uD = kD + this.cj,
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10233` → after: `L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10233) · [Before (L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10233)

```diff
-             const op = this.dl >> 1,
+             const JD = this.cj >> 1,
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10255` → after: `L10255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10255) · [Before (L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10255)

```diff
-         var ro = gp(55116);
+         var rJ = FD(55977);
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10259` → after: `L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10259) · [Before (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10259)

```diff
-             this.biomeSelector = pp, this.noWaterHeightmapGenerator = op, this.hydrology = gp, this.lakeRadiusNoiseModifier = zp, this.seed = Op, this.needOutsideWaterDist = ap, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
+             this.biomeSelector = DD, this.noWaterHeightmapGenerator = JD, this.hydrology = FD, this.lakeRadiusNoiseModifier = UD, this.seed = xD, this.needOutsideWaterDist = uD, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10269` → after: `L10269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10269) · [Before (L10269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10269)

```diff
-               if ((0, Zp.E)(lp, pp, op) > zp) continue;
+               if ((0, kD.L)(jD, DD, JD) > UD) continue;
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10273` → after: `L10273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10273) · [Before (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10273)

```diff
-               const Tp = (0, Zp.D)(gp.origin, pp, op),
+               const sD = (0, kD.I)(FD.origin, DD, JD),
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10290` → after: `L10290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10290) · [Before (L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10290)

```diff
-             if (!(0, Ip.G)(op)) return op.lake;
+             if (!(0, zD.B)(JD)) return JD.lake;
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10303` → after: `L10303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10303) · [Before (L10303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10303)

```diff
-             } = this, zp = new bp.h(`${pp[0]}|${pp[1]}${this.seed}oasisLake`), Op = this.hydrology.getHydrologyWaterGenInfo(pp[0], pp[1]), Dp = Math.floor(Op.distFromWater - Op.waterRadius - Tp);
+             } = this, UD = new tD.g(`${DD[0]}|${DD[1]}${this.seed}oasisLake`), xD = this.hydrology.getHydrologyWaterGenInfo(DD[0], DD[1]), dD = Math.floor(xD.distFromWater - xD.waterRadius - sD);
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10323` → after: `L10323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10323) · [Before (L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10323)

```diff
-             this.biomeSelector = pp, this.noWaterHeightmapGenerator = op, this.needOutsideWaterBodyDist = Op, this.mZ = ap, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+             this.biomeSelector = DD, this.noWaterHeightmapGenerator = JD, this.needOutsideWaterBodyDist = xD, this.lD = uD, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10335` → after: `L10335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10335) · [Before (L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10335)

```diff
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Ro || (Ro = new ro.e("water cells", Dp ? 800 : 60, 6e4)), this.waterBodyInfos = Ro.partition();
+             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, SJ || (SJ = new rJ.b("water cells", dD ? 800 : 60, 6e4)), this.waterBodyInfos = SJ.partition();
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10337` → after: `L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10337) · [Before (L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10337)

```diff
-             this.cellCenterMaxOffset = this.gridSize / 2 - Bp, this.seed = gp, this.lakeRadiusNoiseModifier = new Zp.h([{
+             this.cellCenterMaxOffset = this.gridSize / 2 - pD, this.seed = FD, this.lakeRadiusNoiseModifier = new kD.k([{
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10343` → after: `L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10343) · [Before (L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10343)

```diff
-             }], `${gp}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, Zp.w)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new vo(pp, op, this, this.lakeRadiusNoiseModifier, gp, Tp, Op, Dp)
+             }], `${FD}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, kD.C)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new BJ(DD, JD, this, this.lakeRadiusNoiseModifier, FD, sD, xD, dD)
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10347` → after: `L10347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10347) · [Before (L10347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10347)

```diff
-             if (!this.mZ) return yo(this.needOutsideWaterBodyDist);
+             if (!this.lD) return qJ(this.needOutsideWaterBodyDist);
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10351` → after: `L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10351) · [Before (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10351)

```diff
-             return null === Tp || Ao(Zp) <= Ao(Tp) ? Zp : Tp
+             return null === sD || nJ(kD) <= nJ(sD) ? kD : sD
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10377` → after: `L10377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10377) · [Before (L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10377)

```diff
-                 Wa: pp,
+                 Dp: DD,
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10380` → after: `L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10380) · [Before (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10380)

```diff
-               } = (0, Zp.u)(gp, Tp.origin, Tp.downhill.origin);
+               } = (0, kD.y)(FD, sD.origin, sD.downhill.origin);
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10392` → after: `L10392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10392) · [Before (L10392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10392)

```diff
-                 Wa: pp,
+                 Dp: DD,
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10395` → after: `L10395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10395) · [Before (L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10395)

```diff
-               } = (0, Zp.u)(gp, bp.origin, Tp.origin), qp = Math.floor(pp);
+               } = (0, kD.y)(FD, tD.origin, sD.origin), yD = Math.floor(DD);
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10416` → after: `L10416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10416) · [Before (L10416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10416)

```diff
-                 Op *= zp.lakeRadius / this.lakeSettings.maxRadius, bp = zp.lakeRadius - Op, gp = (0, Zp.D)(Tp.origin, pp, op) - bp
+                 xD *= UD.lakeRadius / this.lakeSettings.maxRadius, tD = UD.lakeRadius - xD, FD = (0, kD.I)(sD.origin, DD, JD) - tD
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10430` → after: `L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10430) · [Before (L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10430)

```diff
-                 const gp = (0, Zp.D)(Tp.origin, pp, op),
+                 const FD = (0, kD.I)(sD.origin, DD, JD),
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10457` → after: `L10457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10457) · [Before (L10457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10457)

```diff
-             if (!(0, Ip.G)(gp)) return this.lastReadInfo.cellX = pp, this.lastReadInfo.cellZ = op, this.lastReadInfo.info = gp, gp;
+             if (!(0, zD.B)(FD)) return this.lastReadInfo.cellX = DD, this.lastReadInfo.cellZ = JD, this.lastReadInfo.info = FD, FD;
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10521` → after: `L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10521) · [Before (L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10521)

```diff
-             return -1 !== Tp ? Zp : null
+             return -1 !== sD ? kD : null
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10526` → after: `L10526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10526) · [Before (L10526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10526)

```diff
-               Tp = new bp.h(`${pp}${op}${this.seed}riverCell`);
+               sD = new tD.g(`${DD}${JD}${this.seed}riverCell`);
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10566-L10569` → after: `L10566-L10569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10566-L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10566-L10569) · [Before (L10566-L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10566-L10569)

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

#### 976. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10573-L10576` → after: `L10573-L10576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10573-L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10573-L10576) · [Before (L10573-L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10573-L10576)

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

#### 977. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10580-L10583` → after: `L10580-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10580-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10580-L10583) · [Before (L10580-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10580-L10583)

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

#### 978. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10587-L10590` → after: `L10587-L10590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10587-L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10587-L10590) · [Before (L10587-L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10587-L10590)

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

#### 979. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10594-L10597` → after: `L10594-L10597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10594-L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10594-L10597) · [Before (L10594-L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10594-L10597)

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

#### 980. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10601-L10602` → after: `L10601-L10602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10601-L10602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10601-L10602) · [Before (L10601-L10602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10601-L10602)

```diff
-             this.seed = op, this.dl = gp, this.zT = void 0, this.zT = Zp.map((Zp => {
-               const zp = new Tp.e("ore", Zp.DT, !1, !0, `${op}${Zp.blockName}`, 20, gp, null, !0);
+             this.seed = JD, this.cj = FD, this.rJ = void 0, this.rJ = kD.map((kD => {
+               const UD = new sD.b("ore", kD.BJ, !1, !0, `${JD}${kD.blockName}`, 20, FD, null, !0);
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10604` → after: `L10604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10604) · [Before (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10604)

```diff
-                 SO: (0, Ip.C)(Zp.blockName, pp),
+                 az: (0, zD.A)(kD.blockName, DD),
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10606-L10609` → after: `L10606-L10609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10606-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10606-L10609) · [Before (L10606-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10606-L10609)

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

#### 983. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10616-L10619` → after: `L10616-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10616-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10616-L10619) · [Before (L10616-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10616-L10619)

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

#### 984. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10621` → after: `L10621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10621) · [Before (L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10621)

```diff
-                 Bp = op + this.dl + zp.radius,
+                 pD = JD + this.cj + UD.radius,
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10625-L10626` → after: `L10625-L10626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10625-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10625-L10626) · [Before (L10625-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10625-L10626)

```diff
-                 const Op = new bp.h(`${lp[0]}${lp[1]}${this.seed}ore`),
-                   jp = Math.floor(Op.next() * (zp.nZ + 1 - zp.MZ)) + zp.MZ,
+                 const xD = new tD.g(`${jD[0]}${jD[1]}${this.seed}ore`),
+                   eD = Math.floor(xD.next() * (UD.vD + 1 - UD.gD)) + UD.gD,
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10628` → after: `L10628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10628) · [Before (L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10628)

```diff
-                   Cp = Math.min(pp + this.dl - 1, lp[0] + zp.radius),
+                   hD = Math.min(DD + this.cj - 1, jD[0] + UD.radius),
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10630` → after: `L10630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10630) · [Before (L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10630)

```diff
-                   Up = Math.min(op + this.dl - 1, lp[1] + zp.radius);
+                   GD = Math.min(JD + this.cj - 1, jD[1] + UD.radius);
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10633` → after: `L10633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10633) · [Before (L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10633)

```diff
-                     (0, Zp.x)(lp, pp, op) > zp.radius || (Tp.next() >= zp.aT || gp.push(pp, jp, op, zp.SO))
+                     (0, kD.E)(jD, DD, JD) > UD.radius || (sD.next() >= UD.LJ || FD.push(DD, eD, JD, UD.az))
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10640` → after: `L10640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10640) · [Before (L10640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10640)

```diff
-             const ap = gp + this.dl,
+             const uD = FD + this.cj,
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10647` → after: `L10647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10647) · [Before (L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10647)

```diff
-               if (Bp < Op.get(lp, bp, zp.f.GroundHeight) - Tp) {
+               if (pD < xD.get(jD, tD, UD.e.GroundHeight) - sD) {
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10654` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10654) · [Before (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10654)

```diff
-         var Lo = gp(55118);
+         var CJ = FD(55979);
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10664-L10665` → after: `L10664-L10665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10664-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10664-L10665) · [Before (L10664-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10664-L10665)

```diff
-             xZ: gp,
-             eZ: Zp,
+             FJ: FD,
+             dJ: kD,
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10675` → after: `L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10675) · [Before (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10675)

```diff
-           return gp.HZ && Zp.push({
+           return FD.AD && kD.push({
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10677-L10678` → after: `L10677-L10678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10677-L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10677-L10678) · [Before (L10677-L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10677-L10678)

```diff
-             SO: pp[op].id
-           }), gp.uZ && Zp.push({
+             az: DD[JD].id
+           }), FD.DJ && kD.push({
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10680` → after: `L10680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10680) · [Before (L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10680)

```diff
-             SO: pp[`${op}|meta|rot2|side`].id
+             az: DD[`${JD}|meta|rot2|side`].id
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10683` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10683) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10683)

```diff
-             SO: pp[`${op}|meta|rot4|side`].id
+             az: DD[`${JD}|meta|rot4|side`].id
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10686` → after: `L10686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10686) · [Before (L10686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10686)

```diff
-             SO: pp[`${op}|meta|rot1|side`].id
+             az: DD[`${JD}|meta|rot1|side`].id
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10689-L10690` → after: `L10689-L10690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10689-L10690) · [Before (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10689-L10690)

```diff
-             SO: pp[`${op}|meta|rot3|side`].id
-           }), gp.YZ && Zp.push({
+             az: DD[`${JD}|meta|rot3|side`].id
+           }), FD.JJ && kD.push({
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10692` → after: `L10692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10692) · [Before (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10692)

```diff
-             SO: pp[`${op}|meta|rot1|top`].id
+             az: DD[`${JD}|meta|rot1|top`].id
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10701-L10703` → after: `L10701-L10703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10701-L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10701-L10703) · [Before (L10701-L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10701-L10703)

```diff
-                 HZ: !0,
-                 uZ: !0,
-                 YZ: !0
+                 AD: !0,
+                 DJ: !0,
+                 JJ: !0
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10706-L10709` → after: `L10706-L10709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10706-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10706-L10709) · [Before (L10706-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10706-L10709)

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

#### 1002. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10715-L10717` → after: `L10715-L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10715-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10715-L10717) · [Before (L10715-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10715-L10717)

```diff
-                 HZ: !0,
-                 uZ: !0,
-                 YZ: !1
+                 AD: !0,
+                 DJ: !0,
+                 JJ: !1
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10720-L10722` → after: `L10720-L10722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10720-L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10720-L10722) · [Before (L10720-L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10720-L10722)

```diff
-               QZ: .7,
-               EZ: 2,
-               xZ: .58
+               kJ: .7,
+               sJ: 2,
+               FJ: .58
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10725` → after: `L10725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10725) · [Before (L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10725)

```diff
-             const gp = op.hZ;
+             const FD = JD.UJ;
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10729-L10731` → after: `L10729-L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10729-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10729-L10731) · [Before (L10729-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10729-L10731)

```diff
-                 HZ: op.HZ,
-                 uZ: op.uZ,
-                 YZ: op.YZ
+                 AD: JD.AD,
+                 DJ: JD.DJ,
+                 JJ: JD.JJ
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10734-L10739` → after: `L10734-L10739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10734-L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10734-L10739) · [Before (L10734-L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10734-L10739)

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

#### 1007. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10758` → after: `L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10758) · [Before (L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10758)

```diff
-             const Zp = this.heightmapVals.getOrGenerate(pp, op, zp.f.GroundHeight) - this.surfaceMargin,
+             const kD = this.heightmapVals.getOrGenerate(DD, JD, UD.e.GroundHeight) - this.surfaceMargin,
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10765` → after: `L10765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10765) · [Before (L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10765)

```diff
-               pp - zp.floorY + 1 < Tp || Op.push(pp === zp.ceilingY ? zp : {
+               DD - UD.floorY + 1 < sD || xD.push(DD === UD.ceilingY ? UD : {
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10775` → after: `L10775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10775) · [Before (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10775)

```diff
-             this.heightmapVals = pp, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new Zp.k(new Po(op)), this.decoratableCavesCache = new Zp.k(new Ho(op, pp, gp, Tp))
+             this.heightmapVals = DD, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new kD.o(new MJ(JD)), this.decoratableCavesCache = new kD.o(new NJ(JD, DD, FD, sD))
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10781` → after: `L10781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10781) · [Before (L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10781)

```diff
-             return this.heightmapVals.getOrGenerate(pp, op, zp.f.GroundHeight)
+             return this.heightmapVals.getOrGenerate(DD, JD, UD.e.GroundHeight)
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10800` → after: `L10800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10800) · [Before (L10800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10800)

```diff
-             Yo(pp + ap.offset[0], op + ap.offset[1], gp + ap.offset[2], zp) && (ap.offset === ko ? Op = ap : Dp.push(ap))
+             RJ(DD + uD.offset[0], JD + uD.offset[1], FD + uD.offset[2], UD) && (uD.offset === ZJ ? xD = uD : dD.push(uD))
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10802` → after: `L10802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10802) · [Before (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10802)

```diff
-           return null !== Op ? Op : 0 === Dp.length ? null : Dp[Math.floor(Tp * Dp.length)]
+           return null !== xD ? xD : 0 === dD.length ? null : dD[Math.floor(sD * dD.length)]
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10807` → after: `L10807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10807) · [Before (L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10807)

```diff
-             this.dl = op, this.seed = gp, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
+             this.cj = JD, this.seed = FD, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10813` → after: `L10813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10813) · [Before (L10813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10813)

```diff
-               if (!Number.isInteger(Tp.clusterBoxSize) || Tp.clusterBoxSize < 2 || Tp.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Tp.seedPrefix}" has invalid clusterBoxSize (${Tp.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
+               if (!Number.isInteger(sD.clusterBoxSize) || sD.clusterBoxSize < 2 || sD.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${sD.seedPrefix}" has invalid clusterBoxSize (${sD.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10815` → after: `L10815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10815) · [Before (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10815)

```diff
-               pp > Op && (Op = pp), Dp += Math.max(Tp.xZ, null !== (ap = Tp.eZ) && void 0 !== ap ? ap : Tp.xZ)
+               DD > xD && (xD = DD), dD += Math.max(sD.FJ, null !== (uD = sD.dJ) && void 0 !== uD ? uD : sD.FJ)
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10817-L10818` → after: `L10817-L10818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10817-L10818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10817-L10818) · [Before (L10817-L10818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10817-L10818)

```diff
-             if (Dp > 1) throw new Error(`Cave decoration cluster chances sum to ${Dp} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
-             this.pointsGen = new Tp.e("caveDeco", 10, !1, !0, gp, 4, op, null, !0), this.pointsGen.assertReachableFromChunkCentre(op, Op), this.configs = zp, this.maxHalfBox = Op
+             if (dD > 1) throw new Error(`Cave decoration cluster chances sum to ${dD} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
+             this.pointsGen = new sD.b("caveDeco", 10, !1, !0, FD, 4, JD, null, !0), this.pointsGen.assertReachableFromChunkCentre(JD, xD), this.configs = UD, this.maxHalfBox = xD
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10822` → after: `L10822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10822) · [Before (L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10822)

```diff
-               zp = this.dl,
+               UD = this.cj,
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10839` → after: `L10839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10839) · [Before (L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10839)

```diff
-             for (const Dp of zp) Dp.y >= gp && Dp.y < Op && pp.set(Dp.x - op, Dp.y - gp, Dp.z - Zp, Dp.SO)
+             for (const dD of UD) dD.y >= FD && dD.y < xD && DD.set(dD.x - JD, dD.y - FD, dD.z - kD, dD.az)
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10844` → after: `L10844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10844) · [Before (L10844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10844)

```diff
-             const Bp = new bp.h(`${this.seed}|${pp}|${op}|cluster`),
+             const pD = new tD.g(`${this.seed}|${DD}|${JD}|cluster`),
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10858` → after: `L10858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10858) · [Before (L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10858)

```diff
-             if (this.scatterClusterCells(pp, Cp, op, Up, Op, Bp, rp), !(rp.length < Up.EZ))
+             if (this.scatterClusterCells(DD, hD, JD, GD, xD, pD, BD), !(BD.length < GD.sJ))
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10864` → after: `L10864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10864) · [Before (L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10864)

```diff
-               QZ: ap,
+               kJ: uD,
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10884` → after: `L10884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10884) · [Before (L10884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10884)

```diff
-                     SO: rp.SO
+                     az: BD.az
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10897-L10898` → after: `L10897-L10898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10897-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10897-L10898) · [Before (L10897-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10897-L10898)

```diff
-           constructor(pp, op, gp, Zp, zp, Op, Dp) {
-             this.prefabGenerator = Zp, this.seed = void 0, this.dl = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.waterId = void 0,  … [truncated]
+           constructor(DD, JD, FD, kD, UD, xD, dD, uD) {
+             this.prefabGenerator = kD, this.seed = void 0, this.cj = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10901` → after: `L10901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10901) · [Before (L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10901)

```diff
-             if (gp + this.dl <= Op.p.bedrockLevel) return {
+             if (FD + this.cj <= xD.t.bedrockLevel) return {
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10904` → after: `L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10904) · [Before (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10904)

```diff
-             const dp = new lp.c,
+             const LD = new jD.b,
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10908-L10910` → after: `L10908-L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10908-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10908-L10910) · [Before (L10908-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10908-L10910)

```diff
-             if (vp >= gp && Vp < gp + this.dl)
-               for (let Zp = op; Zp < op + this.dl; Zp++)
-                 for (let ap = Tp; ap < Tp + this.dl; ap++) {
+             if (fD >= FD && SD < FD + this.cj)
+               for (let kD = JD; kD < JD + this.cj; kD++)
+                 for (let uD = sD; uD < sD + this.cj; uD++) {
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10913-L10915` → after: `L10913-L10915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10913-L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10913-L10915) · [Before (L10913-L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10913-L10915)

```diff
-                     lp = Dp.get(Zp, ap, zp.f.GroundHeight);
-                   if (lp >= gp && lp < gp + this.dl) {
-                     const Bp = Dp.get(Zp, ap, zp.f.IsLake) === Op.h ? Ip.getDryBedBlock(Zp, lp, ap) : Ip.getTopsoilBlock(Zp, lp, ap);
+                     jD = dD.get(kD, uD, UD.e.GroundHeight);
+                   if (jD >= FD && jD < FD + this.cj) {
+                     const pD = dD.get(kD, uD, UD.e.IsLake) === xD.i ? zD.getDryBedBlock(kD, jD, uD) : zD.getTopsoilBlock(kD, jD, uD);
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10919-L10921` → after: `L10919-L10921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10919-L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10919-L10921) · [Before (L10919-L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10919-L10921)

```diff
-             if (vp + 1 >= gp && Vp - 4 < gp + this.dl)
-               for (let Zp = op; Zp < op + this.dl; Zp++)
-                 for (let Op = Tp; Op < Tp + this.dl; Op++) {
+             if (fD + 1 >= FD && SD - 4 < FD + this.cj)
+               for (let kD = JD; kD < JD + this.cj; kD++)
+                 for (let xD = sD; xD < sD + this.cj; xD++) {
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10924-L10925` → after: `L10924-L10925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10924-L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10924-L10925) · [Before (L10924-L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10924-L10925)

```diff
-                     Ip = Dp.get(Zp, Op, zp.f.GroundHeight),
-                     lp = Math.min(Ip, gp + this.dl);
+                     zD = dD.get(kD, xD, UD.e.GroundHeight),
+                     jD = Math.min(zD, FD + this.cj);
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10933-L10934` → after: `L10933-L10934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10933-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10933-L10934) · [Before (L10933-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10933-L10934)

```diff
-               for (let gp = Math.max(Tp - 4, 0); gp < Math.min(Tp, this.dl); gp++) pp.set(op, gp, zp, this.dirtId);
-               Tp >= 0 && Tp < this.dl && pp.set(op, Tp, zp, this.grassBlockId)
+               for (let FD = Math.max(sD - 4, 0); FD < Math.min(sD, this.cj); FD++) DD.set(JD, FD, UD, this.dirtId);
+               sD >= 0 && sD < this.cj && DD.set(JD, sD, UD, this.grassBlockId)
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10938-L10939` → after: `L10938-L10939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10938-L10939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10938-L10939) · [Before (L10938-L10939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10938-L10939)

```diff
-               for (let Op = op; Op < op + this.dl; Op++)
-                 for (let ap = Tp; ap < Tp + this.dl; ap++) {
+               for (let xD = JD; xD < JD + this.cj; xD++)
+                 for (let uD = sD; uD < sD + this.cj; uD++) {
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10941-L10942` → after: `L10941-L10942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10941-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10941-L10942) · [Before (L10941-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10941-L10942)

```diff
-                     Ip = Dp.get(Op, ap, zp.f.GroundHeight),
-                     lp = Math.min(Ip - 4, gp + this.dl),
+                     zD = dD.get(xD, uD, UD.e.GroundHeight),
+                     jD = Math.min(zD - 4, FD + this.cj),
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10947` → after: `L10947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10947) · [Before (L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10947)

```diff
-                     pp.set(Op - op, Zp - gp, ap - Tp, 0 !== zp ? zp : Bp)
+                     DD.set(xD - JD, kD - FD, uD - sD, 0 !== UD ? UD : pD)
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10951-L10953` → after: `L10951-L10953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10951-L10953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10951-L10953) · [Before (L10951-L10953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10951-L10953)

```diff
-             if (vp - 4 >= gp && this.oreGenerator.addOresToChunk(pp, op, gp, Tp, 4, Dp, qp), vp >= gp && (ap.c.addCavesToChunk(pp, op, gp, Tp, Dp, jp), Qo.addCaveDecorationsToChunk(pp, op, gp, Tp, this.dl, Up)), Op.p.bedrockLevel >= gp && Op.p.bedrockLevel < gp + this.dl)
-               for (let Zp = op; Zp < op + this.dl; Zp++)
-                 for (let zp = Tp; zp < Tp + this.dl; zp++) pp.set(Zp - op, Op.p.bedrockLevel - gp, zp - Tp, this.bedrockId);
+             if (fD - 4 >= FD && this.oreGenerator.addOresToChunk(DD, JD, FD, sD, 4, dD, yD), fD >= FD && (uD.d.addCavesToChunk(DD, JD, FD, sD, dD, eD), oJ.addCaveDecorationsToChunk(DD, JD, FD, sD, this.cj, GD)), xD.t.bedrockLevel >= FD && xD.t.bedrockLevel < FD + this.cj)
+               for (let kD = JD; kD < JD + this.cj; kD++)
+                 for (let UD = sD; UD < sD + this.cj; UD++) DD.set(kD - JD, xD.t.bedrockLevel - FD, UD - sD, this.bedrockId);
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10957-L10959` → after: `L10957-L10959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10957-L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10957-L10959) · [Before (L10957-L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10957-L10959)

```diff
-                 Op = Math.min(op + this.dl - 1, zp.maxX),
-                 Dp = Math.min(gp + this.dl - 1, zp.nZ),
-                 ap = Math.min(Tp + this.dl - 1, zp.maxZ);
+                 xD = Math.min(JD + this.cj - 1, UD.maxX),
+                 dD = Math.min(FD + this.cj - 1, UD.vD),
+                 uD = Math.min(sD + this.cj - 1, UD.maxZ);
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10961` → after: `L10961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10961) · [Before (L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10961)

```diff
-                 for (let Op = Math.max(gp, zp.MZ); Op <= Dp; Op++)
+                 for (let xD = Math.max(FD, UD.gD); xD <= dD; xD++)
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10974-L10975` → after: `L10974-L10978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10974-L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10974-L10978) · [Before (L10974-L10975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10974-L10975)

```diff
-               for (let gp = Math.max(zp, 0); gp < Math.min(Op, this.dl); gp++) pp.set(op, gp, Tp, this.waterId);
-               Op >= 0 && Op < this.dl && pp.set(op, Op, Tp, Fp[Zp + 4])
+               for (let FD = Math.max(UD, 0); FD < Math.min(xD, this.cj); FD++) DD.set(JD, FD, sD, this.spanWaterId);
+               if (xD >= 0 && xD < this.cj) {
+                 const FD = ID[kD + 4];
+                 DD.set(JD, xD, sD, FD === this.stillWaterId ? this.spanWaterId : FD)
+               }
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10978-L10983` → after: `L10981-L10986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10981-L10986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10981-L10986) · [Before (L10978-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10978-L10983)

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

#### 1039. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10987` → after: `L10990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10990) · [Before (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10987)

```diff
-                       if ((0, Zp.E)(zp, ap, Bp) < 100) Ap === zp[0] && sp === zp[1] || (Ap = zp[0], sp = zp[1], Jp = new bp.h(`${this.seed}${Ap}${sp}`).next() < .3 ? this.chalkId : this.clayId), pp.set(ap - op, lp - gp, Bp - Tp, Jp), lp - 1 >= gp && pp.set(ap - op, lp - 1 - gp, B … [truncated]
+                       if ((0, kD.L)(UD, uD, pD) < 100) cD === UD[0] && ZD === UD[1] || (cD = UD[0], ZD = UD[1], VD = new tD.g(`${this.seed}${cD}${ZD}`).next() < .3 ? this.chalkId : this.clayId), DD.set(uD - JD, jD - FD, pD - sD, VD), jD - 1 >= FD && DD.set(uD - JD, jD - 1 - FD, p … [truncated]
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10996-L10999` → after: `L10999-L11002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R10999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L10999-L11002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10999-L11002) · [Before (L10996-L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L10996-L10999)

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

#### 1041. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11020` → after: `L11023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11023) · [Before (L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11020)

```diff
-               Tp >= 0 && Tp < this.dl && pp.set(gp[Zp], Tp, gp[Zp + 2], gp[Zp + 3])
+               sD >= 0 && sD < this.cj && DD.set(FD[kD], sD, FD[kD + 2], FD[kD + 3])
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11034` → after: `L11037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11037) · [Before (L11034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11034)

```diff
-             this.dl = pp, this.biomeSelector = op, this.seed = gp, this.random = new bp.h(""), this.lilyPadId = void 0, this.lilyPadId = Zp["Lily Pad"].id
+             this.cj = DD, this.biomeSelector = JD, this.seed = FD, this.random = new tD.g(""), this.lilyPadId = void 0, this.lilyPadId = kD["Lily Pad"].id
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11044-L11045` → after: `L11047-L11048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11047-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11047-L11048) · [Before (L11044-L11045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11044-L11045)

```diff
-             for (let ip = pp; ip < pp + this.dl; ip++)
-               for (let Up = op; Up < op + this.dl; Up++) {
+             for (let rD = DD; rD < DD + this.cj; rD++)
+               for (let GD = JD; GD < JD + this.cj; GD++) {
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11047-L11048` → after: `L11050-L11051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11050-L11051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11050-L11051) · [Before (L11047-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11047-L11048)

```diff
-                   dp = gp.getOrGenerate(ip, Up, zp.f.GroundHeight),
-                   Vp = gp.getOrGenerate(ip, Up, zp.f.WaterHeight);
+                   LD = FD.getOrGenerate(rD, GD, UD.e.GroundHeight),
+                   SD = FD.getOrGenerate(rD, GD, UD.e.WaterHeight);
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11052-L11053` → after: `L11055-L11056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11055-L11056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11055-L11056) · [Before (L11052-L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11052-L11053)

```diff
-                 if (Vp !== Op.l) {
-                   Cp = !0, dp < Vp && Bp.push(vp, Sp, dp + 1, Vp, rp.topwaterBlockType), rp.hasScatteredLakes && 1 === gp.getOrGenerate(ip, Up, zp.f.IsLake) && (this.random.reseed(`${ip}|${Up}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(ip, Up, gp) && lp … [truncated]
+                 if (SD !== xD.q) {
+                   hD = !0, LD < SD && pD.push(fD, nD, LD + 1, SD, BD.topwaterBlockType), BD.hasScatteredLakes && 1 === FD.getOrGenerate(rD, GD, UD.e.IsLake) && (this.random.reseed(`${rD}|${GD}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(rD, GD, FD) && jD … [truncated]
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11057-L11058` → after: `L11060-L11061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11060-L11061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11060-L11061) · [Before (L11057-L11058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11057-L11058)

```diff
-                 if (rp.hasScatteredLakes && this.isBesideLake(ip, Up, gp) && (this.random.reseed(`${ip}|${Up}|${this.seed}oasisShore`), this.random.next() < .85 && (Ip.push(vp, dp, Sp), Rp = this.biomeSelector.baseBiome.floraGenerator)), !ap.c.isInCave(ip, dp, Up, Zp) && !yp.d.is … [truncated]
-                   for (let gp = dp + 1; gp <= dp + rp.maxFloraHeight; gp += this.dl) bp.startY = gp, Rp.addBiomeFloraToColumn(bp, pp, op, ip, gp, Up, dp)
+                 if (BD.hasScatteredLakes && this.isBesideLake(rD, GD, FD) && (this.random.reseed(`${rD}|${GD}|${this.seed}oasisShore`), this.random.next() < .85 && (zD.push(fD, LD, nD), qD = this.biomeSelector.baseBiome.floraGenerator)), !uD.d.isInCave(rD, LD, GD, kD) && !CD.b.is … [truncated]
+                   for (let FD = LD + 1; FD <= LD + BD.maxFloraHeight; FD += this.cj) tD.startY = FD, qD.addBiomeFloraToColumn(tD, DD, JD, rD, FD, GD, LD)
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11071` → after: `L11074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11074) · [Before (L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11071)

```diff
-             return gp.getOrGenerate(pp + 1, op, zp.f.WaterHeight) !== Op.l && gp.getOrGenerate(pp - 1, op, zp.f.WaterHeight) !== Op.l && gp.getOrGenerate(pp, op + 1, zp.f.WaterHeight) !== Op.l && gp.getOrGenerate(pp, op - 1, zp.f.WaterHeight) !== Op.l
+             return FD.getOrGenerate(DD + 1, JD, UD.e.WaterHeight) !== xD.q && FD.getOrGenerate(DD - 1, JD, UD.e.WaterHeight) !== xD.q && FD.getOrGenerate(DD, JD + 1, UD.e.WaterHeight) !== xD.q && FD.getOrGenerate(DD, JD - 1, UD.e.WaterHeight) !== xD.q
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11077` → after: `L11080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11080) · [Before (L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11077)

```diff
-             return gp.getOrGenerate(pp, op, zp.f.WaterHeight) !== Op.l && 1 === gp.getOrGenerate(pp, op, zp.f.IsLake)
+             return FD.getOrGenerate(DD, JD, UD.e.WaterHeight) !== xD.q && 1 === FD.getOrGenerate(DD, JD, UD.e.IsLake)
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11080` → after: `L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11083) · [Before (L11080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11080)

```diff
-         var fo = gp(55017);
+         var OJ = FD(55855);
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11083` → after: `L11086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11086) · [Before (L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11083)

```diff
-           constructor(pp, op, gp, Tp, Op, Dp, Bp, Ip, lp) {
+           constructor(DD, JD, FD, sD, xD, dD, pD, zD, jD, tD) {
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11085` → after: `L11088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11088) · [Before (L11085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11085)

```diff
-             if (this.dl = pp, this.hashChunkContents = lp, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             if (this.cj = DD, this.hashChunkContents = jD, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11087` → after: `L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11090) · [Before (L11087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11087)

```diff
-               Ko = new ro.e("chunk columns", pp, 4e4)
+               QJ = new rJ.b("chunk columns", DD, 4e4)
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11089-L11090` → after: `L11092-L11093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11092-L11093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11092-L11093) · [Before (L11089-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11089-L11090)

```diff
-             this.chunkColumnInfos = Ko.partition(), this.caveGenerator = new ap.c(Tp, pp, op, null !== (bp = null === Bp || void 0 === Bp ? void 0 : Bp.WZ.GZ) && void 0 !== bp ? bp : "Lava");
-             const dp = new Jo(op, Tp, pp, null !== (jp = null === Bp || void 0 === Bp ? void 0 : Bp.zT) && void 0 !== jp ? jp : [...so, ...null !== (qp = null === Ip || void 0 === Ip ? void 0 : Ip.qT) && void 0 !== qp ? qp : []]),
+             this.chunkColumnInfos = QJ.partition(), this.caveGenerator = new uD.d(sD, DD, JD, null !== (eD = null === pD || void 0 === pD ? void 0 : pD.OD.XD) && void 0 !== eD ? eD : "Lava");
+             const SD = new cJ(JD, sD, DD, null !== (yD = null === pD || void 0 === pD ? void 0 : pD.rJ) && void 0 !== yD ? yD : [...IJ, ...null !== (hD = null === zD || void 0 === zD ? void 0 : zD.IJ) && void 0 !== hD ? hD : []]),
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11092` → after: `L11095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11095) · [Before (L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11092)

```diff
-                 dl: pp,
+                 cj: DD,
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11100-L11103` → after: `L11103-L11106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11103-L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11103-L11106) · [Before (L11100-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11100-L11103)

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

#### 1056. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11105` → after: `L11108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11108) · [Before (L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11105)

```diff
-               dl: pp,
+               cj: DD,
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11109` → after: `L11112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11112) · [Before (L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11109)

```diff
-                 [zp.q.SURFACE]: {
+                 [UD.k.SURFACE]: {
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11111` → after: `L11114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11114) · [Before (L11111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11111)

```diff
-                     [zp.m.MEDIUM]: {
+                     [UD.h.MEDIUM]: {
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11114` → after: `L11117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11117) · [Before (L11114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11114)

```diff
-                     [zp.m.HIGH]: {
+                     [UD.h.HIGH]: {
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11117` → after: `L11120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11120) · [Before (L11117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11117)

```diff
-                     [zp.m.VERY_HIGH]: {
+                     [UD.h.VERY_HIGH]: {
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11122` → after: `L11125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11125) · [Before (L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11122)

```diff
-                 [zp.q.UNDERGROUND]: {
+                 [UD.k.UNDERGROUND]: {
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11124` → after: `L11127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11127) · [Before (L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11124)

```diff
-                     [zp.m.MEDIUM]: {
+                     [UD.h.MEDIUM]: {
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11127-L11128` → after: `L11130-L11131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11130-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11130-L11131) · [Before (L11127-L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11127-L11128)

```diff
-                     [zp.m.HIGH]: null,
-                     [zp.m.VERY_HIGH]: null
+                     [UD.h.HIGH]: null,
+                     [UD.h.VERY_HIGH]: null
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11133` → after: `L11136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11136) · [Before (L11133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11133)

```diff
-             }), this.noWaterHeightmapGenerator = new fo.f((0, fo.h)(Tp)), this.heightmapPerturb = new Zp.h([{
+             }), this.noWaterHeightmapGenerator = new OJ.g((0, OJ.i)(sD)), this.heightmapPerturb = new kD.k([{
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11142` → after: `L11145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11145) · [Before (L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11142)

```diff
-             }], `${Tp}HeightmapPerturb`);
+             }], `${sD}HeightmapPerturb`);
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11148` → after: `L11151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11151) · [Before (L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11148)

```diff
-             this.waterBodyGenerator = new Fo(this.biomeSelector, this.noWaterHeightmapGenerator, Tp, pp, Fp, this.needOutsideWaterDist, Op, null === (Up = null === Bp || void 0 === Bp ? void 0 : Bp.mZ) || void 0 === Up || Up), this.caveDecorationGenerator = new Qo(op, pp, Tp, nul … [truncated]
+             this.waterBodyGenerator = new fJ(this.biomeSelector, this.noWaterHeightmapGenerator, sD, DD, cD, this.needOutsideWaterDist, xD, null === (BD = null === pD || void 0 === pD ? void 0 : pD.lD) || void 0 === BD || BD), this.caveDecorationGenerator = new oJ(JD, DD, sD, nul … [truncated]
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11167` → after: `L11170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11170) · [Before (L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11167)

```diff
-             const gp = this.dl,
+             const FD = this.cj,
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11185` → after: `L11188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11188) · [Before (L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11185)

```diff
-               if ((null !== (Tp = Zp.get(zp.key)) && void 0 !== Tp ? Tp : zp) !== zp) throw new Error(`A world-gen terrain built two biomes keyed "${zp.key}"`);
+               if ((null !== (sD = kD.get(UD.key)) && void 0 !== sD ? sD : UD) !== UD) throw new Error(`A world-gen terrain built two biomes keyed "${UD.key}"`);
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11195-L11196` → after: `L11198-L11199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11198-L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11198-L11199) · [Before (L11195-L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11195-L11196)

```diff
-               const pp = `${Math.floor(ap.x/this.dl)}|${Math.floor(ap.z/this.dl)}`,
-                 op = null !== (Op = zp.get(pp)) && void 0 !== Op ? Op : [];
+               const DD = `${Math.floor(uD.x/this.cj)}|${Math.floor(uD.z/this.cj)}`,
+                 JD = null !== (xD = UD.get(DD)) && void 0 !== xD ? xD : [];
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11201-L11202` → after: `L11204-L11205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11204-L11205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11204-L11205) · [Before (L11201-L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11201-L11202)

```diff
-               const pp = Math.floor(ap[0].x / this.dl) * this.dl,
-                 op = Math.floor(ap[0].z / this.dl) * this.dl,
+               const DD = Math.floor(uD[0].x / this.cj) * this.cj,
+                 JD = Math.floor(uD[0].z / this.cj) * this.cj,
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11223` → after: `L11226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11226) · [Before (L11223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11223)

```diff
-                   sZ: Bp.prefab.name
+                   ND: pD.prefab.name
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11256` → after: `L11259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11259) · [Before (L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11256)

```diff
-               Ip = Zp.getOrGenerate(pp + Math.floor(this.dl / 2), op + Math.floor(this.dl / 2))[0].biome.oreGenerator.getOreBlocksForChunk(pp, op),
+               zD = kD.getOrGenerate(DD + Math.floor(this.cj / 2), JD + Math.floor(this.cj / 2))[0].biome.oreGenerator.getOreBlocksForChunk(DD, JD),
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11274` → after: `L11277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11277) · [Before (L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11274)

```diff
-             return Zp.o.create(this.dl, [pp, op], this.biomeSelector)
+             return kD.t.create(this.cj, [DD, JD], this.biomeSelector)
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11277-L11278` → after: `L11280-L11281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11280-L11281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11280-L11281) · [Before (L11277-L11278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11277-L11278)

```diff
-             const Op = new fo.c(gp, Tp, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
-             return Zp.n.create(this.dl, [pp, op], zp.f.NumFields, Op)
+             const xD = new OJ.e(FD, sD, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
+             return kD.q.create(this.cj, [DD, JD], UD.e.NumFields, xD)
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11282` → after: `L11285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11285) · [Before (L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11282)

```diff
-       55022: (pp, op, gp) => {
+       55864: (DD, JD, FD) => {
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11284` → after: `L11287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11287) · [Before (L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11284)

```diff
-           e: () => Pp,
+           c: () => RD,
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11289` → after: `L11290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11290) · [Before (L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11289)

```diff
-           n: () => Wp,
+           m: () => ID,
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11291` → after: `L11292-L11293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11292-L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11292-L11293) · [Before (L11291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11291)

```diff
-           r: () => Vp,
+           q: () => YD,
+           t: () => bD,
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11293-L11297` → after: `L11295-L11300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11295-L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11295-L11300) · [Before (L11293-L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11293-L11297)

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

#### 1080. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11299` → after: `L11302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11302) · [Before (L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11299)

```diff
-         var Zp = gp(44190),
+         var kD = FD(45377),
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11312` → after: `L11315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11315) · [Before (L11312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11312)

```diff
-             const op = "function" == typeof pp ? pp : function(pp) {
+             const JD = "function" == typeof DD ? DD : function(DD) {
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11521` → after: `L11524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11524) · [Before (L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11521)

```diff
-         var qp = gp(55031);
+         var yD = FD(55871);
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11550` → after: `L11553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11553) · [Before (L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11550)

```diff
-             Wa: rp(pp, zp, Op),
+             Dp: BD(DD, UD, xD),
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11581` → after: `L11584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11584) · [Before (L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11581)

```diff
-             for (let gp = 0; gp < pp.length; gp++) this._simplexes.push(new jp(`${op}${gp}`))
+             for (let FD = 0; FD < DD.length; FD++) this._simplexes.push(new eD(`${JD}${FD}`))
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11606` → after: `L11609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11609) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11606)

```diff
-             for (let Tp = 0; Tp < pp.length; Tp++) this._simplexes.push(new jp(`${gp}${Tp}`));
+             for (let sD = 0; sD < DD.length; sD++) this._simplexes.push(new eD(`${FD}${sD}`));
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11614` → after: `L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11617) · [Before (L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11614)

```diff
-               if (gp - this.remainingAmplitudes[Zp] > this.threshold.high || gp + this.remainingAmplitudes[Zp] < this.threshold.low) return qp.e;
+               if (FD - this.remainingAmplitudes[kD] > this.threshold.high || FD + this.remainingAmplitudes[kD] < this.threshold.low) return yD.c;
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11762` → after: `L11765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11765) · [Before (L11762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11762)

```diff
-             if (void 0 === Zp) throw new Error(`Number not found for x=${pp}, z=${op}, thirdIndex=${gp}`);
+             if (void 0 === kD) throw new Error(`Number not found for x=${DD}, z=${JD}, thirdIndex=${FD}`);
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11811` → after: `L11814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11814) · [Before (L11811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11811)

```diff
-             if (void 0 === Tp) throw new Error(`Number not found for x=${pp}, z=${op}, thirdIndex=${gp}, fourthIndex=${Zp}`);
+             if (void 0 === sD) throw new Error(`Number not found for x=${DD}, z=${JD}, thirdIndex=${FD}, fourthIndex=${kD}`);
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11841` → after: `L11844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11844) · [Before (L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11841)

```diff
-       55031: (pp, op, gp) => {
+       55871: (DD, JD, FD) => {
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11844-L11847` → after: `L11848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11848) · [Before (L11844-L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11844-L11847)

```diff
-           g: () => Op,
-           h: () => Bp,
-           j: () => zp,
-           k: () => Dp,
+           i: () => pD,
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11849` → after: `L11850-L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11850-L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11850-L11852) · [Before (L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11849)

```diff
-           p: () => Zp
+           m: () => dD,
+           q: () => sD,
+           t: () => kD
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11862` → after: `L11865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11865) · [Before (L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11862)

```diff
-       55039: (pp, op, gp) => {
+       55874: (DD, JD, FD) => {
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11864` → after: `L11867-L11868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11867-L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11867-L11868) · [Before (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11864)

```diff
-           b: () => Tp,
+           c: () => sD,
+           e: () => kD,
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11866-L11869` → after: `L11870-L11872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11870-L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11870-L11872) · [Before (L11866-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11866-L11869)

```diff
-           j: () => ap,
-           m: () => Dp,
-           q: () => Op,
-           s: () => zp
+           h: () => dD,
+           k: () => xD,
+           l: () => UD
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11888` → after: `L11891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11891) · [Before (L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11888)

```diff
-       3961: (pp, op, gp) => {
+       3873: (DD, JD, FD) => {
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11894-L11895` → after: `L11897-L11898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11897-L11898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11897-L11898) · [Before (L11894-L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11894-L11895)

```diff
-           l: () => Op,
-           n: () => Tp
+           m: () => xD,
+           o: () => sD
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11921` → after: `L11924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11924) · [Before (L11921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11921)

```diff
-             if (this.distribution = void 0, pp.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(pp)}`);
+             if (this.distribution = void 0, DD.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(DD)}`);
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11926` → after: `L11929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11929) · [Before (L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11926)

```diff
-               if (op.has(Zp)) throw new Error(`Values must be unique: ${JSON.stringify(pp)}`);
+               if (JD.has(kD)) throw new Error(`Values must be unique: ${JSON.stringify(DD)}`);
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11929` → after: `L11932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11932) · [Before (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11929)

```diff
-               if (zp <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(pp)}`);
+               if (UD <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(DD)}`);
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11954` → after: `L11957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11957) · [Before (L11954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11954)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, pp > op) throw new Error(`Min must be less than or equal to Max, but Min=${pp} and Max=${op}`);
+             if (this.offset = void 0, this.multiplier = void 0, DD > JD) throw new Error(`Min must be less than or equal to Max, but Min=${DD} and Max=${JD}`);
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11964` → after: `L11967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11967) · [Before (L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11964)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Op(pp, op, gp), !Number.isInteger(pp) || !Number.isInteger(op)) throw new Error(`Min and Max must be integers, but Min=${pp} and Max=${op}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new xD(DD, JD, FD), !Number.isInteger(DD) || !Number.isInteger(JD)) throw new Error(`Min and Max must be integers, but Min=${DD} and Max=${JD}`)
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11980` → after: `L11983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11983) · [Before (L11980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11980)

```diff
-       776: (pp, op, gp) => {
+       723: (DD, JD, FD) => {
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11982-L11987` → after: `L11985-L11990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11985-L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11985-L11990) · [Before (L11982-L11987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11982-L11987)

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

#### 1104. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11989-L11990` → after: `L11992-L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11992-L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11992-L11993) · [Before (L11989-L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11989-L11990)

```diff
-           w: () => bp,
-           y: () => Bp,
+           u: () => tD,
+           x: () => pD,
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11993` → after: `L11996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R11996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L11996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11996) · [Before (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L11993)

```diff
-         var Zp = gp(784);
+         var kD = FD(730);
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12031` → after: `L12034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12034) · [Before (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12031)

```diff
-       784: (pp, op, gp) => {
+       730: (DD, JD, FD) => {
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12035` → after: `L12038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12038) · [Before (L12035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12035)

```diff
-         const Zp = 889
+         const kD = 890
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12037-L12038` → after: `L12040-L12041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12040-L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12040-L12041) · [Before (L12037-L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12037-L12038)

```diff
-       55139: (pp, op, gp) => {
-         pp.exports = gp.p + "static/media/bloxd_wasm_bg.10f13cf5cd68393d6c5e.wasm"
+       56006: (DD, JD, FD) => {
+         DD.exports = FD.p + "static/media/bloxd_wasm_bg.d445bddf004e8b1b8369.wasm"
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12122` → after: `L12125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12125) · [Before (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12122)

```diff
-       gp = op < 0 ? this.length + op : op;
+       FD = JD < 0 ? this.length + JD : JD;
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12137` → after: `L12140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12140) · [Before (L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12137)

```diff
-     Bj: () => Bp,
+     ce: () => pD,
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12139` → after: `L12142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12142) · [Before (L12139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12139)

```diff
-     Ij: () => lp,
+     Ce: () => jD,
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12141-L12150` → after: `L12144-L12153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12144-L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12144-L12153) · [Before (L12141-L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12141-L12150)

```diff
-     lj: () => jp,
-     bj: () => qp,
-     qj: () => Cp,
-     Cj: () => ip,
-     ij: () => Up,
-     Uj: () => rp,
-     rj: () => dp,
-     Vj: () => Vp,
-     vj: () => vp,
-     To: () => Sp,
+     Ze: () => eD,
+     Ve: () => yD,
+     Te: () => hD,
+     ie: () => rD,
+     Ke: () => GD,
+     Ye: () => BD,
+     Ne: () => LD,
+     ae: () => SD,
+     Re: () => fD,
+     ID: () => nD,
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12153-L12167` → after: `L12156-L12170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12156-L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12156-L12170) · [Before (L12153-L12167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12153-L12167)

```diff
-     Do: () => Rp,
-     Zb: () => Fp,
-     Tb: () => Ap,
-     zb: () => yp,
-     Ob: () => sp,
-     Db: () => Jp,
-     ab: () => Lp,
-     Bb: () => kp,
-     Sj: () => Mp,
-     Rj: () => np,
-     Fj: () => Xp,
-     Ib: () => mp,
-     Aj: () => Wp,
-     lb: () => cp,
-     bb: () => Gp
+     HD: () => qD,
+     ht: () => ID,
+     rt: () => cD,
+     Gt: () => CD,
+     Bt: () => ZD,
+     Lt: () => VD,
+     St: () => bD,
+     ft: () => TD,
+     He: () => iD,
+     oe: () => mD,
+     ge: () => KD,
+     nt: () => ED,
+     Pe: () => YD,
+     qt: () => MD,
+     ct: () => ND
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12181` → after: `L12184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12184) · [Before (L12181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12181)

```diff
-       Jo.H3Fl(pp, 0)
+       cJ.Csph(DD, 0)
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12184` → after: `L12187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12187) · [Before (L12184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12184)

```diff
-       const pp = Jo.HvVd(this.__wbg_ptr);
+       const DD = cJ.UbXI(this.__wbg_ptr);
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12189` → after: `L12192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12192) · [Before (L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12189)

```diff
-       return Jo.Mn7u(this.__wbg_ptr) >>> 0
+       return cJ.uT3n(this.__wbg_ptr) >>> 0
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12192` → after: `L12195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12195) · [Before (L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12192)

```diff
-       const pp = Jo.u6yB();
+       const DD = cJ.jN5s();
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12196` → after: `L12199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12199) · [Before (L12196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12196)

```diff
-       return Jo.sehx(this.__wbg_ptr) >>> 0
+       return cJ.eZZG(this.__wbg_ptr) >>> 0
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12199` → after: `L12202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12202) · [Before (L12199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12199)

```diff
-       const op = Jo.gGEU(this.__wbg_ptr, pp);
+       const JD = cJ.ufki(this.__wbg_ptr, DD);
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12204` → after: `L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12207) · [Before (L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12204)

```diff
-       const op = Jo.FacD(this.__wbg_ptr, pp);
+       const JD = cJ.dBx4(this.__wbg_ptr, DD);
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12239` → after: `L12242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12242) · [Before (L12239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12239)

```diff
-       Jo.Ieus(pp, 0)
+       cJ.XcI6(DD, 0)
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12242` → after: `L12245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12245) · [Before (L12242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12242)

```diff
-       const gp = Jo.kjHu(this.__wbg_ptr, pp, op);
+       const FD = cJ.mYRE(this.__wbg_ptr, DD, JD);
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12247` → after: `L12250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12250) · [Before (L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12247)

```diff
-       const op = Jo.QRNW(this.__wbg_ptr, pp);
+       const JD = cJ.JIkz(this.__wbg_ptr, DD);
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12252` → after: `L12255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12255) · [Before (L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12252)

```diff
-       Jo.QLjm(this.__wbg_ptr)
+       cJ.NF9u(this.__wbg_ptr)
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12255` → after: `L12258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12258) · [Before (L12255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12255)

```diff
-       return Jo.p7dK() >>> 0
+       return cJ.P2xf() >>> 0
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12258` → after: `L12261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12261) · [Before (L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12258)

```diff
-       return Jo.PfRh(this.__wbg_ptr) >>> 0
+       return cJ.bCl7(this.__wbg_ptr) >>> 0
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12261` → after: `L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12264) · [Before (L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12261)

```diff
-       const pp = Jo.ZkEe(this.__wbg_ptr);
+       const DD = cJ.lJ1V(this.__wbg_ptr);
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12265` → after: `L12268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12268) · [Before (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12265)

```diff
-       return Jo.JAuF(this.__wbg_ptr) >>> 0
+       return cJ.R4od(this.__wbg_ptr) >>> 0
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12268` → after: `L12271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12271) · [Before (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12268)

```diff
-       return Jo.CwCP(this.__wbg_ptr) >>> 0
+       return cJ.M7En(this.__wbg_ptr) >>> 0
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12271` → after: `L12274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12274) · [Before (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12271)

```diff
-       return Jo.p70h() >>> 0
+       return cJ.HlAs() >>> 0
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12274` → after: `L12277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12277) · [Before (L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12274)

```diff
-       const pp = Jo.in6S();
+       const DD = cJ.O8W0();
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12278` → after: `L12281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12281) · [Before (L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12278)

```diff
-       return Jo.u3N4(this.__wbg_ptr) >>> 0
+       return cJ.S2yy(this.__wbg_ptr) >>> 0
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12281` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12284) · [Before (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12281)

```diff
-       return Jo.Amdm(this.__wbg_ptr) >>> 0
+       return cJ.IKF5(this.__wbg_ptr) >>> 0
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12284` → after: `L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12287) · [Before (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12284)

```diff
-       return Jo.zRMN(this.__wbg_ptr) >>> 0
+       return cJ.GX8f(this.__wbg_ptr) >>> 0
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12287` → after: `L12290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12290) · [Before (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12287)

```diff
-       return Jo.toFw(this.__wbg_ptr, pp) >>> 0
+       return cJ.NQm5(this.__wbg_ptr, DD) >>> 0
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12290` → after: `L12293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12293) · [Before (L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12290)

```diff
-       const gp = Jo.cqHU(this.__wbg_ptr, pp, op);
+       const FD = cJ.BlWt(this.__wbg_ptr, DD, JD);
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12294` → after: `L12297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12297) · [Before (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12294)

```diff
-       const gp = io(pp, Jo.PQwL),
+       const FD = yJ(DD, cJ.x0Xd),
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12296` → after: `L12299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12299) · [Before (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12296)

```diff
-       Jo.d96u(this.__wbg_ptr, gp, Zp, op)
+       cJ.oYbH(this.__wbg_ptr, FD, kD, JD)
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12301` → after: `L12304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12304) · [Before (L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12301)

```diff
-         const gp = Jo.v7nR(this.__wbg_ptr);
+         const FD = cJ.O4pc(this.__wbg_ptr);
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12304` → after: `L12307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12307) · [Before (L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12304)

```diff
-         Jo.hPCa(pp, op, 1)
+         cJ.v8Ut(DD, JD, 1)
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12316` → after: `L12319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12319) · [Before (L12316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12316)

```diff
-       Jo.A4aT(pp, 0)
+       cJ.ReqK(DD, 0)
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12320` → after: `L12323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12323) · [Before (L12320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12320)

```diff
-       const gp = Jo.NmBn(this.__wbg_ptr, pp, op.__wbg_ptr);
+       const FD = cJ.zwvq(this.__wbg_ptr, DD, JD.__wbg_ptr);
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12325` → after: `L12328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12328) · [Before (L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12325)

```diff
-       const pp = Jo.LWz2(this.__wbg_ptr);
+       const DD = cJ.PFbz(this.__wbg_ptr);
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12330` → after: `L12333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12333) · [Before (L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12330)

```diff
-       const lp = Jo.Fehz(this.__wbg_ptr, pp.__wbg_ptr, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip);
+       const jD = cJ.OX0Y(this.__wbg_ptr, DD.__wbg_ptr, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD);
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12335` → after: `L12338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12338) · [Before (L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12335)

```diff
-       const pp = Jo.W3Ko(this.__wbg_ptr);
+       const DD = cJ.Yy81(this.__wbg_ptr);
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12337` → after: `L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12340) · [Before (L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12337)

```diff
-       return Jo.hPCa(pp[0], 8 * pp[1], 8), op
+       return cJ.v8Ut(DD[0], 8 * DD[1], 8), JD
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12340` → after: `L12343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12343) · [Before (L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12340)

```diff
-       return Jo.ZgkP(this.__wbg_ptr) >>> 0
+       return cJ.tZO1(this.__wbg_ptr) >>> 0
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12343` → after: `L12346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12346) · [Before (L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12343)

```diff
-       return Jo.xbxX(this.__wbg_ptr) >>> 0
+       return cJ.AQhw(this.__wbg_ptr) >>> 0
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12346` → after: `L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12349) · [Before (L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12346)

```diff
-       return Jo.okxw(this.__wbg_ptr) >>> 0
+       return cJ.eBW5(this.__wbg_ptr) >>> 0
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12349` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12352) · [Before (L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12349)

```diff
-       const ap = Jo.awbc(pp, op, gp, Zp, Tp, zp, Op, Dp);
+       const uD = cJ.Edbx(DD, JD, FD, kD, sD, UD, xD, dD);
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12355` → after: `L12358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12358) · [Before (L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12355)

```diff
-       const op = Jo.kV8y(this.__wbg_ptr, pp.__wbg_ptr);
+       const JD = cJ.X44S(this.__wbg_ptr, DD.__wbg_ptr);
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12360` → after: `L12363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12363) · [Before (L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12360)

```diff
-       const op = Jo.qA83(this.__wbg_ptr, pp);
+       const JD = cJ.gi6L(this.__wbg_ptr, DD);
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12364` → after: `L12367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12367) · [Before (L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12364)

```diff
-       return Jo.mITI(this.__wbg_ptr) >>> 0
+       return cJ.tdit(this.__wbg_ptr) >>> 0
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12368` → after: `L12371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12371) · [Before (L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12368)

```diff
-       const gp = Jo.V6kf(this.__wbg_ptr, pp.__wbg_ptr, op.__wbg_ptr);
+       const FD = cJ.GuNg(this.__wbg_ptr, DD.__wbg_ptr, JD.__wbg_ptr);
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12373` → after: `L12376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12376) · [Before (L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12373)

```diff
-       const op = Jo.jOdQ(this.__wbg_ptr, pp);
+       const JD = cJ.Kym7(this.__wbg_ptr, DD);
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12378` → after: `L12381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12381) · [Before (L12378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12378)

```diff
-       const gp = Jo.hWPP(this.__wbg_ptr, pp, op.__wbg_ptr);
+       const FD = cJ.FnIP(this.__wbg_ptr, DD, JD.__wbg_ptr);
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12382` → after: `L12385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12385) · [Before (L12382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12382)

```diff
-       const op = ro(pp, Jo.PQwL),
+       const JD = rJ(DD, cJ.x0Xd),
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12384` → after: `L12387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12387) · [Before (L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12384)

```diff
-         Zp = Jo.aY0h(this.__wbg_ptr, op, gp);
+         kD = cJ.DmrK(this.__wbg_ptr, JD, FD);
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12388` → after: `L12391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12391) · [Before (L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12388)

```diff
-       const Op = Jo.sRYr(this.__wbg_ptr, pp, op, gp, Zp, Tp, zp);
+       const xD = cJ.qof7(this.__wbg_ptr, DD, JD, FD, kD, sD, UD);
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12392` → after: `L12395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12395) · [Before (L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12392)

```diff
-       const Tp = io(pp, Jo.PQwL),
+       const sD = yJ(DD, cJ.x0Xd),
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12394` → after: `L12397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12397) · [Before (L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12394)

```diff
-         Op = ro(op, Jo.PQwL),
+         xD = rJ(JD, cJ.x0Xd),
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12396` → after: `L12399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12399) · [Before (L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12396)

```diff
-         ap = ro(gp, Jo.PQwL),
+         uD = rJ(FD, cJ.x0Xd),
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12398` → after: `L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12401) · [Before (L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12398)

```diff
-         Ip = ro(Zp, Jo.PQwL),
+         zD = rJ(kD, cJ.x0Xd),
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12400` → after: `L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12403) · [Before (L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12400)

```diff
-         bp = Jo.yReb(this.__wbg_ptr, Tp, zp, Op, Dp, ap, Bp, Ip, lp);
+         tD = cJ.M1FC(this.__wbg_ptr, sD, UD, xD, dD, uD, pD, zD, jD);
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12405` → after: `L12408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12408) · [Before (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12405)

```diff
-       const gp = Jo.pI2H(this.__wbg_ptr, pp, op.__wbg_ptr);
+       const FD = cJ.kQdK(this.__wbg_ptr, DD, JD.__wbg_ptr);
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12409` → after: `L12412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12412) · [Before (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12409)

```diff
-       const Zp = Jo.T8G0(this.__wbg_ptr, pp, op, gp);
+       const kD = cJ.SXGM(this.__wbg_ptr, DD, JD, FD);
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12414` → after: `L12417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12417) · [Before (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12414)

```diff
-       return Jo.yKpB(this.__wbg_ptr, pp.__wbg_ptr, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp)
+       return cJ.fYca(this.__wbg_ptr, DD.__wbg_ptr, JD, FD, kD, sD, UD, xD, dD, uD, pD)
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12429` → after: `L12432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12432) · [Before (L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12429)

```diff
-       Jo.lkaH(pp, 0)
+       cJ.GDYZ(DD, 0)
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12432` → after: `L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12435) · [Before (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12432)

```diff
-       const op = Jo.PZDT(this.__wbg_ptr, pp);
+       const JD = cJ.PiI8(this.__wbg_ptr, DD);
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12437` → after: `L12440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12440) · [Before (L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12437)

```diff
-       return Jo.bEBc(this.__wbg_ptr, pp, op, gp)
+       return cJ.d6Om(this.__wbg_ptr, DD, JD, FD)
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12440` → after: `L12443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12443) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12440)

```diff
-       return Jo.nlmi(this.__wbg_ptr, pp, op, gp) >>> 0
+       return cJ.ojdz(this.__wbg_ptr, DD, JD, FD) >>> 0
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12443` → after: `L12446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12446) · [Before (L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12443)

```diff
-       return 0 !== Jo.bgb4(this.__wbg_ptr, pp, op, gp, Zp)
+       return 0 !== cJ.KY7n(this.__wbg_ptr, DD, JD, FD, kD)
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12446` → after: `L12449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12449) · [Before (L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12446)

```diff
-       Jo.Ibc1(this.__wbg_ptr)
+       cJ.Vu9U(this.__wbg_ptr)
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12449` → after: `L12452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12452) · [Before (L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12449)

```diff
-       const op = Jo.tDd8(this.__wbg_ptr, pp);
+       const JD = cJ.ksOP(this.__wbg_ptr, DD);
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12452` → after: `L12455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12455) · [Before (L12452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12452)

```diff
-       return Jo.hPCa(op[0], 1 * op[1], 1), gp
+       return cJ.v8Ut(JD[0], 1 * JD[1], 1), FD
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12455` → after: `L12458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12458) · [Before (L12455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12455)

```diff
-       return Jo.Ssfq(this.__wbg_ptr, pp, op) >>> 0
+       return cJ.DzbJ(this.__wbg_ptr, DD, JD) >>> 0
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12458` → after: `L12461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12461) · [Before (L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12458)

```diff
-       Jo.DmNx(this.__wbg_ptr)
+       cJ.wzNl(this.__wbg_ptr)
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12461` → after: `L12464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12464) · [Before (L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12461)

```diff
-       Jo.Tucs(this.__wbg_ptr, pp, op, gp)
+       cJ.LOzh(this.__wbg_ptr, DD, JD, FD)
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12464` → after: `L12467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12467) · [Before (L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12464)

```diff
-       const op = Jo.npD4(this.__wbg_ptr, pp);
+       const JD = cJ.FoHb(this.__wbg_ptr, DD);
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12468` → after: `L12471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12471) · [Before (L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12468)

```diff
-       return Jo.gVWw(this.__wbg_ptr) >>> 0
+       return cJ.clss(this.__wbg_ptr) >>> 0
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12471` → after: `L12474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12474) · [Before (L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12471)

```diff
-       return Jo.vPLT(this.__wbg_ptr) >>> 0
+       return cJ.GFK2(this.__wbg_ptr) >>> 0
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12474` → after: `L12477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12477) · [Before (L12474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12474)

```diff
-       Jo.Wvh7(this.__wbg_ptr, pp, op, gp)
+       cJ.uFhD(this.__wbg_ptr, DD, JD, FD)
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12477` → after: `L12480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12480) · [Before (L12477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12477)

```diff
-       Jo.aurt(this.__wbg_ptr, pp, op, gp)
+       cJ.zKrY(this.__wbg_ptr, DD, JD, FD)
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12480` → after: `L12483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12483) · [Before (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12480)

```diff
-       return Jo.l8Rv(this.__wbg_ptr) >>> 0
+       return cJ.VLcM(this.__wbg_ptr) >>> 0
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12483` → after: `L12486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12486) · [Before (L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12483)

```diff
-       return Jo.I3qz(this.__wbg_ptr) >>> 0
+       return cJ.qxQX(this.__wbg_ptr) >>> 0
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12486` → after: `L12489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12489) · [Before (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12486)

```diff
-       const pp = Jo.OYan();
+       const DD = cJ.V8FU();
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12490` → after: `L12493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12493) · [Before (L12490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12490)

```diff
-       const pp = Jo.OBz7();
+       const DD = cJ.Yp7x();
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12494` → after: `L12497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12497) · [Before (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12494)

```diff
-       return Jo.n2MB(this.__wbg_ptr) >>> 0
+       return cJ.FRKa(this.__wbg_ptr) >>> 0
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12497` → after: `L12500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12500) · [Before (L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12497)

```diff
-       return Jo.jjOU(this.__wbg_ptr) >>> 0
+       return cJ.f7CA(this.__wbg_ptr) >>> 0
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12500` → after: `L12503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12503) · [Before (L12500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12500)

```diff
-       const Tp = Jo.OkKf(this.__wbg_ptr, pp, op, gp, Zp);
+       const sD = cJ.oaZw(this.__wbg_ptr, DD, JD, FD, kD);
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12504` → after: `L12507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12507) · [Before (L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12504)

```diff
-       return Jo.sLoy(this.__wbg_ptr) >>> 0
+       return cJ.BpBn(this.__wbg_ptr) >>> 0
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12507` → after: `L12510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12510) · [Before (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12507)

```diff
-       return Jo.qqIG(this.__wbg_ptr) >>> 0
+       return cJ.Nv6l(this.__wbg_ptr) >>> 0
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12510` → after: `L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12513) · [Before (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12510)

```diff
-       Jo.N7zz(this.__wbg_ptr, pp, op, gp, Zp)
+       cJ.tc5K(this.__wbg_ptr, DD, JD, FD, kD)
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12513` → after: `L12516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12516) · [Before (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12513)

```diff
-       Jo.rBUY(this.__wbg_ptr, pp)
+       cJ.s4Tu(this.__wbg_ptr, DD)
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12516` → after: `L12519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12519) · [Before (L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12516)

```diff
-       const op = Uo(pp, Jo.PQwL),
+       const JD = hJ(DD, cJ.x0Xd),
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12518` → after: `L12521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12521) · [Before (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12518)

```diff
-       Jo.OJto(this.__wbg_ptr, op, gp)
+       cJ.io6E(this.__wbg_ptr, JD, FD)
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12521` → after: `L12524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12524) · [Before (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12521)

```diff
-       const zp = Uo(op, Jo.PQwL),
+       const UD = hJ(JD, cJ.x0Xd),
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12523` → after: `L12526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12526) · [Before (L12523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12523)

```diff
-         Dp = io(gp, Jo.PQwL),
+         dD = yJ(FD, cJ.x0Xd),
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12525` → after: `L12528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12528) · [Before (L12525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12525)

```diff
-         Bp = ro(Zp, Jo.PQwL),
+         pD = rJ(kD, cJ.x0Xd),
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12527` → after: `L12530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12530) · [Before (L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12527)

```diff
-         lp = Jo.cdUq(this.__wbg_ptr, pp, zp, Op, Dp, ap, Bp, Ip, Tp);
+         jD = cJ.DRNT(this.__wbg_ptr, DD, UD, xD, dD, uD, pD, zD, sD);
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12531` → after: `L12534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12534) · [Before (L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12531)

```diff
-       const Tp = Uo(pp, Jo.PQwL),
+       const sD = hJ(DD, cJ.x0Xd),
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12533` → after: `L12536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12536) · [Before (L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12533)

```diff
-         Op = io(op, Jo.PQwL),
+         xD = yJ(JD, cJ.x0Xd),
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12535` → after: `L12538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12538) · [Before (L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12535)

```diff
-         ap = ro(gp, Jo.PQwL),
+         uD = rJ(FD, cJ.x0Xd),
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12537` → after: `L12540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12540) · [Before (L12537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12537)

```diff
-         Ip = Uo(Zp, Jo.PQwL),
+         zD = hJ(kD, cJ.x0Xd),
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12539` → after: `L12542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12542) · [Before (L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12539)

```diff
-         bp = Jo.KMYK(this.__wbg_ptr, Tp, zp, Op, Dp, ap, Bp, Ip, lp);
+         tD = cJ.ZTim(this.__wbg_ptr, sD, UD, xD, dD, uD, pD, zD, jD);
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12543` → after: `L12546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12546) · [Before (L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12543)

```diff
-       const op = Uo(pp, Jo.PQwL),
+       const JD = hJ(DD, cJ.x0Xd),
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12545` → after: `L12548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12548) · [Before (L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12545)

```diff
-         Zp = Jo.W0Ef(this.__wbg_ptr, op, gp);
+         kD = cJ.UERs(this.__wbg_ptr, JD, FD);
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12549` → after: `L12552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12552) · [Before (L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12549)

```diff
-       return Jo.frzb(this.__wbg_ptr) >>> 0
+       return cJ.TYvf(this.__wbg_ptr) >>> 0
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12552` → after: `L12555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12555) · [Before (L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12552)

```diff
-       const op = Jo.X8FV(this.__wbg_ptr, pp);
+       const JD = cJ.j12N(this.__wbg_ptr, DD);
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12557` → after: `L12560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12560) · [Before (L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12557)

```diff
-       return Jo.yMCN(this.__wbg_ptr) >>> 0
+       return cJ.sJJ7(this.__wbg_ptr) >>> 0
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12560` → after: `L12563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12563) · [Before (L12560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12560)

```diff
-       const pp = Jo.EVG5(this.__wbg_ptr);
+       const DD = cJ.Pz7f(this.__wbg_ptr);
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12562` → after: `L12565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12565) · [Before (L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12562)

```diff
-       return Jo.hPCa(pp[0], 8 * pp[1], 8), op
+       return cJ.v8Ut(DD[0], 8 * DD[1], 8), JD
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12565` → after: `L12568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12568) · [Before (L12565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12565)

```diff
-       return Jo.BJ41(this.__wbg_ptr) >>> 0
+       return cJ.sksX(this.__wbg_ptr) >>> 0
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12568` → after: `L12571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12571) · [Before (L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12568)

```diff
-       const pp = Jo.HPCL(this.__wbg_ptr);
+       const DD = cJ.MQ0t(this.__wbg_ptr);
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12570` → after: `L12573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12573) · [Before (L12570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12570)

```diff
-       return Jo.hPCa(pp[0], 4 * pp[1], 4), Zp
+       return cJ.v8Ut(DD[0], 4 * DD[1], 4), kD
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12581` → after: `L12584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12584) · [Before (L12581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12581)

```diff
-       Jo.gWRr(pp, 0)
+       cJ.L2AL(DD, 0)
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12584` → after: `L12587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12587) · [Before (L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12584)

```diff
-       const op = io(pp, Jo.PQwL),
+       const JD = yJ(DD, cJ.x0Xd),
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12586` → after: `L12589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12589) · [Before (L12586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12586)

```diff
-         Zp = Jo.z8mx(this.__wbg_ptr, op, gp);
+         kD = cJ.PIq6(this.__wbg_ptr, JD, FD);
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12590` → after: `L12593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12593) · [Before (L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12590)

```diff
-       return Jo.f6dj(this.__wbg_ptr) >>> 0
+       return cJ.GWNR(this.__wbg_ptr) >>> 0
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12593` → after: `L12596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12596) · [Before (L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12593)

```diff
-       return Jo.exoT(this.__wbg_ptr) >>> 0
+       return cJ.l4P8(this.__wbg_ptr) >>> 0
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12596` → after: `L12599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12599) · [Before (L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12596)

```diff
-       const pp = Jo.jr3U();
+       const DD = cJ.G1qK();
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12601` → after: `L12604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12604) · [Before (L12601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12601)

```diff
-       const gp = Jo.MMw3(this.__wbg_ptr, pp.__wbg_ptr, op);
+       const FD = cJ.GeQ3(this.__wbg_ptr, DD.__wbg_ptr, JD);
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12606` → after: `L12609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12609) · [Before (L12606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12606)

```diff
-       const op = io(pp, Jo.PQwL),
+       const JD = yJ(DD, cJ.x0Xd),
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12608` → after: `L12611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12611) · [Before (L12608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12608)

```diff
-       Jo.sMyE(this.__wbg_ptr, op, gp)
+       cJ.ExPP(this.__wbg_ptr, JD, FD)
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12611` → after: `L12614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12614) · [Before (L12611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12611)

```diff
-       const op = io(pp, Jo.PQwL),
+       const JD = yJ(DD, cJ.x0Xd),
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12613` → after: `L12616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12616) · [Before (L12613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12613)

```diff
-       Jo.yWFH(this.__wbg_ptr, op, gp)
+       cJ.oOYy(this.__wbg_ptr, JD, FD)
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12624` → after: `L12627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12627) · [Before (L12624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12624)

```diff
-       Jo.AxKs(pp, 0)
+       cJ.JSwI(DD, 0)
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12627` → after: `L12630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12630) · [Before (L12627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12627)

```diff
-       const gp = Uo(pp, Jo.PQwL),
+       const FD = hJ(DD, cJ.x0Xd),
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12629` → after: `L12632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12632) · [Before (L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12629)

```diff
-       return Jo.ueBE(this.__wbg_ptr, gp, Zp, op) >>> 0
+       return cJ.Tl8g(this.__wbg_ptr, FD, kD, JD) >>> 0
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12633` → after: `L12636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12636) · [Before (L12633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12633)

```diff
-       const Zp = Uo(gp, Jo.PQwL),
+       const kD = hJ(FD, cJ.x0Xd),
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12635` → after: `L12638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12638) · [Before (L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12635)

```diff
-         zp = Jo.QGJV(this.__wbg_ptr, pp.__wbg_ptr, op, Zp, Tp);
+         UD = cJ.GRPa(this.__wbg_ptr, DD.__wbg_ptr, JD, kD, sD);
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12640` → after: `L12643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12643) · [Before (L12640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12640)

```diff
-       return Jo.yYpP(this.__wbg_ptr, pp) >>> 0
+       return cJ.cFcu(this.__wbg_ptr, DD) >>> 0
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12643` → after: `L12646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12646) · [Before (L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12643)

```diff
-       const pp = Jo.u1jY();
+       const DD = cJ.QK6z();
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12648` → after: `L12651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12651) · [Before (L12648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12648)

```diff
-       const gp = Jo.SMeQ(this.__wbg_ptr, pp.__wbg_ptr, op);
+       const FD = cJ.vj22(this.__wbg_ptr, DD.__wbg_ptr, JD);
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12653` → after: `L12656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12656) · [Before (L12653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12653)

```diff
-       const op = Uo(pp, Jo.PQwL),
+       const JD = hJ(DD, cJ.x0Xd),
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12655` → after: `L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12658) · [Before (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12655)

```diff
-       Jo.Ba5D(this.__wbg_ptr, op, gp)
+       cJ.jJ9H(this.__wbg_ptr, JD, FD)
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12658` → after: `L12661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12661) · [Before (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12658)

```diff
-       return Jo.MZSg(this.__wbg_ptr) >>> 0
+       return cJ.nzQW(this.__wbg_ptr) >>> 0
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12661` → after: `L12664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12664) · [Before (L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12661)

```diff
-       return Jo.R8xL(this.__wbg_ptr) >>> 0
+       return cJ.qZhC(this.__wbg_ptr) >>> 0
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12672` → after: `L12675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12675) · [Before (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12672)

```diff
-       Jo.jLXw(pp, 0)
+       cJ.cekv(DD, 0)
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12675` → after: `L12678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12678) · [Before (L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12675)

```diff
-       const op = Jo.xG6W(this.__wbg_ptr, pp);
+       const JD = cJ.Y3hM(this.__wbg_ptr, DD);
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12680` → after: `L12683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12683) · [Before (L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12680)

```diff
-       var Tp = qo(Zp) ? 0 : Vo(Zp, Jo.PQwL, Jo.hJcM),
+       var sD = tJ(kD) ? 0 : GJ(kD, cJ.x0Xd, cJ.mZpd),
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12682` → after: `L12685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12685) · [Before (L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12682)

```diff
-       const Op = Jo.PQi6(this.__wbg_ptr, pp, qo(op) ? Number.MAX_SAFE_INTEGER : op | 0, gp, Tp, zp);
+       const xD = cJ.EVjR(this.__wbg_ptr, DD, tJ(JD) ? Number.MAX_SAFE_INTEGER : JD | 0, FD, sD, UD);
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12687` → after: `L12690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12690) · [Before (L12687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12687)

```diff
-       const op = Vo(pp, Jo.PQwL, Jo.hJcM),
+       const JD = GJ(DD, cJ.x0Xd, cJ.mZpd),
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12689` → after: `L12692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12692) · [Before (L12689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12689)

```diff
-       Jo.VKTH(this.__wbg_ptr, op, gp)
+       cJ.FyBe(this.__wbg_ptr, JD, FD)
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12692` → after: `L12695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12695) · [Before (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12692)

```diff
-       return Jo.xdEp(this.__wbg_ptr)
+       return cJ.A7LA(this.__wbg_ptr)
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12695` → after: `L12698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12698) · [Before (L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12695)

```diff
-       return Jo.YMTC(this.__wbg_ptr, pp) >>> 0
+       return cJ.wL1N(this.__wbg_ptr, DD) >>> 0
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12698` → after: `L12701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12701) · [Before (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12698)

```diff
-       return Jo.OojN(this.__wbg_ptr) >>> 0
+       return cJ.eVWb(this.__wbg_ptr) >>> 0
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12701` → after: `L12704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12704) · [Before (L12701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12701)

```diff
-       return Jo.y5kW(this.__wbg_ptr) >>> 0
+       return cJ.Qhm4(this.__wbg_ptr) >>> 0
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12704` → after: `L12707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12707) · [Before (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12704)

```diff
-       const gp = Jo.sMHO(this.__wbg_ptr, pp, op);
+       const FD = cJ.MzVR(this.__wbg_ptr, DD, JD);
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12708` → after: `L12711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12711) · [Before (L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12708)

```diff
-       return Jo.huvU(this.__wbg_ptr) >>> 0
+       return cJ.rSXb(this.__wbg_ptr) >>> 0
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12711` → after: `L12714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12714) · [Before (L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12711)

```diff
-       return Jo.eH7y(this.__wbg_ptr) >>> 0
+       return cJ.E3un(this.__wbg_ptr) >>> 0
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12714` → after: `L12717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12717) · [Before (L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12714)

```diff
-       return Jo.GgjL(this.__wbg_ptr) >>> 0
+       return cJ.tPek(this.__wbg_ptr) >>> 0
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12717` → after: `L12720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12720) · [Before (L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12717)

```diff
-       const Zp = io(pp, Jo.PQwL),
+       const kD = yJ(DD, cJ.x0Xd),
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12719` → after: `L12722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12722) · [Before (L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12719)

```diff
-         zp = io(op, Jo.PQwL),
+         UD = yJ(JD, cJ.x0Xd),
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12721` → after: `L12724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12724) · [Before (L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12721)

```diff
-         Dp = Jo.IljI(this.__wbg_ptr, Zp, Tp, zp, Op, gp);
+         dD = cJ.p7Km(this.__wbg_ptr, kD, sD, UD, xD, FD);
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12725` → after: `L12728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12728) · [Before (L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12725)

```diff
-       return Jo.jFlN(this.__wbg_ptr) >>> 0
+       return cJ.i9nA(this.__wbg_ptr) >>> 0
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12728` → after: `L12731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12731) · [Before (L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12728)

```diff
-       const zp = Jo.zGPB(this.__wbg_ptr, pp, op, gp, Zp, Tp);
+       const UD = cJ.a3P8(this.__wbg_ptr, DD, JD, FD, kD, sD);
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12733` → after: `L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12736) · [Before (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12733)

```diff
-       const vp = Co(pp, Jo.PQwL),
+       const fD = eJ(DD, cJ.x0Xd),
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12735` → after: `L12738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12738) · [Before (L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12735)

```diff
-         Rp = ro(op, Jo.PQwL),
+         qD = rJ(JD, cJ.x0Xd),
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12737` → after: `L12740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12740) · [Before (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12737)

```diff
-         Ap = io(gp, Jo.PQwL),
+         cD = yJ(FD, cJ.x0Xd),
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12739` → after: `L12742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12742) · [Before (L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12739)

```diff
-         sp = Uo(Zp, Jo.PQwL),
+         ZD = hJ(kD, cJ.x0Xd),
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12741` → after: `L12744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12744) · [Before (L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12741)

```diff
-         Lp = Uo(Tp, Jo.PQwL),
+         bD = hJ(sD, cJ.x0Xd),
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12743` → after: `L12746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12746) · [Before (L12743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12743)

```diff
-         Mp = io(zp, Jo.PQwL),
+         iD = yJ(UD, cJ.x0Xd),
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12745` → after: `L12748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12748) · [Before (L12745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12745)

```diff
-         Xp = io(Op, Jo.PQwL),
+         KD = yJ(xD, cJ.x0Xd),
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12747` → after: `L12750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12750) · [Before (L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12747)

```diff
-         Wp = ro(Dp, Jo.PQwL),
+         YD = rJ(dD, cJ.x0Xd),
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12749` → after: `L12752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12752) · [Before (L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12749)

```diff
-         Gp = ro(ap, Jo.PQwL),
+         ND = rJ(uD, cJ.x0Xd),
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12751` → after: `L12754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12754) · [Before (L12751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12751)

```diff
-         Pp = Uo(Bp, Jo.PQwL),
+         RD = hJ(pD, cJ.x0Xd),
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12753` → after: `L12756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12756) · [Before (L12753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12753)

```diff
-       var Yp = qo(Ip) ? 0 : Co(Ip, Jo.PQwL),
+       var oD = tJ(zD) ? 0 : eJ(zD, cJ.x0Xd),
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12755` → after: `L12758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12758) · [Before (L12755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12755)

```diff
-       const Qp = io(lp, Jo.PQwL),
+       const vD = yJ(jD, cJ.x0Xd),
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12757` → after: `L12760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12760) · [Before (L12757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12757)

```diff
-         tp = Uo(bp, Jo.PQwL),
+         OD = hJ(tD, cJ.x0Xd),
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12759` → after: `L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12762) · [Before (L12759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12759)

```diff
-       var fp = qo(jp) ? 0 : Uo(jp, Jo.PQwL),
+       var XD = tJ(eD) ? 0 : hJ(eD, cJ.x0Xd),
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12761` → after: `L12764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12764) · [Before (L12761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12761)

```diff
-         Np = qo(qp) ? 0 : Uo(qp, Jo.PQwL),
+         WD = tJ(yD) ? 0 : hJ(yD, cJ.x0Xd),
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12763` → after: `L12766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12766) · [Before (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12763)

```diff
-       const oo = ro(Cp, Jo.PQwL),
+       const DJ = rJ(hD, cJ.x0Xd),
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12765` → after: `L12768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12768) · [Before (L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12765)

```diff
-         Zo = Jo.pMD0(vp, Sp, Rp, Fp, Ap, yp, sp, Jp, Lp, kp, Mp, np, Xp, mp, Wp, cp, Gp, wp, Pp, Hp, Yp, xp, Qp, Ep, tp, ep, fp, Kp, Np, po, oo, go, ip, Up, rp, dp, Vp);
+         FJ = cJ.sW3o(fD, nD, qD, ID, cD, CD, ZD, VD, bD, TD, iD, mD, KD, ED, YD, MD, ND, aD, RD, HD, oD, gD, vD, PD, OD, QD, XD, wD, WD, AD, DJ, JJ, rD, GD, BD, LD, SD);
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12770` → after: `L12773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12773) · [Before (L12770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12770)

```diff
-       const gp = io(pp, Jo.PQwL),
+       const FD = yJ(DD, cJ.x0Xd),
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12772` → after: `L12775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12775) · [Before (L12772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12772)

```diff
-         Tp = Jo.anzP(this.__wbg_ptr, gp, Zp, op);
+         sD = cJ.QsWS(this.__wbg_ptr, FD, kD, JD);
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12775` → after: `L12778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12778) · [Before (L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12775)

```diff
-       return Jo.hPCa(Tp[0], 1 * Tp[1], 1), zp
+       return cJ.v8Ut(sD[0], 1 * sD[1], 1), UD
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12778` → after: `L12781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12781) · [Before (L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12778)

```diff
-       Jo.H1YG(this.__wbg_ptr, qo(pp) ? 16777215 : pp)
+       cJ.nGok(this.__wbg_ptr, tJ(DD) ? 16777215 : DD)
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12781` → after: `L12784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12784) · [Before (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12781)

```diff
-       return Jo.KkGn(this.__wbg_ptr, pp) >>> 0
+       return cJ.yDW0(this.__wbg_ptr, DD) >>> 0
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12784` → after: `L12787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12787) · [Before (L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12784)

```diff
-       return Jo.uk5y(this.__wbg_ptr) >>> 0
+       return cJ.au8S(this.__wbg_ptr) >>> 0
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12787` → after: `L12790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12790) · [Before (L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12787)

```diff
-       const pp = Jo.DfiX(this.__wbg_ptr);
+       const DD = cJ.BfyS(this.__wbg_ptr);
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12792` → after: `L12795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12795) · [Before (L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12792)

```diff
-       return Jo.N6YF(this.__wbg_ptr) >>> 0
+       return cJ.t3Zd(this.__wbg_ptr) >>> 0
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12795` → after: `L12798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12798) · [Before (L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12795)

```diff
-       return Jo.WRPy(this.__wbg_ptr) >>> 0
+       return cJ.tIX7(this.__wbg_ptr) >>> 0
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12806` → after: `L12809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12809) · [Before (L12806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12806)

```diff
-       Jo.jtqE(pp, 0)
+       cJ.yJ6Z(DD, 0)
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12809` → after: `L12812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12812) · [Before (L12809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12809)

```diff
-       var Tp = qo(Zp) ? 0 : Vo(Zp, Jo.PQwL, Jo.hJcM),
+       var sD = tJ(kD) ? 0 : GJ(kD, cJ.x0Xd, cJ.mZpd),
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12811` → after: `L12814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12814) · [Before (L12811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12811)

```diff
-       const Op = Jo.OJ56(this.__wbg_ptr, pp, qo(op) ? Number.MAX_SAFE_INTEGER : op | 0, gp, Tp, zp);
+       const xD = cJ.Bj53(this.__wbg_ptr, DD, tJ(JD) ? Number.MAX_SAFE_INTEGER : JD | 0, FD, sD, UD);
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12816` → after: `L12819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12819) · [Before (L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12816)

```diff
-       const op = Vo(pp, Jo.PQwL, Jo.hJcM),
+       const JD = GJ(DD, cJ.x0Xd, cJ.mZpd),
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12818` → after: `L12821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12821) · [Before (L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12818)

```diff
-       Jo.qTKA(this.__wbg_ptr, op, gp)
+       cJ.eew3(this.__wbg_ptr, JD, FD)
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12821` → after: `L12824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12824) · [Before (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12821)

```diff
-       return Jo.FROE(this.__wbg_ptr) >>> 0
+       return cJ.tu9C(this.__wbg_ptr) >>> 0
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12824` → after: `L12827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12827) · [Before (L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12824)

```diff
-       return Jo.d0Sj(this.__wbg_ptr) >>> 0
+       return cJ.cVWz(this.__wbg_ptr) >>> 0
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12827` → after: `L12830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12830) · [Before (L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12827)

```diff
-       const op = Jo.ezJT(this.__wbg_ptr, pp);
+       const JD = cJ.PrNb(this.__wbg_ptr, DD);
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12832` → after: `L12835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12835) · [Before (L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12832)

```diff
-       const Op = Co(pp, Jo.PQwL),
+       const xD = eJ(DD, cJ.x0Xd),
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12834` → after: `L12837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12837) · [Before (L12834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12834)

```diff
-         ap = ro(op, Jo.PQwL),
+         uD = rJ(JD, cJ.x0Xd),
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12836` → after: `L12839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12839) · [Before (L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12836)

```diff
-         Ip = io(gp, Jo.PQwL),
+         zD = yJ(FD, cJ.x0Xd),
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12838` → after: `L12841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12841) · [Before (L12838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12838)

```diff
-         bp = Uo(Zp, Jo.PQwL),
+         tD = hJ(kD, cJ.x0Xd),
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12840` → after: `L12843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12843) · [Before (L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12840)

```diff
-         qp = Jo.XhUy(Op, Dp, ap, Bp, Ip, lp, bp, jp, Tp, zp);
+         yD = cJ.lQRg(xD, dD, uD, pD, zD, jD, tD, eD, sD, UD);
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12845` → after: `L12848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12848) · [Before (L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12845)

```diff
-       return Jo.DCrG(this.__wbg_ptr) >>> 0
+       return cJ.cEJa(this.__wbg_ptr) >>> 0
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12848` → after: `L12851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12851) · [Before (L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12848)

```diff
-       const pp = Jo.tV6p(this.__wbg_ptr);
+       const DD = cJ.nSqk(this.__wbg_ptr);
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12853` → after: `L12856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12856) · [Before (L12853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12853)

```diff
-       return Jo.Hllv(this.__wbg_ptr) >>> 0
+       return cJ.rnjB(this.__wbg_ptr) >>> 0
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12858` → after: `L12861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12861) · [Before (L12858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12858)

```diff
-     const pp = Jo.bGHS();
+     const DD = cJ.r1IL();
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12860` → after: `L12863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12863) · [Before (L12860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12860)

```diff
-     return Jo.hPCa(pp[0], 4 * pp[1], 4), op
+     return cJ.v8Ut(DD[0], 4 * DD[1], 4), JD
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12866` → after: `L12869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12869) · [Before (L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12866)

```diff
-       const Tp = Co(pp, Jo.PQwL),
+       const sD = eJ(DD, cJ.x0Xd),
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12868` → after: `L12871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12871) · [Before (L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12868)

```diff
-         Op = Vo(op, Jo.PQwL, Jo.hJcM),
+         xD = GJ(JD, cJ.x0Xd, cJ.mZpd),
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12870` → after: `L12873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12873) · [Before (L12870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12870)

```diff
-         ap = Jo.ZZz3(Tp, zp, Op, Dp);
+         uD = cJ.UTMy(sD, UD, xD, dD);
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12873` → after: `L12876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12876) · [Before (L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12873)

```diff
-       Jo.hPCa(gp, Zp, 1)
+       cJ.v8Ut(FD, kD, 1)
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12878` → after: `L12881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12881) · [Before (L12878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12878)

```diff
-     const pp = Jo.naSK();
+     const DD = cJ.CoEu();
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12880` → after: `L12883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12883) · [Before (L12880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12880)

```diff
-     return Jo.hPCa(pp[0], 4 * pp[1], 4), op
+     return cJ.v8Ut(DD[0], 4 * DD[1], 4), JD
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12884` → after: `L12887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12887) · [Before (L12884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12884)

```diff
-     return 0 !== Jo.YDvW(pp)
+     return 0 !== cJ.XVHe(DD)
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12888` → after: `L12891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12891) · [Before (L12888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12888)

```diff
-     const gp = Vo(pp, Jo.PQwL, Jo.hJcM),
+     const FD = GJ(DD, cJ.x0Xd, cJ.mZpd),
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12890` → after: `L12893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12893) · [Before (L12890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12890)

```diff
-       Tp = Jo.s55g(gp, Zp, op);
+       sD = cJ.Gll9(FD, kD, JD);
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12895` → after: `L12898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12898) · [Before (L12895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12895)

```diff
-     Jo.Fb7U()
+     cJ.dvIa()
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12899` → after: `L12902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12902) · [Before (L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12899)

```diff
-     return Jo.uCMi() >>> 0
+     return cJ.fCeA() >>> 0
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12903` → after: `L12906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12906) · [Before (L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12903)

```diff
-     return 0 !== Jo.As1C(pp)
+     return 0 !== cJ.S5W7(DD)
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12907` → after: `L12910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12910) · [Before (L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12907)

```diff
-     return 0 !== Jo.jeTx(pp)
+     return 0 !== cJ.PW2g(DD)
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12911` → after: `L12914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12914) · [Before (L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12911)

```diff
-     Jo.oZuy(pp)
+     cJ.TQb7(DD)
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12915` → after: `L12918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12918) · [Before (L12915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12915)

```diff
-     return Jo.Kq4z() >>> 0
+     return cJ.yJty() >>> 0
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12919` → after: `L12922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R12922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L12922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12922) · [Before (L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L12919)

```diff
-     return Jo.Vjbc() >>> 0
+     return cJ.YSn1() >>> 0
```
