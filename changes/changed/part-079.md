# Changed — Bundle Modifications Report (Part 079 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `79 / 85` (**251** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 078](part-078.md) · [Part 080 →](part-080.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (748 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 215. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8492-L8511` → after: `L6609-L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6609-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6609-L6618) · [Before (L8492-L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8492-L8511)

```diff
-         let yH = null;
-         class EH {
-           constructor(mm, Hm, Um, xm, Am, Dm, Bm, Pm) {
-             this.biomeSelector = mm, this.noWaterHeightmapGenerator = Hm, this.needOutsideWaterBodyDist = Dm, this.IH = Pm, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
-               width: 23,
-               atFlux: 800
-             }, this.lakeSettings = {
-               minRadius: 15,
-               maxRadius: 60,
-               maxRadiusAtFlux: 1700,
-               noLakeFluxCutoff: 50
-             }, this.widthOffset = 2, this.seed = void 0, this.lakeRadiusNoiseModifier = void 0, this.lakeRadiusNoiseAmplitude = void 0, this.lastReadInfo = {
-               cellX: NaN,
-               cellZ: NaN,
-               info: null
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, yH || (yH = new hm.e("water cells", Bm ? 800 : 60, 6e4)), this.waterBodyInfos = yH.partition();
- ... (4 more removed lines; see GitHub link above)
+         const Vm = {
+             platformStone: bm("platformStone", {
+               x: 41,
+               y: 14,
+               z: 41
+             }, [{
+               chunkX: 0,
+               chunkY: 0,
+               chunkZ: 0,
+               rle: (0, Fm.b)("EAABgQEHHAGBARcAAR8HAAEf1wcAAYEBBxwBgQEXAAGBAQIcASIDHAEiAYEBFwABHwcAAR+1BwADgQEHHAOBARMAA4EBBxwDgQETAAGIAQKBAQEcAiICHAIiA4EBEwABiAECgQEHAAOBARMAA4EBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAMdBwABHAIdFQABHQcAAh3KBQANgQEHHAiBAQQAAYgBAR0BiAEKgQEHHAiBAQ … [truncated]
```

#### 216. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8513-L8525` → after: `L6620-L6666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6620-L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6620-L6666) · [Before (L8513-L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8513-L8525)

```diff
-               amplitude: 4,
-               frequency: .04
-             }], `${Um}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, dm.E)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new rH(mm, Hm, this, this.lakeRadiusNoiseModifier, Um, xm, Dm, Bm)
-           }
-           getInfoNeededForWaterGen(mm, Hm) {
-             let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             if (!this.IH) return WH(this.needOutsideWaterBodyDist);
-             const dm = this.getHydrologyWaterGenInfo(mm, Hm);
-             if (!Um) return dm;
-             const xm = this.scatteredLakes.getWaterGenInfo(mm, Hm, this.needOutsideWaterBodyDist);
-             return null === xm || VH(dm) <= VH(xm) ? dm : xm
-           }
-           columnMayHaveScatteredLakes(mm, Hm, Um) {
+               chunkX: 0,
+               chunkY: 0,
+               chunkZ: 1,
+               rle: (0, Fm.b)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHA … [truncated]
+             }, {
+               chunkX: 1,
+               chunkY: 0,
+               chunkZ: 0,
+               rle: (0, Fm.b)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAw … [truncated]
+             }, {
+               chunkX: 1,
+               chunkY: 0,
+               chunkZ: 1,
+               rle: (0, Fm.b)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAd … [truncated]
+             }]),
+             smp2SpawnHub: bm("smp2SpawnHub", {
+ ... (31 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8527` → after: `L6668-L6671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6668-L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6668-L6671) · [Before (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8527)

```diff
-                 biome: dm
+                 Dx: Xm,
+                 x: Om,
+                 y: nm,
+                 z: gm
```

#### 218. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8529-L8562` → after: `L6673-L6675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6673-L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6673-L6675) · [Before (L8529-L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8529-L8562)

```diff
-               of mm)
-               if (dm.hasScatteredLakes) return !0;
-             return this.biomeSelector.regionMayHaveScatteredLakes(Hm, Um)
-           }
-           getDistToScatteredLakeEdge(mm, Hm, Um) {
-             const dm = this.scatteredLakes.getWaterGenInfo(mm, Hm, Um);
-             return null === dm ? 1e4 : VH(dm)
-           }
-           getHydrologyWaterGenInfo(mm, Hm) {
-             const Um = [mm, Hm],
-               xm = this.getWaterInfo(mm, Hm, !0);
-             let Am = 1e4,
-               Dm = 0,
-               Bm = 0,
-               Pm = 0,
-               Lm = 0,
- ... (18 more removed lines; see GitHub link above)
+               of mm) {
+               const mm = Vm[Xm];
+               if (void 0 === mm) throw new Error(`Fixed-point prefab "${Xm}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
```

#### 219. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8564-L8610` → after: `L6677-L6690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6677-L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6677-L6690) · [Before (L8564-L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8564-L8610)

```diff
-                 EB: mm,
-                 fracAlong: Hm,
-                 lineSegmentLength: am
-               } = (0, dm.A)(Um, bm.origin, xm.origin), km = Math.floor(mm);
-               let Rm = bm.incomingFlux;
-               Rm += Hm * bm.selfFlux;
-               const lm = Math.min(1, Rm / this.maxRiverSettings.atFlux),
-                 Im = Math.max(1, Math.ceil(lm * this.maxRiverSettings.width)),
-                 Nm = km - Im / 2;
-               if (Nm < Am)
-                 if (Am = Nm, Dm = km, Pm = lm, Bm = Im, Fm = bm.originNoWaterHeight + -3, xm.lakeInfo.hasLake) {
-                   hm = xm.lakeInfo.lakeWaterHeight;
-                   const mm = am - xm.lakeInfo.lakeRadius,
-                     Um = am * Hm;
-                   Lm = Math.min(1, Um / mm)
-                 } else hm = xm.originNoWaterHeight + -3, Lm = Hm
- ... (31 more removed lines; see GitHub link above)
+                 dimensions: Ym
+               } = mm, cm = Ym.x, Km = Ym.y, ym = Ym.z, em = Om - (cm >> 1), Fm = gm - (ym >> 1), bm = em + cm - 1, Dm = Fm + ym - 1, um = {
+                 schematic: mm,
+                 bottomLeftX: em,
+                 bottomLeftZ: Fm,
+                 floorY: nm,
+                 ceilingY: nm + Km - 1,
+                 topRightX: bm,
+                 topRightZ: Dm
+               }, Pm = em - am, tm = bm + am, Jm = Fm - am, Am = Dm + am, Zm = Math.floor(Pm / xm) * xm, km = Math.floor(Jm / xm) * xm;
+               for (let am = Zm; am <= tm; am += xm)
+                 for (let mm = km; mm <= Am; mm += xm) {
+                   const xm = this.getKeyForChunk(am, mm);
+                   Qm[xm] ??= [], Qm[xm].push(um)
```

#### 220. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8614` → after: `L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6693) · [Before (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8614)

```diff
-             return WH(this.needOutsideWaterBodyDist)
+             this.chunkToFixedPointPrefabs = Qm
```

#### 221. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8616-L8622` → after: `L6695-L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6695-L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6695-L6709) · [Before (L8616-L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8616-L8622)

```diff
-           getWaterInfo(mm, Hm, Um) {
-             const dm = Math.floor(mm / this.gridSize),
-               xm = Math.floor(Hm / this.gridSize),
-               Am = this.getCellInfo(dm, xm);
-             if (Am.uphills || this.fillInUphillInfo(dm, xm, Am), Am.downhill || Am.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(Am), Am.lakeInfo.lakeCreationHasBeenAttempted = !0), Um && Am.downhill) {
-               const mm = this.getWaterInfo(Am.downhill.origin[0], Am.downhill.origin[1], !1);
-               Am.downhill.lakeInfo = mm.lakeInfo
+           fixedPointPrefabsForChunk(mm, xm) {
+             var Qm;
+             return null !== (Qm = this.chunkToFixedPointPrefabs[this.getKeyForChunk(mm, xm)]) && void 0 !== Qm ? Qm : Dm
+           }
+           getFixedPointPrefabInfoForChunk(mm, xm) {
+             const Qm = this.getKeyForChunk(mm, xm),
+               Om = this.chunkToFixedPointPrefabs[Qm];
+             if (void 0 === Om) return {
+               fixedPointPrefabsForChunk: Dm,
+               nearestFixedPrefabInfoForChunk: null
+             };
+             const nm = new Pm(Om);
+             return {
+               fixedPointPrefabsForChunk: Om,
+               nearestFixedPrefabInfoForChunk: Xm.r.create(this.vy, [mm, xm], am.f.NumFields, nm)
```

#### 222. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8626-L8642` → after: `L6712-L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6712-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6712-L6719) · [Before (L8626-L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8626-L8642)

```diff
-           getCellInfo(mm, Hm) {
-             if (mm === this.lastReadInfo.cellX && Hm === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
-             const Um = this.waterBodyInfos.get(mm, Hm);
-             if (!(0, Pm.L)(Um)) return this.lastReadInfo.cellX = mm, this.lastReadInfo.cellZ = Hm, this.lastReadInfo.info = Um, Um;
-             const dm = this.getCellOrigin(mm, Hm),
-               xm = this.biomeSelector.generate(dm[0], dm[1]),
-               Am = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(dm[0], dm[1], xm),
-               Dm = {
-                 origin: dm,
-                 originNoWaterHeight: Am,
-                 downhill: this.getDownhillFromCell(mm, Hm, Am),
-                 uphills: null,
-                 incomingFlux: null,
-                 selfFlux: this.getRainfall(dm[0], dm[1]),
-                 lakeInfo: new gH
-               };
- ... (1 more removed lines; see GitHub link above)
+           static smoothHeightmapForFixedPointPrefab(mm, xm, Qm, Xm) {
+             if (null === Xm) return null;
+             const Om = Xm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab);
+             if (Om > tm) return null;
+             let nm = Om / tm;
+             nm *= nm;
+             const gm = Xm.getOrGenerate(mm, xm, am.f.HeightOfNearestFixedPrefab);
+             return Math.floor(Qm * nm + (1 - nm) * gm)
```

#### 223. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8644-L8646` → after: `L6721-L6945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6721-L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6721-L6945) · [Before (L8644-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8644-L8646)

```diff
-           fillInUphillInfo(mm, Hm, Um) {
-             const dm = this.getUphillsFromCell(mm, Hm);
-             let xm = 0;
+           static isNearFixedPointPrefab(mm, xm, Qm) {
+             if (null === Qm) return !1;
+             return Qm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab) <= tm
+           }
+           static isWithinFixedPointPrefab(mm, xm, Qm) {
+             if (null === Qm) return !1;
+             return 0 === Qm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab)
+           }
+           static getBlockFromFixedPointPrefab(mm, xm, Qm, am, Xm) {
+             const {
+               bottomLeftX: Om,
+               bottomLeftZ: nm,
+               floorY: gm,
+               ceilingY: Ym,
+               topRightX: cm,
+               topRightZ: Km
+ ... (209 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8648-L8669` → after: `L6947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6947) · [Before (L8648-L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8648-L8669)

```diff
-                 incomingFlux: Am,
-                 selfFlux: Dm
-               }
-               of dm) xm += Am + Dm;
-             Um.uphills = dm, Um.incomingFlux = xm
-           }
-           getUphillsFromCell(mm, Hm) {
-             const Um = [];
-             for (let Am = -1; Am <= 1; Am++)
-               for (let Dm = -1; Dm <= 1; Dm++) {
-                 var dm, xm;
-                 const Bm = mm + Am,
-                   Pm = Hm + Dm,
-                   Lm = Math.abs(Am) + Math.abs(Dm);
-                 if (2 === Lm || 0 === Lm) continue;
-                 const Fm = this.getCellInfo(Bm, Pm);
- ... (6 more removed lines; see GitHub link above)
+                 patchRadius: Xm
```

#### 225. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8671-L8691` → after: `L6949-L6952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6949-L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6949-L6952) · [Before (L8671-L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8671-L8691)

```diff
-             return Um
-           }
-           getDownhillFromCell(mm, Hm, Um) {
-             const dm = {
-               cell: [0, 0],
-               origin: null,
-               originNoWaterHeight: 0,
-               lakeInfo: new gH
-             };
-             let xm = -1;
-             for (let Am = -1; Am <= 1; Am++)
-               for (let Dm = -1; Dm <= 1; Dm++) {
-                 const Bm = mm + Am,
-                   Pm = Hm + Dm,
-                   Lm = Math.abs(Am) + Math.abs(Dm);
-                 if (2 === Lm || 0 === Lm) continue;
- ... (5 more removed lines; see GitHub link above)
+               of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, Xm);
+             this.totalFlowerPatchChance = 0;
+             for (const {
+                 patchChance: Xm
```

#### 226. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8693-L8826` → after: `L6954-L6955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6954-L6955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6954-L6955) · [Before (L8693-L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8693-L8826)

```diff
-             return -1 !== xm ? dm : null
-           }
-           getCellOrigin(mm, Hm) {
-             const Um = mm * this.gridSize + this.gridSize / 2,
-               dm = Hm * this.gridSize + this.gridSize / 2,
-               xm = new Lm.i(`${mm}${Hm}${this.seed}riverCell`);
-             return [Um + Math.floor(xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), dm + Math.floor(xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
-           }
-           fillInLakeInfo(mm) {
-             const Hm = mm.lakeInfo,
-               Um = mm.incomingFlux + mm.selfFlux;
-             if (Um < this.lakeSettings.noLakeFluxCutoff) return;
-             Hm.hasLake = !0;
-             const dm = Um / this.lakeSettings.maxRadiusAtFlux,
-               xm = this.lakeSettings.minRadius + Math.ceil(dm * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
-             Hm.lakeRadius = xm, Hm.lakeWaterHeight = Math.floor(mm.originNoWaterHeight - 7);
- ... (118 more removed lines; see GitHub link above)
+               of this.flowerInfos) this.totalFlowerPatchChance += Xm;
+             this.doFlowerGen = null !== Vm.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new Xm.d("flwrPtch", Vm.flowerPatchDistApart, !1, !0, Qm, 4, xm)), this.grassId = mm.Grass.id, this.tallGrassId = mm["Tall Grass"].id, this.tallGrassTopId = mm["Tall G … [truncated]
```

#### 227. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8828-L8873` → after: `L6957-L7014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6957-L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6957-L7014) · [Before (L8828-L8873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8828-L8873)

```diff
-           const sm = [],
-             pm = [],
-             Mm = mm => {
-               let Hm = sm.indexOf(mm);
-               if (-1 === Hm) {
-                 const Um = "object" === typeof mm && null !== mm ? function(mm) {
-                   const Hm = [(0, HH.d)(mm.dimensionX), (0, HH.d)(mm.dimensionY), (0, HH.d)(mm.dimensionZ)],
-                     Um = (0, HH.d)(mm.groundingRadius),
-                     dm = (0, HH.d)(mm.yOffset),
-                     xm = (0, HH.d)(mm.clearingRadiusSquared);
-                   if (Hm.includes(null) || null === Um || null === dm || null === xm) return null;
-                   const Am = "centre" === mm.groundingPoints,
-                     Dm = [];
-                   if (!Am) {
-                     if (!Array.isArray(mm.groundingPoints)) return null;
-                     for (const Hm of mm.groundingPoints) {
- ... (30 more removed lines; see GitHub link above)
+           addBiomeFloraToColumn(mm, xm, Qm, Xm, Om, nm, gm) {
+             if (gm + 3 >= Om && gm + 1 < Om + this.vy) {
+               const Ym = this.columnRandom;
+               Ym.reseed(`${Xm}${nm}${this.seed}flora`);
+               const cm = Ym.next();
+               if (cm < this.grassChance) {
+                 const am = gm + 1 - Om;
+                 0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.grassId)
+               } else {
+                 if (cm < this.grassChance + this.tallGrassChance) {
+                   {
+                     const am = gm + 1 - Om;
+                     0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.tallGrassId)
+                   } {
+                     const am = gm + 2 - Om;
+                     0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.tallGrassTopId)
+ ... (42 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8923-L8954` → after: `L7018-L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7018-L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7018-L7032) · [Before (L8923-L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8923-L8954)

```diff
-               return dm
-             }(hm);
-           null === Xm && (Km = !1);
-           const tm = [];
-           for (const {
-               biome: xm
-             }
-             of Dm.JH) {
-             const Hm = (0, QH.e)(xm);
-             if (xm.getRandomPrefab !== eH.j.prototype.getRandomPrefab || xm.hasPrefabs !== eH.j.prototype.hasPrefabs || !Hm && xm.allowsPrefab !== eH.j.prototype.allowsPrefab) return null;
-             let Um = null;
-             if (xm.canPlaceSurfacePrefab !== eH.j.prototype.canPlaceSurfacePrefab) {
-               const Hm = xm;
-               if (Um = (0, HH.d)(Hm.maxPrefabDistFromLakeEdge), !(xm instanceof eH.H) || xm.canPlaceSurfacePrefab !== eH.H.prototype.canPlaceSurfacePrefab || Hm.worldGenerator !== mm || null === Um) return null
-             }
-             const dm = xm.prefabDataPerType,
- ... (16 more removed lines; see GitHub link above)
+               if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && gm + 1 >= Om) {
+                 const cm = this.flowerPatchPointGen.getClosestPoint(Xm, nm),
+                   Km = (0, am.C)(cm, Xm, nm);
+                 if (Km < this.maxPatchRadius) {
+                   const am = this.flowerPatchRandom;
+                   am.reseed(`${cm[0]}${cm[1]}${this.seed}flowerpatch`);
+                   const ym = Math.floor(am.next() * this.totalFlowerPatchChance);
+                   let em = 0,
+                     Fm = 0;
+                   for (; em <= ym;) em += this.flowerInfos[Fm].patchChance, Fm++;
+                   const bm = this.flowerInfos[Fm - 1];
+                   if (Km < bm.patchRadius && Ym.next() < bm.insidePatchSpawnChance) {
+                     const am = bm.flower;
+                     mm.set(Xm - xm, gm + 1 - Om, nm - Qm, this.blockMetadata[am].id)
+                   }
```

#### 229. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9093-L9158` → after: `L7036-L7060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7036-L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7036-L7060) · [Before (L9093-L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9093-L9158)

```diff
-             Bm.push({
-               numItems: mm,
-               EB: Um.spec,
-               items: dm
-             })
-           }
-           return {
-             categories: Bm,
-             enchantProbability: Am,
-             tier: HU(xm),
-             enchantments: Dm
-           }
-         }
- 
-         function AU() {
-           const mm = FU();
- ... (50 more removed lines; see GitHub link above)
+             if (0 !== this.cactusChance) {
+               const am = this.cactusRandom;
+               am.reseed(`${Xm}${nm}${this.seed}cactus`);
+               const Ym = am.next();
+               if (Ym < this.cactusChance) {
+                 const cm = Math.floor(am.next() * (this.maxCactusHeight - 1)) + 1,
+                   Km = Math.min(gm + cm + 1, Om + this.vy),
+                   ym = Ym < this.cactusChance * (2 / 3);
+                 for (let am = Math.max(gm + 1, Om); am < Km; am++) mm.set(Xm - xm, am - Om, nm - Qm, ym ? this.fatCactusId : this.cactusId)
+               }
+             }
+           }
+         }
+       },
+       66686: (mm, xm, Qm) => {
+         Qm.d(xm, {
+ ... (9 more added lines; see GitHub link above)
```

#### 230. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9160-L9161` → after: `L7062-L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7062-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7062-L7069) · [Before (L9160-L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9160-L9161)

```diff
-         function FU() {
-           return PU
+         function Ym(mm) {
+           return new am.g([{
+             amplitude: 11,
+             frequency: 1 / 4e3
+           }, {
+             amplitude: 4,
+             frequency: .001
+           }], `${mm}GlobalHeightmapOffset`)
```

#### 231. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9169` → after: `L7073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7073) · [Before (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9169)

```diff
-             this.mobType = mm
+             this.globalHeightmap = mm
```

#### 232. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9171-L9178` → after: `L7075-L7081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7075-L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7075-L7081) · [Before (L9171-L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9171-L9178)

```diff
-           sample(mm) {
-             const Hm = `${hU.sample(mm)} ${this.mobType}`;
-             return {
-               customDisplayName: Hm,
-               customAttributes: {
-                 mobSettings: {
-                   name: Hm
-                 }
+           getNoWaterHeightmapVal(mm, xm, Qm) {
+             const am = mm,
+               Xm = xm;
+             let Om = 0;
+             for (const {
+                 biome: gm,
+                 weight: Ym
```

#### 233. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9180` → after: `L7083-L7085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7083-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7083-L7085) · [Before (L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9180)

```diff
-             }
+               of Qm) Om += gm.getHeightmapVal(am, Xm) * Ym;
+             const nm = this.globalHeightmap.getOctaves(am, Xm);
+             return Math.floor(Om) + Math.floor(nm)
```

#### 234. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9184-L9209` → after: `L7089-L7090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7089-L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7089-L7090) · [Before (L9184-L9209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9184-L9209)

```diff
-           constructor(mm) {
-             this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
-             const Hm = [];
-             for (const dm of mm.itemCategories) {
-               const mm = new Lm.m(dm.minItems, dm.maxItems + 1),
-                 xm = [];
-               for (const Hm of dm.items) {
-                 var Um;
-                 const mm = Hm.amount ? new Lm.m(Hm.amount.min, Hm.amount.max + 1) : null,
-                   dm = null !== (Um = Hm.itemAttributesDistribution) && void 0 !== Um ? Um : null;
-                 xm.push({
-                   weight: Hm.frequency,
-                   value: {
-                     name: Hm.name,
-                     amountDistribution: mm,
-                     attributesDistribution: dm
- ... (10 more removed lines; see GitHub link above)
+           constructor(mm, xm, Qm, am, Xm, Om) {
+             this.closestBiomesForChunk = mm, this.nearestFixedPrefabInfoForChunk = xm, this.noWaterHeightmapGenerator = Qm, this.heightmapPerturb = am, this.waterBodyGenerator = Xm, this.caveFree = Om
```

#### 235. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9211-L9233` → after: `L7092-L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7092-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7092-L7135) · [Before (L9211-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9211-L9233)

```diff
-           sample(mm, Hm) {
-             const Um = Array(Pm.i).fill(null);
-             let dm = 0;
-             for (const Pm of this.itemCategoryDistributions) {
-               const Lm = Pm.numItemsDistribution.sample(mm);
-               for (let bm = 0; bm < Lm; bm++, dm++) {
-                 var xm, Am, Dm, Bm, Fm, hm;
-                 const Lm = Pm.itemDistribution.sample(mm),
-                   bm = Lm.name,
-                   am = null !== (xm = null === (Am = Lm.amountDistribution) || void 0 === Am ? void 0 : Am.sample(mm)) && void 0 !== xm ? xm : null,
-                   km = null !== (Dm = null === (Bm = Lm.attributesDistribution) || void 0 === Bm ? void 0 : Bm.sample(mm)) && void 0 !== Dm ? Dm : {},
-                   Rm = null !== (Fm = this.getEnchantmentAttributesForItem(mm, Hm, bm)) && void 0 !== Fm ? Fm : {};
-                 Um[dm] = {
-                   name: bm,
-                   amount: am,
-                   attributes: {
- ... (7 more removed lines; see GitHub link above)
+           generateAndSet(mm, xm, Qm) {
+             const am = this.closestBiomesForChunk.getOrGenerate(mm, xm),
+               Xm = Math.floor(this.heightmapPerturb.getOctaves(mm, xm)),
+               nm = Math.floor(this.heightmapPerturb.getOctaves(mm + 200, xm + 778)),
+               gm = this.waterBodyGenerator.columnMayHaveScatteredLakes(am, mm, xm),
+               Ym = this.getWithWaterHeightmapVal(mm + Xm, xm + nm, am, gm);
+             let {
+               groundHeight: cm,
+               waterHeight: Km,
+               cavesAllowedBelowY: ym,
+               isLake: em
+             } = Ym;
+             const Fm = am[0].biome.carveGround(mm, xm, cm);
+             null !== Fm && (cm = Fm, Km = Om.m, ym = Fm - Om.f, em = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(mm, xm, Xm, nm, Qm, cm, Km, ym, em)
+           }
+           getWithWaterHeightmapVal(mm, xm, Qm, am) {
+ ... (28 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9238-L9241` → after: `L7146-L7151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7146-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7146-L7151) · [Before (L9238-L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9238-L9241)

```diff
-           getEnchantmentAttributesForItem(mm, Hm, Um) {
-             if (!this.shouldEnchantDistribution.sample(mm)) return null;
-             const dm = PU.getPossibleEnchantmentsForItem(Um);
-             return 0 === dm.length ? null : PU.chooseRandomEnchantmentAttributes(mm, this.enchantmentTier, dm, Hm())
+           setHeightmapValuesWithFixedPrefabSmoothing(mm, xm, Qm, am, gm, Ym, cm, Km, ym) {
+             const em = nm.c.smoothHeightmapForFixedPointPrefab(Math.round(mm + Qm / 4), Math.round(xm + am / 4), Ym, this.nearestFixedPrefabInfoForChunk);
+             null !== em && cm > (Ym = em) && (cm = Om.m, ym = 0), gm.set(mm, xm, Xm.d.GroundHeight, Ym), gm.set(mm, xm, Xm.d.WaterHeight, cm), gm.set(mm, xm, Xm.d.CavesAllowedBelowY, Km), gm.set(mm, xm, Xm.d.IsLake, ym), this.shouldCurtailCave(mm, xm, null !== em) && gm.set(mm, x … [truncated]
+           }
+           shouldCurtailCave(mm, xm, Qm) {
+             return Qm || (0, gm.g)(this.caveFree, mm, xm)
```

#### 237. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9244-L9322` → after: `L7154-L7176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7154-L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7154-L7176) · [Before (L9244-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9244-L9322)

```diff
- 
-         function kU(mm, Hm) {
-           let Um = 0;
-           for (const Am of mm) Um += Am.frequency;
-           const dm = Hm / Um,
-             xm = [];
-           for (const Am of mm) xm.push({
-             ...Am,
-             frequency: Am.frequency * dm
-           });
-           return xm
-         }
-         var RU = function(mm) {
-           return mm.WOOD = "Wood", mm.STONE = "Stone", mm.IRON = "Iron", mm.GOLD = "Gold", mm.DIAMOND = "Diamond", mm
-         }(RU || {});
-         const lU = {
- ... (63 more removed lines; see GitHub link above)
+       },
+       66596: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           d: () => Km
+         });
+         var am = Qm(66600),
+           Xm = Qm(66613),
+           Om = Qm.n(Xm),
+           nm = Qm(4808),
+           gm = Qm(66648),
+           Ym = Qm(66604);
+         const cm = new gm.c("point cells", 500, 6e4);
+         class Km {
+           constructor(mm, xm, Qm, am, Xm, Om, nm) {
+             let gm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               Km = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+ ... (7 more added lines; see GitHub link above)
```

#### 238. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9324-L9329` → after: `L7178-L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7178-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7178-L7199) · [Before (L9324-L9329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9324-L9329)

```diff
-           }, {
-             name: "Bone Meal",
-             frequency: 1,
-             amount: {
-               min: 4,
-               max: 9
+             this.useIsPoint = Qm, this.useKthClosestPoint = am
+           }
+           assertReachableFromChunkCentre(mm, xm) {
+             const Qm = mm / 2 + xm - 1;
+             if (this.gridSize < Qm) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Qm} (chunkSize=${mm}, halfBox=${xm}). Points near chunk edges would be missed.`)
+           }
+           isPoint(mm, xm) {
+             const Qm = this.getCellCoordFromGlobalCoord(mm, xm),
+               {
+                 pointsSet: am
+               } = this.getCell(Qm[0], Qm[1]);
+             return !!am.has((0, gm.e)(mm, xm))
+           }
+           getClosestPoint(mm, xm) {
+             const Qm = this.getCellCoordFromGlobalCoord(mm, xm),
+               Xm = this.getCell(Qm[0], Qm[1]),
+ ... (6 more added lines; see GitHub link above)
```

#### 239. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9331-L9336` → after: `L7201-L7218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7201-L7218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7201-L7218) · [Before (L9331-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9331-L9336)

```diff
-           }], 4), ...kU([{
-             name: "Leather",
-             frequency: 2,
-             amount: {
-               min: 2,
-               max: 4
+             return nm
+           }
+           getKClosestPointsWithWeights(mm, xm, Qm) {
+             const am = this.getCellCoordFromGlobalCoord(mm, xm),
+               Xm = this.getCell(am[0], am[1]);
+             return this._getPointsSurroundingCell(am, Xm), this._getClosestPointsForGeneratedCell(Xm, mm, xm, Qm)
+           }
+           getPointsAroundPoint(mm, xm) {
+             const Qm = this.getCellCoordFromGlobalCoord(mm, xm),
+               am = this.getCell(Qm[0], Qm[1]);
+             return this._getPointsSurroundingCell(Qm, am)
+           }
+           _getPointsSurroundingCell(mm, xm) {
+             if (!xm.surroundingPoints) {
+               const Om = [...xm.points];
+               for (let xm = mm[0] - 1; xm <= mm[0] + 1; xm++)
+ ... (2 more added lines; see GitHub link above)
```

#### 240. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9338-L9343` → after: `L7220-L7228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7220-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7220-L7228) · [Before (L9338-L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9338-L9343)

```diff
-           }, {
-             name: "Rotten Flesh",
-             frequency: 1,
-             amount: {
-               min: 2,
-               max: 4
+             var Qm, am, Xm;
+             return xm.surroundingPoints
+           }
+           _getClosestPointsForGeneratedCell(mm, xm, Qm, Xm) {
+             let Om = [0, 0],
+               nm = 1e5;
+             for (const cm of mm.surroundingPoints) {
+               const mm = (0, am.I)(cm, xm, Qm);
+               mm < nm && (Om = cm, nm = mm)
```

#### 241. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9345-L9350` → after: `L7230-L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7230-L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7230-L7244) · [Before (L9345-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9345-L9350)

```diff
-           }, {
-             name: "Rotten Brain",
-             frequency: 1,
-             amount: {
-               min: 1,
-               max: 3
+             const gm = [{
+               pt: Om,
+               distDiffFromFirstPt: 0,
+               weight: 0
+             }];
+             let Ym = Xm;
+             for (let cm = 0; cm < mm.surroundingPoints.length; cm++) {
+               const Km = mm.surroundingPoints[cm];
+               if (Km[0] === Om[0] && Km[1] === Om[1]) continue;
+               const ym = (0, am.I)(Km, xm, Qm) - nm;
+               ym < Xm && (gm.push({
+                 pt: Km,
+                 distDiffFromFirstPt: ym,
+                 weight: 0
+               }), Ym += Xm - ym)
```

#### 242. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9352-L9357` → after: `L7246-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7246-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7246-L7307) · [Before (L9352-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9352-L9357)

```diff
-           }], 2), ...kU([{
-             name: "Firecracker",
-             frequency: 1,
-             amount: {
-               min: 10,
-               max: 20
+             for (const am of gm) am.weight = (Xm - am.distDiffFromFirstPt) / Ym;
+             return gm
+           }
+           getCellCoordFromGlobalCoord(mm, xm) {
+             return this._tempCellCoord[0] = Math.floor(mm / this.gridSize), this._tempCellCoord[1] = Math.floor(xm / this.gridSize), this._tempCellCoord
+           }
+           getCell(mm, xm) {
+             if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === mm && this.mostRecentlyAccessedCell.coord[1] === xm) return this.mostRecentlyAccessedCell;
+             const Qm = this.cachedCells.get(mm, xm);
+             if (Qm) return this.mostRecentlyAccessedCell = Qm, Qm;
+             const {
+               points: am,
+               pointsSet: Xm
+             } = this.generateRandomPointsForCell(mm, xm), Om = {
+               coord: [mm, xm],
+               points: am,
+ ... (46 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9359-L9364` → after: `L7309-L7312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7309-L7312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7309-L7312) · [Before (L9359-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9359-L9364)

```diff
-           }, {
-             name: "Firecracker Pebble",
-             frequency: 1,
-             amount: {
-               min: 10,
-               max: 20
+             let Km;
+             if (this.useIsPoint) {
+               Km = new Set;
+               for (const mm of Xm) Km.add((0, gm.e)(mm[0], mm[1]))
```

#### 244. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9366-L9371` → after: `L7314-L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7314-L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7314-L7316) · [Before (L9366-L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9366-L9371)

```diff
-           }, {
-             name: "Net",
-             frequency: 2,
-             amount: {
-               min: 4,
-               max: 9
+             return {
+               pointsSet: Km,
+               points: this.useKthClosestPoint ? Xm : null
```

#### 245. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9373-L9393` → after: `L7318-L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7318-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7318-L7350) · [Before (L9373-L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9373-L9393)

```diff
-           }], 1), ...kU([{
-             name: "Saddle",
-             frequency: 4,
-             amount: null
-           }, {
-             name: "Mob Catcher",
-             frequency: 4,
-             amount: null
-           }, {
-             name: "Name Tag",
-             frequency: 2,
-             amount: null
-           }, {
-             name: "Bucket",
-             frequency: 1,
-             amount: null
- ... (5 more removed lines; see GitHub link above)
+           }
+           poissonCell(mm, xm, Qm, am) {
+             const Xm = `${mm}${xm}${this.seed}pts`,
+               Om = this.gridSize - (this.customCellGap || this.minDist);
+             if (null === this.variableDensitySettings) return {
+               seed: Xm,
+               shapeSize: Om,
+               variable: null
+             };
+             const {
+               func: nm,
+               min: gm,
+               max: Ym
+             } = this.variableDensitySettings, cm = Ym - gm;
+             return {
+               seed: Xm,
+ ... (17 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9395-L9450` → after: `L7352-L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7352-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7352-L7413) · [Before (L9395-L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9395-L9450)

```diff
- 
-         function QU(mm) {
-           const Hm = {
-               min: 2,
-               max: 4
-             },
-             Um = [{
-               name: "Carrot",
-               frequency: 1,
-               amount: Hm
-             }, {
-               name: "Raw Potato",
-               frequency: 1,
-               amount: Hm
-             }, {
-               name: "Beetroot",
- ... (40 more removed lines; see GitHub link above)
+       },
+       66713: (mm, xm, Qm) => {
+         Qm.r(xm), Qm.d(xm, {
+           WorldGenerator: () => Ta
+         });
+         var am = Qm(66600),
+           Xm = Qm(66596),
+           Om = Qm(66663),
+           nm = Qm(66576),
+           gm = Qm(43708),
+           Ym = Qm(447),
+           cm = Qm(4808);
+         class Km {
+           constructor(mm, xm, Qm, am) {
+             this.vy = mm, this.pointsGenerator = xm, this.seed = am, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Qm / this.vy) + 1
+           }
+ ... (46 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9454-L9459` → after: `L7417-L7438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7417-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7417-L7438) · [Before (L9454-L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9454-L9459)

```diff
-           return kU([{
-             name: "Stone",
-             frequency: 1,
-             amount: {
-               min: 40,
-               max: 80
+           const xm = mm.high - mm.low;
+           return {
+             low: mm.low,
+             high: mm.high,
+             midpoint: (mm.low + mm.high) / 2,
+             width: xm,
+             halfWidth: xm / 2
+           }
+         }
+         const um = new Float64Array(2 * Ym.t * Ym.t);
+         class Pm {
+           constructor(mm, xm, Qm, am) {
+             this.vy = xm, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new km(mm, xm, Qm, am), this.native = xm === Ym.t && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, em.$)(mm) : null
+           }
+           get nativeCaves() {
+             return this.native
+ ... (6 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9461-L9466` → after: `L7440-L7546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7440-L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7440-L7546) · [Before (L9461-L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9461-L9466)

```diff
-           }, {
-             name: "Maple Log",
-             frequency: 1,
-             amount: {
-               min: 10,
-               max: 20
+             return !1
+           }
+           static addCavesToChunk(mm, xm, Qm, am, Xm, gm) {
+             const Ym = new cm.h(`caveBlocks${xm}|${Qm}|${am}`);
+             for (let cm = xm; cm < xm + gm.vy; cm++)
+               for (let Km = am; Km < am + gm.vy; Km++) {
+                 const ym = Xm.get(cm, Km, Om.d.GroundHeight);
+                 for (const Xm of gm.caveTypePrioritization) {
+                   const em = gm.getOrGenerate(cm, Km, Xm, Om.c.FloorY);
+                   if (em === nm.k) continue;
+                   const Fm = gm.getOrGenerate(cm, Km, Xm, Om.c.CeilingY),
+                     bm = Math.min(Fm + 1, Qm + gm.vy, ym + 1),
+                     Vm = gm.caveTypeToBlockIds[Xm];
+                   for (let Xm = Math.max(em, Qm); Xm < bm; Xm++) {
+                     const Om = "number" === typeof Vm ? Vm : Vm.sample(Ym);
+                     mm.set(cm - xm, Xm - Qm, Km - am, Om)
+ ... (91 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9468-L9473` → after: `L7548-L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7548-L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7548-L7574) · [Before (L9468-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9468-L9473)

```diff
-           }, {
-             name: "Bricks",
-             frequency: .5,
-             amount: {
-               min: 15,
-               max: 40
+           }
+           generateAndSetPitCaves(mm, xm, Qm) {
+             for (const am of this.pitCaveMetadataForChunk) {
+               const Xm = am.pitMinX,
+                 nm = am.pitMaxX,
+                 gm = am.pitMinZ,
+                 Ym = am.pitMaxZ;
+               if (mm < am.reachMinX || mm > am.reachMaxX || xm < am.reachMinZ || xm > am.reachMaxZ) continue;
+               const cm = mm + am.pitXZPerturbNoiseGenerator.getOctaves(mm, xm),
+                 Km = xm + am.pitXZPerturbNoiseGenerator.getOctaves(mm + 430, xm - 330);
+               if (cm < Xm || cm > nm || Km < gm || Km > Ym) continue;
+               const ym = null === am.pitHeightPerturbNoiseGenerator,
+                 em = am.pitFloorYPerturbNoiseGenerator.getOctaves(mm, xm),
+                 Fm = ym ? 0 : am.pitHeightPerturbNoiseGenerator.getOctaves(mm, xm);
+               let bm = am.pitFloorY + em,
+                 Vm = am.pitFloorY + am.pitHeight + Fm;
+ ... (11 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9475-L9480` → after: `L7576-L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7576-L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7576-L8065) · [Before (L9475-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9475-L9480)

```diff
-           }, {
-             name: "Chalk",
-             frequency: .5,
-             amount: {
-               min: 15,
-               max: 40
+           }
+           generateAndSetRavineCaves(mm, xm, Qm) {
+             for (const Xm of this.ravineCaveMetadataForChunk) {
+               const nm = Xm.ravineCentre,
+                 gm = Xm.ravineWidth,
+                 Ym = Xm.ravineLength,
+                 cm = mm - nm[0],
+                 Km = xm - nm[1];
+               if (cm * cm + Km * Km > Xm.reachDistanceSquared) continue;
+               if (Math.abs(cm * Xm.axisNormalX + Km * Xm.axisNormalZ) > Xm.reachFromAxis) continue;
+               const ym = mm + Xm.ravineXZPerturbNoiseGenerator.getOctaves(mm, xm),
+                 em = xm + Xm.ravineXZPerturbNoiseGenerator.getOctaves(mm + 430, xm - 330),
+                 Fm = (0, am.I)(nm, ym, em);
+               if (Fm > Ym) continue;
+               const bm = [ym, em],
+                 Vm = nm,
+ ... (474 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9482-L9496` → after: `L8067-L8095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8067-L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8067-L8095) · [Before (L9482-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9482-L9496)

```diff
-           }], mm)
-         }
- 
-         function cU(mm) {
-           const Hm = [
-               ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Re … [truncated]
-               ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
-               ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned C … [truncated]
-               ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Cl … [truncated]
-               ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "B … [truncated]
-               ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone",  … [truncated]
-               ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
-             ],
-             Um = [];
-           for (const Am of Hm) {
+             this.numCaveTypes = nm;
+             for (let am = 0; am < this.numCaveTypes; am++) void 0 === gm[am] && (gm[am] = 0), void 0 === ym[am] && (ym[am] = 0);
+             this.caveTypeToBlockId = gm, this.caveTypePrioritization = ym.map(((mm, xm) => ({
+               caveType: xm,
+               priority: mm
+             }))).sort(((mm, xm) => mm.priority - xm.priority)).map((mm => {
+               let {
+                 caveType: xm
+               } = mm;
+               return xm
+             }))
+           }
+           getOrCreateCaveGeneratorForChunk(mm, xm, Qm) {
+             const am = this.getOrBuildCaveMetadataForChunk(mm, xm);
+             return new Am(Qm, am.spaghettiCaveMetadataForChunk, am.pitCaveMetadataForChunk, am.ravineCaveMetadataForChunk, am.sphereCaveMetadataForChunk, this.numCaveTypes)
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9498-L9503` → after: `L8097-L8134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8097-L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8097-L8134) · [Before (L9498-L9503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9498-L9503)

```diff
-             for (const Hm of Am) mm.push({
-               name: Hm,
-               frequency: 1,
-               amount: {
-                 min: 10,
-                 max: 25
+             for (let Xm = 0; Xm < this.pitCaveMetadata.length; Xm++) {
+               const Om = this.pitCaveMetadata[Xm],
+                 nm = Om.pitPointGenerator.getSurroundingFeatures(mm[0], mm[1]);
+               for (const mm of nm) {
+                 var Qm, am;
+                 const nm = mm[0],
+                   gm = mm[1],
+                   Ym = new cm.h(`pit${nm}|${gm}|${Xm}${this.seed}`),
+                   Km = Om.pitWidthDistribution.sample(Ym) >> 1,
+                   ym = Om.pitLengthDistribution.sample(Ym) >> 1,
+                   em = nm - Km,
+                   Fm = nm + Km,
+                   bm = gm - ym,
+                   Vm = gm + ym,
+                   Dm = Om.pitXZPerturbNoiseGenerator.maxMagnitude(),
+                   um = Om.pitFloorYDistribution.sample(Ym),
+ ... (22 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9517-L9548` → after: `L8137-L8171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8137-L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8137-L8171) · [Before (L9517-L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9517-L9548)

```diff
-           });
-           return [...kU(Um, .999 * mm), ...kU(xm, .001 * mm)]
-         }
- 
-         function vU(mm, Hm) {
-           return kU([{
-             name: `${mm} Pickaxe`,
-             frequency: 1,
-             amount: null
-           }, {
-             name: `${mm} Axe`,
-             frequency: .9,
-             amount: null
-           }, {
-             name: `${mm} Spade`,
-             frequency: .7,
- ... (16 more removed lines; see GitHub link above)
+             return xm
+           }
+           buildRavineCaveMetadataForChunk(mm) {
+             const xm = [];
+             for (let Qm = 0; Qm < this.ravineCaveMetadata.length; Qm++) {
+               const Xm = this.ravineCaveMetadata[Qm],
+                 Om = Xm.ravinePointGenerator.getSurroundingFeatures(mm[0], mm[1]);
+               for (const mm of Om) {
+                 const Om = mm[0],
+                   nm = mm[1],
+                   gm = new cm.h(`rav${Om}|${nm}|${Qm}${this.seed}`),
+                   Ym = Xm.ravineWidthDistribution.sample(gm),
+                   Km = Xm.ravineLengthDistribution.sample(gm),
+                   ym = Xm.ravineFloorYDistribution.sample(gm),
+                   em = Xm.ravineHeightDistribution.sample(gm),
+                   Fm = [Xm.ravineXZDirectionDistribution.sample(gm), Xm.ravineXZDirectionDistribution.sample(gm)];
+ ... (19 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9560-L9784` → after: `L8174-L8383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8174-L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8174-L8383) · [Before (L9560-L9784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9560-L9784)

```diff
-           });
-           return Um.push(...kU(xm, Hm)), kU(Um, mm)
-         }
- 
-         function tU(mm, Hm) {
-           return kU([{
-             name: `${mm} Sword`,
-             frequency: .75,
-             amount: null
-           }, {
-             name: `${mm} Bow`,
-             frequency: .6,
-             amount: null
-           }, {
-             name: `${mm} Crossbow`,
-             frequency: .15,
- ... (209 more removed lines; see GitHub link above)
+             return xm
+           }
+           buildSphereCaveMetadataForChunk(mm) {
+             const xm = [];
+             for (let Qm = 0; Qm < this.sphereCaveMetadata.length; Qm++) {
+               const am = this.sphereCaveMetadata[Qm],
+                 Xm = am.spherePointGenerator.getSurroundingFeatures(mm[0], mm[1]);
+               for (const mm of Xm) {
+                 const Xm = mm[0],
+                   Om = mm[1],
+                   nm = new cm.h(`sph${Xm}|${Om}|${Qm}${this.seed}`),
+                   gm = am.sphereRadiusDistribution.sample(nm),
+                   Ym = gm * gm,
+                   Km = am.sphereCentreYDistribution.sample(nm),
+                   ym = gm + Math.SQRT2 * am.sphereXZPerturbNoiseGenerator.maxMagnitude();
+                 xm.push({
+ ... (194 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9786-L9815` → after: `L8385-L8493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8385-L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8385-L8493) · [Before (L9786-L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9786-L9815)

```diff
-               }, pU]
-             }, {
-               minItems: 1,
-               maxItems: 1,
-               items: (CU = 1, kU([{
-                 name: "Caught Mob Spirit_Golem Default",
-                 frequency: 1,
-                 amount: null,
-                 itemAttributesDistribution: new bU("Spirit Golem")
-               }, {
-                 name: "Caught Mob Spirit_Wolf Default",
-                 frequency: 1,
-                 amount: null,
-                 itemAttributesDistribution: new bU("Spirit Wolf")
-               }, {
-                 name: "Caught Mob Spirit_Bear Default",
- ... (14 more removed lines; see GitHub link above)
+                 const [, cm = "z", Km] = null !== (Om = Mm.exec(xm)) && void 0 !== Om ? Om : [], ym = nm(cm);
+                 if (lm.test(mm)) return "z" === ym ? mm : `${mm}|meta|x`;
+                 const em = null !== Km && void 0 !== Km ? Km : Wm[cm],
+                   Fm = "none" === em ? "" : Em(em, Qm, am);
+                 return "z" === ym && Fm === Wm.z ? mm : `${mm}|meta|${ym}|${""===Fm?"none":Fm}`
+               }(Fm, bm, cm, am)]) || void 0 === om ? void 0 : om.id) && void 0 !== km ? km : Km
+             } else if (void 0 !== Pm) {
+               var Sm, Tm;
+               Vm = null !== (Sm = null === (Tm = Ym[`${Fm}|meta|conn|${Em(Pm,cm,am)}`]) || void 0 === Tm ? void 0 : Tm.id) && void 0 !== Sm ? Sm : Km
+             } else if (void 0 !== Dm) {
+               var rm, dm;
+               Vm = null !== (rm = null === (dm = Ym[`${Fm}|meta|${[hm.split("").filter(((mm,xm)=>Dm.split("").some((mm=>{const Qm=hm.indexOf(mm);return((am?3-Qm:Qm)+cm)%4===xm})))).join(""),um].filter(Boolean).join("|")}`]) || void 0 === dm ? void 0 : dm.id) && void 0 !== rm ? rm … [truncated]
+             } else if (null === em) Vm = Km;
+             else {
+               var sm, Gm, Nm;
+               const mm = Qm[em - 1] + 1;
+ ... (93 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9817-L9849` → after: `L8495-L8504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8495-L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8495-L8504) · [Before (L9817-L9849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9817-L9849)

```diff
-               minItems: 2,
-               maxItems: 3,
-               items: function(mm) {
-                 return kU([{
-                   name: "Moonstone Explosive",
-                   frequency: 2,
-                   amount: {
-                     min: 2,
-                     max: 4
-                   }
-                 }, {
-                   name: "Fireball",
-                   frequency: 1,
-                   amount: {
-                     min: 4,
-                     max: 9
- ... (17 more removed lines; see GitHub link above)
+               seedPrefix: "mushroom",
+               anchorOptions: cx(mm, "Glowing Mushroom", {
+                 Nx: !0,
+                 wx: !0,
+                 Ix: !1
+               }),
+               clusterBoxSize: 4,
+               Bx: .7,
+               lx: 2,
+               Ex: .58
```

#### 257. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9852-L9853` → after: `L8551-L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8551-L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8551-L8742) · [Before (L9852-L9853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9852-L9853)

```diff
-         };
-         var CU;
+         }
+         class bx {
+           constructor(mm) {
+             this.caveHeightmapVals = mm
+           }
+           generate(mm, xm) {
+             return ex(mm, xm, this.caveHeightmapVals, !1)
+           }
+         }
+         class Vx {
+           constructor(mm, xm, Qm, am) {
+             this.caveHeightmapVals = mm, this.heightmapVals = xm, this.surfaceMargin = Qm, this.minCaveHeight = am
+           }
+           generate(mm, xm) {
+             const Qm = ex(mm, xm, this.caveHeightmapVals, !0);
+             if (0 === Qm.length) return Qm;
+ ... (176 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9855-L9856` → after: `L8744-L8756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8744-L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8744-L8756) · [Before (L9855-L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9855-L9856)

```diff
-           constructor(mm, Hm, Um, dm, xm, Am, Dm) {
-             this.lootChestBlockId = mm, this.seed = Hm, this.x = Um, this.y = dm, this.z = xm, this.chestQuality = Am, this.nativeLoot = Dm, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = ZU[Am]
+           constructor(mm, xm, Qm, am) {
+             this.seed = xm, this.vy = Qm, this.xQ = void 0, this.xQ = am.map((am => {
+               const Om = new Xm.d("ore", am.aQ, !1, !0, `${xm}${am.blockName}`, 20, Qm, null, !0);
+               return Om.assertReachableFromChunkCentre(Qm, am.radius), {
+                 qY: (0, Ym.B)(am.blockName, mm),
+                 radius: am.radius,
+                 aQ: am.aQ,
+                 Ax: am.Ax,
+                 Zx: am.Zx,
+                 OQ: am.OQ,
+                 pointGenerator: Om
+               }
+             }))
```

#### 259. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9858-L9859` → after: `L8758-L8781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8758-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8758-L8781) · [Before (L9858-L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9858-L9859)

```diff
-           getBlockId() {
-             return this.lootChestBlockId
+           getOreBlocksForChunk(mm, xm) {
+             const Qm = [],
+               Xm = new cm.h(`${mm}${xm}${this.seed}oreExists`);
+             for (const Om of this.xQ) {
+               const nm = Om.pointGenerator.getPointsAroundPoint(mm + this.vy / 2, xm + this.vy / 2),
+                 gm = mm + this.vy + Om.radius,
+                 Ym = mm - Om.radius - 1,
+                 Km = xm + this.vy + Om.radius,
+                 ym = xm - Om.radius - 1;
+               for (const em of nm) {
+                 if (em[0] >= gm || em[0] <= Ym || em[1] >= Km || em[1] <= ym) continue;
+                 const nm = new cm.h(`${em[0]}${em[1]}${this.seed}ore`),
+                   Fm = Math.floor(nm.next() * (Om.Zx + 1 - Om.Ax)) + Om.Ax,
+                   bm = Math.max(mm, em[0] - Om.radius),
+                   Vm = Math.min(mm + this.vy - 1, em[0] + Om.radius),
+                   Dm = Math.max(xm, em[1] - Om.radius),
+ ... (8 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9861-L9870` → after: `L8783-L8794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8783-L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8783-L8794) · [Before (L9861-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9861-L9870)

```diff
-           generate() {
-             var mm, Hm;
-             return {
-               data: {
-                 persisted: {
-                   chestStr: null !== (mm = null === (Hm = this.nativeLoot) || void 0 === Hm ? void 0 : Hm.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== mm ? mm : this.jsChestStr(),
-                   lootQuality: this.chestQuality
-                 }
-               },
-               persisted: !0
+           addOresToChunk(mm, xm, Qm, am, Xm, nm, gm) {
+             const Ym = Qm + this.vy,
+               cm = gm.length;
+             for (let Km = 0; Km < cm; Km += 4) {
+               const cm = gm[Km + 1];
+               if (cm < Qm || cm >= Ym) continue;
+               const ym = gm[Km],
+                 em = gm[Km + 2];
+               if (cm < nm.get(ym, em, Om.d.GroundHeight) - Xm) {
+                 const Xm = gm[Km + 3];
+                 mm.set(ym - xm, cm - Qm, em - am, Xm)
+               }
```

#### 261. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9873-L9880` → after: `L8797-L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8797-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8797-L8803) · [Before (L9873-L9880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9873-L9880)

```diff
-           jsChestStr() {
-             const mm = `${this.seed}|${this.x}|${this.y}|${this.z}`,
-               Hm = new Lm.i(`${mm}|lootChestIds`),
-               Um = Ym(im, 21, (mm => Uint8Array.from({
-                 length: mm
-               }, (() => Math.floor(256 * Hm.next()))))),
-               dm = this.lootChestInventoryDistribution.sample(new Lm.i(`${mm}|lootChest`), Um);
-             return (0, Pm.D)(dm)
+         }
+         class Sx {
+           constructor() {
+             this.blocks = [], this.startY = 0
+           }
+           set(mm, xm, Qm, am) {
+             return this.blocks.push(mm, this.startY + xm, Qm, am), am
```

#### 262. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9884-L9922` → after: `L8807-L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8807-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8807-L8828) · [Before (L9884-L9922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9884-L9922)

```diff
-           constructor(mm) {
-             this.seed = void 0, this.Bb = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot … [truncated]
-             const {
-               seed: Hm,
-               Bb: Um,
-               blockMetadata: dm,
-               itemMetadata: Dm,
-               prefabSize: Bm,
-               typeSettings: Pm
-             } = mm;
-             oU.BLOCK_ID_MAPPINGS || (oU.BLOCK_ID_MAPPINGS = new fm(dm)), PU || (PU = new Xm(Dm)), this.seed = Hm, this.Bb = Um, this.nativeLoot = bm.A ? (0, bm.Y)((() => function(mm) {
-               const Hm = AU();
-               return null === Hm ? null : {
-                 seed: mm,
-                 ...Hm
-               }
- ... (23 more removed lines; see GitHub link above)
+           constructor(mm, xm, Qm, am) {
+             this.vy = mm, this.biomeSelector = xm, this.seed = Qm, this.random = new cm.h(""), this.lilyPadId = void 0, this.lilyPadId = am["Lily Pad"].id
+           }
+           getInfoForChunkColumn(mm, xm, Qm, am, Xm, gm) {
+             const Ym = [],
+               cm = [],
+               Km = [],
+               ym = new Sx;
+             let em = 1 / 0,
+               Fm = -1 / 0,
+               bm = !1;
+             for (let Vm = mm; Vm < mm + this.vy; Vm++)
+               for (let Dm = xm; Dm < xm + this.vy; Dm++) {
+                 const um = this.biomeSelector.getBiomeFromId(Xm.biomeIds.get(Vm, Dm)),
+                   tm = Qm.getOrGenerate(Vm, Dm, Om.d.GroundHeight),
+                   Jm = Qm.getOrGenerate(Vm, Dm, Om.d.WaterHeight);
+ ... (6 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9924` → after: `L8830-L8832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8830-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8830-L8832) · [Before (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9924)

```diff
-                 Fm[mm][Dm] = Pm
+                 let km = um.floraGenerator;
+                 if (um.hasScatteredLakes && this.isBesideLake(Vm, Dm, Qm) && (this.random.reseed(`${Vm}|${Dm}|${this.seed}oasisShore`), this.random.next() < .85 && (cm.push(Am, tm, Zm), km = this.biomeSelector.baseBiome.floraGenerator)), !Pm.isInCave(Vm, tm, Dm, am) && !mx.c.isWi … [truncated]
+                   for (let Qm = tm + 1; Qm <= tm + um.maxFloraHeight; Qm += this.vy) ym.startY = Qm, km.addBiomeFloraToColumn(ym, mm, xm, Vm, Qm, Dm, tm)
```

#### 264. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9929-L9932` → after: `L8844-L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8844-L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8844-L8849) · [Before (L9929-L9932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9929-L9932)

```diff
-           static isWithinPrefabClearing(mm, Hm, Um) {
-             for (const dm of Um) {
-               if ((mm - dm.centreX) ** 2 + (Hm - dm.centreZ) ** 2 < dm.prefab.clearingRadiusSquared) return !0
-             }
+           static hasFloraAt(mm, xm, Qm, am) {
+             let {
+               flora: Xm
+             } = mm;
+             for (let Om = 0; Om < Xm.length; Om += 4)
+               if (Xm[Om] === xm && Xm[Om + 2] === Qm && am.has(Xm[Om + 3])) return !0;
```

#### 265. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9935-L9936` → after: `L8852-L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8852-L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8852-L8853) · [Before (L9935-L9936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9935-L9936)

```diff
-           prefabRandomAt(mm, Hm) {
-             return new Lm.i(`${mm}|${Hm}|${this.seed}|prefabGenerator`)
+           isInsideWater(mm, xm, Qm) {
+             return Qm.getOrGenerate(mm + 1, xm, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm - 1, xm, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm, xm + 1, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm, xm - 1, Om.d.WaterHeight) !== nm.m
```

#### 266. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9938-L9961` → after: `L8855-L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8855-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8855-L8856) · [Before (L9938-L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9938-L9961)

```diff
-           getLootPrefabCentres(mm, Hm, Um, dm, xm) {
-             const Am = [];
-             for (const Dm in this.prefabCentrePointGeneratorPerDensityPerType) {
-               const Bm = Number(Dm),
-                 Pm = this.prefabCentrePointGeneratorPerDensityPerType[Bm];
-               for (const Dm in Pm) {
-                 const Lm = Number(Dm),
-                   Fm = Pm[Lm];
-                 if (null === Fm) continue;
-                 const hm = Fm.gridSize;
-                 for (let Dm = Math.floor(mm / hm); Dm <= Math.floor((Um - 1) / hm); Dm++)
-                   for (let Pm = Math.floor(Hm / hm); Pm <= Math.floor((dm - 1) / hm); Pm++)
-                     for (const [hm, bm] of Fm.getCell(Dm, Pm).points) {
-                       if (hm < mm || hm >= Um || bm < Hm || bm >= dm) continue;
-                       const Dm = xm.generate(hm, bm)[0].biome.getRandomPrefab(this.prefabRandomAt(hm, bm), Bm, Lm);
-                       null !== Dm && Dm.chestLocations.length > 0 && Am.push({
- ... (8 more removed lines; see GitHub link above)
+           isBesideLake(mm, xm, Qm) {
+             return this.isLakeWater(mm + 1, xm, Qm) || this.isLakeWater(mm - 1, xm, Qm) || this.isLakeWater(mm, xm + 1, Qm) || this.isLakeWater(mm, xm - 1, Qm)
```

#### 267. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9963-L10011` → after: `L8858-L8922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8858-L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8858-L8922) · [Before (L9963-L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9963-L10011)

```diff
-           getPrefabsForChunk(mm, Hm, Um, dm, xm, Dm, Bm) {
-             const Pm = [],
-               Lm = this.Bb >> 1,
-               Fm = mm - this.prefabRadius,
-               hm = mm + this.Bb + this.prefabRadius,
-               bm = Hm - this.prefabRadius,
-               am = Hm + this.Bb + this.prefabRadius;
-             for (const km in this.prefabCentrePointGeneratorPerDensityPerType) {
-               const Rm = Number(km),
-                 lm = this.prefabCentrePointGeneratorPerDensityPerType[Rm];
-               for (const km in lm) {
-                 const Im = Number(km),
-                   Nm = lm[Im];
-                 if (null === Nm) continue;
-                 if (Rm === Am.j.SURFACE && Im === Am.i.VERY_HIGH && !Bm.regionMayHaveVeryHighSurfacePrefabs(Fm, bm, hm, am)) continue;
-                 const sm = Nm.getPointsAroundPoint(mm + Lm, Hm + Lm);
- ... (33 more removed lines; see GitHub link above)
+           isLakeWater(mm, xm, Qm) {
+             return Qm.getOrGenerate(mm, xm, Om.d.WaterHeight) !== nm.m && 1 === Qm.getOrGenerate(mm, xm, Om.d.IsLake)
+           }
+         }
+         const rx = 32,
+           dx = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];
+ 
+         function sx(mm) {
+           return 65535 & mm
+         }
+ 
+         function Gx(mm, xm, Qm) {
+           return "object" === typeof mm && null !== mm && mm.constructor === xm && Qm.every((Qm => mm[Qm] === xm.prototype[Qm]))
+         }
+ 
+         function fx(mm) {
+ ... (49 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10013-L10040` → after: `L8924-L8930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8924-L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8924-L8930) · [Before (L10013-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10013-L10040)

```diff
-           prefabAtPoint(mm, Hm, Um, dm, xm, Am) {
-             const Dm = mm.prefab,
-               Bm = new cm.d;
-             for (let Fm = 0; Fm < Dm.chestLocations.length; Fm++) {
-               const Hm = Dm.chestLocations[Fm],
-                 Um = eU(mm, Hm.localX, Hm.localZ),
-                 Am = SU(mm, Hm.localX, Hm.localZ),
-                 Pm = dm + Hm.localY;
-               Bm.set(Um, Pm, Am, xm[Fm])
-             }
-             const Pm = new cm.d;
-             for (let Fm = 0; Fm < Dm.spawnerBlockLocations.length; Fm++) {
-               const Hm = Dm.spawnerBlockLocations[Fm],
-                 Um = eU(mm, Hm.localX, Hm.localZ),
-                 xm = SU(mm, Hm.localX, Hm.localZ),
-                 Bm = dm + Hm.localY,
- ... (12 more removed lines; see GitHub link above)
+           return {
+             anchors: xm,
+             clusterBoxSize: am,
+             Bx: Xm,
+             lx: Om,
+             Ex: nm,
+             ramp: Km
```

#### 269. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10042-L10050` → after: `L8932-L8959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8932-L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8932-L8959) · [Before (L10042-L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10042-L10050)

```diff
-           static footprintRelief(mm, Hm, Um, dm, xm) {
-             let Dm = 1 / 0,
-               Bm = -1 / 0;
-             const Pm = Um >> 1,
-               Lm = dm >> 1;
-             for (let Fm = -Pm; Fm <= Pm; Fm += Math.max(1, Pm))
-               for (let Um = -Lm; Um <= Lm; Um += Math.max(1, Lm)) {
-                 const dm = xm.getOrGenerate(mm + Fm, Hm + Um, Am.e.GroundHeight);
-                 Dm = Math.min(Dm, dm), Bm = Math.max(Bm, dm)
+         }
+ 
+         function wx(mm) {
+           if (!Gx(mm, Ax.d, ["addBiomeFloraToColumn"])) return null;
+           const xm = mm,
+             Qm = hx([xm.grassChance, xm.tallGrassChance, xm.cornChance, xm.spectralGrassChance, xm.pineGrassChance, xm.pineFernChance, xm.jungleTallGrassChance, xm.catnipChance, xm.autumnFernChance]),
+             am = hx([xm.cactusChance, xm.maxCactusHeight]),
+             Om = function(mm) {
+               const xm = (0, xx.c)(mm.totalFlowerPatchChance);
+               if (null === xm) return;
+               if (!mm.doFlowerGen || !(xm > 0)) return null;
+               const Qm = mm.flowerPatchPointGen,
+                 am = Gx(Qm, Xm.d, dx) ? (0, xx.i)(Qm) : null,
+                 Om = (0, xx.c)(mm.maxPatchRadius);
+               if (null === am || null === Om || !Array.isArray(mm.flowerInfos)) return;
+               const nm = [];
+ ... (12 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10052-L10064` → after: `L8961-L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8961-L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8961-L8965) · [Before (L10052-L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10052-L10064)

```diff
-             return Bm - Dm
-           }
-           getPrefabGroundingInfo(mm, Hm, Um, dm, xm) {
-             const Am = mm.prefab,
-               Dm = mm.centreX,
-               Bm = mm.centreZ,
-               Pm = [];
-             if ("centre" === Am.groundingPoints) Pm.push([Dm, Bm]);
-             else
-               for (const hm of Am.groundingPoints) {
-                 const Hm = eU(mm, hm.localX, hm.localZ),
-                   Um = SU(mm, hm.localX, hm.localZ);
-                 Pm.push([Hm, Um])
+               return {
+                 points: am,
+                 flowers: nm,
+                 maxPatchRadius: Om,
+                 totalPatchChance: xm
```

#### 271. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10066-L10103` → after: `L8967-L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8967-L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8967-L8976) · [Before (L10066-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10066-L10103)

```diff
-             let Lm;
-             const Fm = Am.undergroundYInterval;
-             if (null !== Fm) {
-               const {
-                 kH: mm,
-                 RH: Um
-               } = Fm;
-               Lm = this.getCaveGroundingInfoFromGroundingPoints(Pm, Am.groundingRadius, Hm, mm, Um, dm)
-             } else Lm = this.getSurfaceGroundingInfoFromGroundingPoints(Pm, Am.groundingRadius, Um, dm, xm);
-             return Lm.anchorY += Am.yOffset, Lm
-           }
-           getSurfaceGroundingInfoFromGroundingPoints(mm, Hm, Um, dm, xm) {
-             let Bm = 1e4;
-             for (const Pm of mm) {
-               const mm = Pm[0],
-                 Lm = Pm[1];
- ... (22 more removed lines; see GitHub link above)
+             }(xm);
+           if (xm.vy !== rx || "string" !== typeof xm.seed || null === Qm || null === am || void 0 === Om) return null;
+           const nm = [xm.grassId, xm.tallGrassId, xm.tallGrassTopId, xm.cornSeedsId, xm.cornPlantId, xm.spectralGrassId, xm.pineGrassId, xm.pineFernId, xm.jungleTallGrassId, xm.jungleTallGrassTopId, xm.catnipId, xm.autumnFernId, xm.cactusId, xm.fatCactusId].map(fx);
+           return {
+             seed: xm.seed,
+             chances: Qm,
+             ids: nm,
+             cactusChance: am[0],
+             maxCactusHeight: am[1],
+             flowers: Om
```

#### 272. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10105-L10112` → after: `L8978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8978) · [Before (L10105-L10112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10105-L10112)

```diff
-           getCaveGroundingInfoFromGroundingPoints(mm, Hm, Um, dm, xm, Am) {
-             const Dm = [];
-             for (const Pm of mm) {
-               const mm = Pm[0],
-                 Um = Pm[1];
-               for (let dm = mm - Hm; dm < mm + Hm; dm++)
-                 for (let mm = Um - Hm; mm < Um + Hm; mm++) bH(dm, mm, Am, !1, Dm)
-             }
+         }
```

#### 273. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10114-L10132` → after: `L8980-L9047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8980-L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8980-L9047) · [Before (L10114-L10132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10114-L10132)

```diff
-             function Bm(mm, Hm) {
-               return Math.floor(Um.next() * (Hm - mm + 1)) + mm
-             }
-             if (0 === Dm.length) return {
-               anchorY: Bm(dm, xm),
-               isOnSolidGround: !0
-             };
-             if (function(mm, Hm, Um) {
-                 for (let dm = 0; dm < mm.length; dm++) {
-                   const xm = mm[dm];
-                   (xm.floorY < Hm || xm.floorY > Um) && (mm.splice(dm, 1), dm--)
-                 }
-               }(Dm, dm, xm), 0 === Dm.length) return {
-               anchorY: -1e4,
-               isOnSolidGround: !1
-             };
- ... (3 more removed lines; see GitHub link above)
+         function Ix(mm) {
+           const {
+             biomeSelector: xm,
+             surfaceGenerator: Qm,
+             caveDecorationGenerator: am,
+             chunkFiller: Xm
+           } = mm, Om = Xm.oreGenerator;
+           if (mm.vy !== rx || !Gx(xm, Qx.d, ["getBiomeFromId"]) || !Gx(Qm, Tx, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Qm.vy !== rx || Qm.biomeSelector !== xm || "string" !== typeof Qm.seed || Om.seed !== Qm.seed || am.seed !== Qm.seed) retur … [truncated]
+           const nm = function(mm) {
+               if (!Gx(mm, ox, ["getOreBlocksForChunk"]) || mm.vy !== rx) return null;
+               const xm = [];
+               for (const Qm of mm.xQ) {
+                 const mm = Ux(Qm.pointGenerator),
+                   am = hx([Qm.radius, Qm.Ax, Qm.Zx, Qm.OQ]);
+                 if (null === mm || null === am) return null;
+                 const [Xm, Om, nm, gm] = am;
+ ... (52 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10135-L10139` → after: `L9061-L9068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9061-L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9061-L9068) · [Before (L10135-L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10135-L10139)

```diff
-           specialBlockIds() {
-             return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
-           }
-           isLootChest(mm) {
-             return void 0 !== this.chestToLootChestBlockId.reverseGet(mm)
+           return {
+             seed: Qm.seed,
+             xQ: nm,
+             hx: gm,
+             floras: cm,
+             zx: em,
+             baseFlora: ym,
+             lilyPadId: fx(Qm.lilyPadId)
```

#### 275. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10141-L10142` → after: `L9070-L9075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9070-L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9070-L9075) · [Before (L10141-L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10141-L10142)

```diff
-           lootChestData(mm, Hm, Um, dm) {
-             return new nU(0, this.seed, mm, Hm, Um, dm, this.nativeLoot).generate()
+         }
+         var Ex = Qm(66655);
+         let Bx = null;
+         class px {
+           constructor(mm, xm, Qm, Om, nm, gm, Ym, cm) {
+             this.biomeSelector = mm, this.noWaterHeightmapGenerator = xm, this.hydrology = Qm, this.lakeRadiusNoiseModifier = Om, this.seed = nm, this.needOutsideWaterDist = Ym, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 276. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10144-L10154` → after: `L9077-L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9077-L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9077-L9101) · [Before (L10144-L10154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10144-L10154)

```diff
-           getBlockFromPrefabAtPoint(mm, Hm, Um, dm, xm, Am) {
-             var Dm, Bm;
-             let Pm = this.getPrefabBlock(mm, Hm, Um, dm, xm);
-             if (0 === Pm) return Pm;
-             var Lm;
-             if (Pm === this.emptySpawnerBlockId && (Pm = null !== (Lm = dm.spawnerBlockLocationToBlockId.get(mm, Hm, Um)) && void 0 !== Lm ? Lm : this.defaultSpawnerBlockId), Pm < 0) return Pm;
-             if (Pm = null !== (Dm = null === (Bm = dm.blockIdMapping) || void 0 === Bm ? void 0 : Bm[Pm]) && void 0 !== Dm ? Dm : Pm, this.isLootChest(Pm)) {
-               var Fm;
-               const xm = null !== (Fm = dm.chestLocationToQuality.get(mm, Hm, Um)) && void 0 !== Fm ? Fm : oU.DEFAULT_CHEST_QUALITY,
-                 Dm = new nU(Pm, this.seed, mm, Hm, Um, xm, this.nativeLoot);
-               Am.set(mm, Hm, Um, Dm)
+           getWaterGenInfo(mm, xm, Qm) {
+             const Xm = this.maxRadius + Qm,
+               Om = Xm * Xm;
+             let nm, gm = null,
+               Ym = 0,
+               cm = 0,
+               Km = 1e4;
+             for (const ym of this.pointGenerator.getPointsAroundPoint(mm, xm)) {
+               if ((0, am.K)(ym, mm, xm) > Om) continue;
+               const Qm = this.getLakeAtOrigin(ym);
+               if (null === Qm) continue;
+               void 0 === nm && (nm = this.lakeRadiusNoiseModifier.getOctaves(mm, xm) + this.lakeRadiusNoiseAmplitude);
+               const Xm = (0, am.I)(Qm.origin, mm, xm),
+                 em = nm * (Qm.radius / this.maxRadius),
+                 Fm = Qm.radius - em,
+                 bm = Xm - Fm;
+ ... (9 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10158-L10170` → after: `L9104-L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9104-L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9104-L9110) · [Before (L10158-L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10158-L10170)

```diff
-           getPrefabBlock(mm, Hm, Um, dm, xm) {
-             const Am = dm.prefab,
-               Dm = Hm - dm.anchorY;
-             if (Dm < 0 || Dm >= Am.dimensionY) return 0;
-             const Bm = function(mm, Hm, Um) {
-                 if (mm.shouldSwapXZ) return JU(mm, Um);
-                 return zU(mm, Hm)
-               }(dm, mm, Um),
-               Pm = function(mm, Hm, Um) {
-                 if (mm.shouldSwapXZ) return zU(mm, Hm);
-                 return JU(mm, Um)
-               }(dm, mm, Um);
-             return Bm < 0 || Bm >= Am.dimensionX || Pm < 0 || Pm >= Am.dimensionZ ? 0 : xm.get(Bm, Dm, Pm)
+           getLakeAtOrigin(mm) {
+             const xm = this.lakes.get(mm[0], mm[1]);
+             if (!(0, Ym.F)(xm)) return xm.lake;
+             const Qm = this.buildLake(mm);
+             return this.lakes.set(mm[0], mm[1], {
+               lake: Qm
+             }), Qm
```

#### 278. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10172-L10174` → after: `L9112-L9114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9112-L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9112-L9114) · [Before (L10172-L10174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10172-L10174)

```diff
-           getDecodedPrefabSchematic(mm) {
-             const Hm = oU.DECODED_PREFAB_SCHEMATIC_CACHE.get(mm.schematic);
-             if (void 0 !== Hm) return Hm;
+           buildLake(mm) {
+             const xm = this.biomeSelector.generate(mm[0], mm[1]);
+             if (!xm[0].biome.hasScatteredLakes) return null;
```

#### 279. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10176-L10208` → after: `L9116-L9128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9116-L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9116-L9128) · [Before (L10176-L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10176-L10208)

```diff
-               dimensionX: Um,
-               dimensionY: dm,
-               dimensionZ: xm
-             } = mm, Am = wm()(new Int32Array(Um * dm * xm), [Um, dm, xm]), Dm = new cm.d;
-             for (const Bm of mm.chestLocations) Dm.set(Bm.localX, Bm.localY, Bm.localZ, !0);
-             const Lm = new cm.d;
-             for (const Bm of mm.spawnerBlockLocations) Lm.set(Bm.localX, Bm.localY, Bm.localZ, !0);
-             for (let Fm = 0; Fm < Um; Fm += Pm.z)
-               for (let Hm = 0; Hm < dm; Hm += Pm.z)
-                 for (let hm = 0; hm < xm; hm += Pm.z) {
-                   const bm = wm()(new Uint16Array(Pm.z * Pm.z * Pm.z), [Pm.z, Pm.z, Pm.z]),
-                     am = mm.schematic.getRLEChunk((0, Pm.Q)(Fm), (0, Pm.Q)(Hm), (0, Pm.Q)(hm));
-                   Bm.decode(am, bm.data);
-                   const km = Math.min(Pm.z, Um - Fm),
-                     Rm = Math.min(Pm.z, dm - Hm),
-                     lm = Math.min(Pm.z, xm - hm);
- ... (17 more removed lines; see GitHub link above)
+               minRadius: Qm,
+               maxRadius: am,
+               minGapFromHydrologyWater: Xm
+             } = this, Om = new cm.h(`${mm[0]}|${mm[1]}${this.seed}oasisLake`), nm = this.hydrology.getHydrologyWaterGenInfo(mm[0], mm[1]), gm = Math.floor(nm.distFromWater - nm.waterRadius - Xm);
+             if (gm < Qm) return null;
+             const Ym = Math.min(Qm + Math.floor(Om.next() * (am - Qm + 1)), gm),
+               Km = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(mm[0], mm[1], xm) - 7);
+             return {
+               origin: [mm[0], mm[1]],
+               radius: Ym,
+               waterHeight: Km,
+               bedHeight: Math.floor(Km - (4 + .35 * Ym))
+             }
```

#### 280. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10211-L10219` → after: `L9131-L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9131-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9131-L9134) · [Before (L10211-L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10211-L10219)

```diff
- 
-         function zU(mm, Hm) {
-           let Um = Hm - mm.anchorX;
-           return null !== mm.xRotationOffset && (Um = mm.xRotationOffset - Um), Um
-         }
- 
-         function JU(mm, Hm) {
-           let Um = Hm - mm.anchorZ;
-           return null !== mm.zRotationOffset && (Um = mm.zRotationOffset - Um), Um
+         class lx {
+           constructor() {
+             this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
+           }
```

#### 281. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10221-L10239` → after: `L9136-L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9136-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9136-L9159) · [Before (L10221-L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10221-L10239)

```diff
- 
-         function uU(mm, Hm, Um, dm, xm) {
-           let Am = null,
-             Dm = null,
-             Bm = xm;
-           switch (dm) {
-             case 0:
-               break;
-             case 90:
-               Am = mm.dimensionX - 1, Bm = !Bm;
-               break;
-             case 180:
-               Am = mm.dimensionX - 1, Dm = mm.dimensionZ - 1;
-               break;
-             case 270:
-               Dm = mm.dimensionZ - 1, Bm = !Bm;
- ... (3 more removed lines; see GitHub link above)
+         let Mx = null;
+         class ix {
+           constructor(mm, xm, Qm, Xm, Om, nm, gm, Ym) {
+             this.biomeSelector = mm, this.noWaterHeightmapGenerator = xm, this.needOutsideWaterBodyDist = nm, this.ox = Ym, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+               width: 23,
+               atFlux: 800
+             }, this.lakeSettings = {
+               minRadius: 15,
+               maxRadius: 60,
+               maxRadiusAtFlux: 1700,
+               noLakeFluxCutoff: 50
+             }, this.widthOffset = 2, this.seed = void 0, this.lakeRadiusNoiseModifier = void 0, this.lakeRadiusNoiseAmplitude = void 0, this.lastReadInfo = {
+               cellX: NaN,
+               cellZ: NaN,
+               info: null
+             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Mx || (Mx = new ym.c("water cells", gm ? 800 : 60, 6e4)), this.waterBodyInfos = Mx.partition();
+ ... (8 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10241-L10249` → after: `L9161-L9167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9161-L9167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9161-L9167) · [Before (L10241-L10249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10241-L10249)

```diff
-           return {
-             centreX: Hm,
-             centreZ: Um,
-             anchorX: Hm - (mm.dimensionX >> 1),
-             anchorZ: Um - (mm.dimensionZ >> 1),
-             prefab: mm,
-             xRotationOffset: Am,
-             zRotationOffset: Dm,
-             shouldSwapXZ: Bm
+           getInfoNeededForWaterGen(mm, xm) {
+             let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+             if (!this.ox) return jx(this.needOutsideWaterBodyDist);
+             const am = this.getHydrologyWaterGenInfo(mm, xm);
+             if (!Qm) return am;
+             const Xm = this.scatteredLakes.getWaterGenInfo(mm, xm, this.needOutsideWaterBodyDist);
+             return null === Xm || Wx(am) <= Wx(Xm) ? am : Xm
```

#### 283. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10251-L10263` → after: `L9169-L9175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9169-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9169-L9175) · [Before (L10251-L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10251-L10263)

```diff
-         }
- 
-         function TU(mm, Hm) {
-           const {
-             prefab: Um
-           } = mm, dm = Um.dimensionX - 1, xm = Um.dimensionZ - 1, Am = eU(mm, 0, 0), Dm = eU(mm, dm, xm), Bm = SU(mm, 0, 0), Pm = SU(mm, dm, xm);
-           return {
-             minX: Math.min(Am, Dm),
-             maxX: Math.max(Am, Dm),
-             kH: Hm,
-             RH: Hm + Um.dimensionY - 1,
-             minZ: Math.min(Bm, Pm),
-             maxZ: Math.max(Bm, Pm)
+           columnMayHaveScatteredLakes(mm, xm, Qm) {
+             for (const {
+                 biome: am
+               }
+               of mm)
+               if (am.hasScatteredLakes) return !0;
+             return this.biomeSelector.regionMayHaveScatteredLakes(xm, Qm)
```

#### 284. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10265-L10298` → after: `L9177-L9179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9177-L9179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9177-L9179) · [Before (L10265-L10298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10265-L10298)

```diff
-         }
- 
-         function eU(mm, Hm, Um) {
-           return function(mm, Hm) {
-             null !== mm.xRotationOffset && (Hm = mm.xRotationOffset - Hm);
-             return Hm + mm.anchorX
-           }(mm, mm.shouldSwapXZ ? Um : Hm)
-         }
- 
-         function SU(mm, Hm, Um) {
-           return function(mm, Hm) {
-             null !== mm.zRotationOffset && (Hm = mm.zRotationOffset - Hm);
-             return Hm + mm.anchorZ
-           }(mm, mm.shouldSwapXZ ? Hm : Um)
-         }
-         oU.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, oU.BLOCK_ID_MAPPINGS = void 0, oU.DEFAULT_MOB_TYPE = "Draugr Zombie", oU.DEFAULT_CHEST_QUALITY = Pm.e.COMMON;
- ... (18 more removed lines; see GitHub link above)
+           getDistToScatteredLakeEdge(mm, xm, Qm) {
+             const am = this.scatteredLakes.getWaterGenInfo(mm, xm, Qm);
+             return null === am ? 1e4 : Wx(am)
```

#### 285. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10300-L10305` → after: `L9181-L9255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9181-L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9181-L9255) · [Before (L10300-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10300-L10305)

```diff
-           static initCanopyGenerationSchemaByFunction(mm, Hm) {
-             const Um = new dm.h(2 * mm + 1, [-mm, -mm]);
-             for (let dm = -mm; dm <= mm; dm++)
-               for (let xm = -mm; xm <= mm; xm++) {
-                 const mm = Hm(dm, xm);
-                 Um.set(dm, xm, mm)
+           getHydrologyWaterGenInfo(mm, xm) {
+             const Qm = [mm, xm],
+               Xm = this.getWaterInfo(mm, xm, !0);
+             let Om = 1e4,
+               nm = 0,
+               gm = 0,
+               Ym = 0,
+               cm = 0,
+               Km = 0,
+               ym = 0;
+             if (Xm.downhill) {
+               const {
+                 Ig: mm,
+                 fracAlong: xm,
+                 lineSegmentLength: em
+               } = (0, am.v)(Qm, Xm.origin, Xm.downhill.origin);
+ ... (59 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10309-L10523` → after: `L9270-L9313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9270-L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9270-L9313) · [Before (L10309-L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10309-L10523)

```diff
-           constructor(mm, Hm, Um, dm, Am) {
-             this.Bb = Um, this.seed = dm, this.blockMetadata = Am, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
-             const Dm = 1 / 30;
-             if (this.treeInfos = {
-                 [Pm.w.Maple]: {
-                   trunkBlockId: Am["Maple Log"].id,
-                   trunkBaseId: Am["Maple Log|TreeBase|Maple"].id,
-                   canopyLeavesId: Am["Maple Leaves|TreeCanopy"].id,
-                   canopyLeavesWithDropId: Am["Fruity Maple Leaves"].id,
-                   canopyType: rU.STANDARD,
-                   vineProbability: Dm
-                 },
-                 [Pm.w.Pine]: {
-                   trunkBlockId: Am["Pine Log"].id,
-                   trunkBaseId: Am["Pine Log|TreeBase|Pine"].id,
-                   canopyLeavesId: Am["Pine Leaves|TreeCanopy"].id,
- ... (199 more removed lines; see GitHub link above)
+           getCellInfo(mm, xm) {
+             if (mm === this.lastReadInfo.cellX && xm === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
+             const Qm = this.waterBodyInfos.get(mm, xm);
+             if (!(0, Ym.F)(Qm)) return this.lastReadInfo.cellX = mm, this.lastReadInfo.cellZ = xm, this.lastReadInfo.info = Qm, Qm;
+             const am = this.getCellOrigin(mm, xm),
+               Xm = this.biomeSelector.generate(am[0], am[1]),
+               Om = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(am[0], am[1], Xm),
+               nm = {
+                 origin: am,
+                 originNoWaterHeight: Om,
+                 downhill: this.getDownhillFromCell(mm, xm, Om),
+                 uphills: null,
+                 incomingFlux: null,
+                 selfFlux: this.getRainfall(am[0], am[1]),
+                 lakeInfo: new lx
+               };
+ ... (28 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10526-L10528` → after: `L9324-L9469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9324-L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9324-L9469) · [Before (L10526-L10528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10526-L10528)

```diff
-             for (const xm in this.canopyInfos) {
-               const mm = this.canopyInfos[xm];
-               if (mm.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${mm.radius} for canopy type "${xm}" is larger than tree radius ${this.maxTreeRadius}`)
+             let Xm = -1;
+             for (let Om = -1; Om <= 1; Om++)
+               for (let nm = -1; nm <= 1; nm++) {
+                 const gm = mm + Om,
+                   Ym = xm + nm,
+                   cm = Math.abs(Om) + Math.abs(nm);
+                 if (2 === cm || 0 === cm) continue;
+                 const Km = this.getCellOrigin(gm, Ym),
+                   ym = this.biomeSelector.generate(Km[0], Km[1]),
+                   em = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(Km[0], Km[1], ym),
+                   Fm = Qm - em;
+                 Fm > 0 && Fm > Xm && (Xm = Fm, am.cell[0] = gm, am.cell[1] = Ym, am.origin = Km, am.originNoWaterHeight = em)
+               }
+             return -1 !== Xm ? am : null
+           }
+           getCellOrigin(mm, xm) {
+ ... (130 more added lines; see GitHub link above)
```

#### 288. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10539-L10563` → after: `L9472-L9491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9472-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9472-L9491) · [Before (L10539-L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10539-L10563)

```diff
-           getTreesForChunk(mm, Hm, Um, dm, xm, Bm, Fm) {
-             const hm = [];
-             for (let bm = mm - this.maxTreeRadius; bm < mm + this.Bb + this.maxTreeRadius; bm++)
-               for (let mm = Hm - this.maxTreeRadius; mm < Hm + this.Bb + this.maxTreeRadius; mm++) {
-                 if (!this.treePointGen.isPoint(bm, mm)) continue;
-                 const Hm = dm.biome(bm, mm);
-                 if (null !== Hm.treeMinDist) {
-                   if (Hm.getTotalTreeChance() <= 0 && console.error("Biome", Hm, "has 0 total tree chance"), Um.getOrGenerate(bm, mm, Am.e.WaterHeight) !== Dm.s) continue;
-                   const dm = Um.getOrGenerate(bm, mm, Am.e.GroundHeight);
-                   if (Nm.isInCave(bm, dm, mm, xm)) continue;
-                   if (oU.isWithinPrefabClearing(bm, mm, Bm)) continue;
-                   if (mH.d.isNearFixedPointPrefab(bm, mm, Fm)) continue;
-                   const am = new Lm.i(`${bm}${mm}${this.seed}treeHeight`),
-                     km = VU.getTreeTypeFromBiome(Hm, am);
-                   let {
-                     height: Rm,
- ... (9 more removed lines; see GitHub link above)
+           const tm = [],
+             Jm = [],
+             Am = mm => {
+               let xm = tm.indexOf(mm);
+               if (-1 === xm) {
+                 const Qm = "object" === typeof mm && null !== mm ? function(mm) {
+                   const xm = [(0, xx.c)(mm.dimensionX), (0, xx.c)(mm.dimensionY), (0, xx.c)(mm.dimensionZ)],
+                     Qm = (0, xx.c)(mm.groundingRadius),
+                     am = (0, xx.c)(mm.yOffset),
+                     Xm = (0, xx.c)(mm.clearingRadiusSquared);
+                   if (xm.includes(null) || null === Qm || null === am || null === Xm) return null;
+                   const Om = "centre" === mm.groundingPoints,
+                     nm = [];
+                   if (!Om) {
+                     if (!Array.isArray(mm.groundingPoints)) return null;
+                     for (const xm of mm.groundingPoints) {
+ ... (4 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10566-L10573` → after: `L9494-L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9494-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9494-L9598) · [Before (L10566-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10566-L10573)

```diff
-                   hm.push({
-                     treeX: bm,
-                     treeZ: mm,
-                     trunkBase: dm + 1,
-                     height: Rm,
-                     vineDir: lm,
-                     treeType: km
-                   })
+                   const gm = mm.undergroundYInterval;
+                   let Ym = null;
+                   if (null !== gm) {
+                     if ("object" !== typeof gm || void 0 === gm) return null;
+                     const {
+                       Ax: mm,
+                       Zx: xm
+                     } = gm, Qm = (0, xx.c)(mm), am = (0, xx.c)(xm);
+                     if (null === Qm || null === am) return null;
+                     Ym = [Qm, am]
+                   }
+                   const cm = Cx(mm.chestLocations, "qualityDistribution"),
+                     Km = Cx(mm.spawnerBlockLocations, "mobTypeDistribution");
+                   return null === cm || null === Km ? null : {
+                     dims: xm,
+                     centreGrounding: Om,
+ ... (89 more added lines; see GitHub link above)
```

#### 290. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10576` → after: `L9602-L9613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9602-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9602-L9613) · [Before (L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10576)

```diff
-             return hm
+               null === cm || null !== mm && Number.isFinite(mm) && mm > 0 || (Zm = !1)
+             } else Zm = !1;
+             rm.push({
+               tables: [nm, gm],
+               lakeEdgeMax: Qm,
+               maxRelief: Ym,
+               clearsSinkholes: xm,
+               treeMinDist: null !== cm && void 0 !== cm ? cm : null,
+               densityDist: (null !== cm && void 0 !== cm ? cm : 0) || Sm,
+               treeChances: Km,
+               totalTreeChance: ym
+             })
```

#### 291. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10578-L10586` → after: `L9615-L9650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9615-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9615-L9650) · [Before (L10578-L10586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10578-L10586)

```diff
-           getRandTreeInfo(mm, Hm) {
-             var Um, dm;
-             const xm = this.treeInfos[Hm],
-               Am = null !== (Um = xm.minHeight) && void 0 !== Um ? Um : this.minTreeHeight,
-               Dm = null !== (dm = xm.maxHeight) && void 0 !== dm ? dm : this.maxTreeHeight;
-             return {
-               height: Math.floor(mm.next() * (Dm - Am)) + Am,
-               vineDir: mm.next() < xm.vineProbability ? Math.floor(4 * mm.next()) : -1
-             }
+           const dm = {
+               seed: Fm,
+               prefabRadius: bm,
+               wG: um,
+               rotation: Vm.spec,
+               mirror: Dm.spec,
+               rotationValues: Vm.values,
+               mirrorValues: Dm.values,
+               prefabs: Jm,
+               zx: rm,
+               treePoints: null !== (Qm = null === km || void 0 === km ? void 0 : km.cells) && void 0 !== Qm ? Qm : {
+                 seed: Fm,
+                 gridSize: 128,
+                 minDistance: 6,
+                 shapeSize: 126
+               },
+ ... (20 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10588-L10593` → after: `L9652-L9664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9652-L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9652-L9664) · [Before (L10588-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10588-L10593)

```diff
-           static getTreeTypeFromBiome(mm, Hm) {
-             const Um = Math.floor(Hm.next() * mm.getTotalTreeChance());
-             let dm = 0,
-               xm = 0;
-             for (; dm <= Um;) dm += mm.treeChances[xm].chance, xm++;
-             return mm.treeChances[xm - 1].treeType
+         }
+ 
+         function mQ(mm) {
+           const xm = [];
+           if (null === mm) return xm;
+           const Qm = Math.max(-1, ...Object.keys(mm).map(Number));
+           for (let Xm = 0; Xm <= Qm; Xm++) {
+             var am;
+             xm.push(null !== (am = mm[Xm]) && void 0 !== am ? am : {
+               minHeight: 0,
+               maxHeight: 0,
+               vineProbability: 0
+             })
```

#### 293. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10595-L10604` → after: `L9666-L9702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9666-L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9666-L9702) · [Before (L10595-L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10595-L10604)

```diff
-           addTreesToChunk(mm, Hm, Um, dm, xm) {
-             for (const Am of xm) {
-               const xm = new Lm.i(`${Am.treeX}|${Am.treeZ}|${Am.trunkBase}|tree`);
-               if (Am.treeType === Pm.w.Dead || Am.treeType === Pm.w.FallenLog) {
-                 this.addDeadTreeToChunk(mm, Hm, Um, dm, Am, xm);
-                 continue
-               }
-               const Dm = this.addTreeCanopyToChunk(mm, Hm, Um, dm, Am, xm);
-               this.addTreeTrunkToChunk(mm, Hm, Um, dm, Am, Dm)
-             }
+           return xm
+         }
+ 
+         function xQ(mm) {
+           return JSON.stringify(mm).slice(1, -1)
+         }
+ 
+         function QQ(mm) {
+           if (!Gx(mm, cm.k, ["sample"])) return null;
+           const xm = mm.uniformRealDistribution;
+           if (!Gx(xm, cm.m, ["sample"])) return null;
+           const {
+             multiplier: Qm,
+             offset: am
+           } = xm, Xm = (0, xx.c)(Qm), Om = (0, xx.c)(am);
+           return null !== Xm && null !== Om && Number.isFinite(Xm) && Number.isFinite(Om) ? {
+ ... (21 more added lines; see GitHub link above)
```

#### 294. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10606-L10630` → after: `L9704-L9735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9704-L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9704-L9735) · [Before (L10606-L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10606-L10630)

```diff
-           addDeadTreeToChunk(mm, Hm, Um, dm, xm, Am) {
-             const Dm = this.deadWoodIds[Math.floor(Am.next() * this.deadWoodIds.length)],
-               {
-                 treeX: Bm,
-                 treeZ: Lm,
-                 trunkBase: Fm,
-                 height: hm
-               } = xm,
-               bm = (xm, Am, Bm) => {
-                 xm >= Hm && xm < Hm + this.Bb && Am >= Um && Am < Um + this.Bb && Bm >= dm && Bm < dm + this.Bb && mm.set(xm - Hm, Am - Um, Bm - dm, Dm)
-               };
-             if (xm.treeType === Pm.w.FallenLog) {
-               if (hm <= 1) return void bm(Bm, Fm, Lm);
-               for (let mm = -1; mm < hm - 1; mm++) bm(0 === xm.vineDir ? Bm + mm : Bm, Fm, 0 === xm.vineDir ? Lm : Lm + mm);
-               return
-             }
- ... (9 more removed lines; see GitHub link above)
+           const gm = xm.getPossibleEnchantmentsForItem(Qm);
+           return Array.isArray(gm) && new Set(gm).size === gm.length && gm.every((mm => "string" === typeof mm && ! function(mm) {
+             return /^(0|[1-9][0-9]*)$/.test(mm) && Number(mm) < 2 ** 32 - 1
+           }(mm))) ? {
+             name: xQ(Qm),
+             amount: Om,
+             mob: nm,
+             perks: gm.map(xQ)
+           } : null
+         }
+ 
+         function XQ(mm, xm) {
+           if (!Gx(mm, eQ, ["sample", "getEnchantmentAttributesForItem"])) return null;
+           const {
+             itemCategoryDistributions: Qm,
+             shouldEnchantDistribution: am,
+ ... (16 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10632` → after: `L9737-L9741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9737-L9741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9737-L9741) · [Before (L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10632)

```diff
-             Am.next() < .35 && bm(Bm, Fm + hm, Lm)
+             gm.push({
+               numItems: mm,
+               Ig: Qm.spec,
+               items: am
+             })
```

#### 296. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10634-L10654` → after: `L9743-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9743-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9743-L9813) · [Before (L10634-L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10634-L10654)

```diff
-           addTreeCanopyToChunk(mm, Hm, Um, dm, xm, Am) {
-             const Dm = xm.treeX,
-               Bm = xm.treeZ,
-               Pm = xm.trunkBase,
-               Lm = Pm + xm.height - 1,
-               Fm = this.treeInfos[xm.treeType],
-               hm = this.canopyInfos[Fm.canopyType],
-               bm = Pm + xm.height + hm.canopyBottomOffset,
-               am = Pm + xm.height + hm.canopyTopOffset,
-               km = Math.max(bm, Um),
-               Rm = Math.min(am, Um + this.Bb - 1);
-             if (Rm < km) return bm;
-             const lm = Math.max(Dm - hm.radius, Hm),
-               Im = Math.min(Dm + hm.radius, Hm + this.Bb - 1);
-             if (lm > Im) return bm;
-             const Nm = Math.max(Bm - hm.radius, dm),
- ... (5 more removed lines; see GitHub link above)
+           return {
+             categories: gm,
+             enchantProbability: Om,
+             tier: xQ(Xm),
+             enchantments: nm
+           }
+         }
+ 
+         function OQ() {
+           const mm = cQ();
+           if (void 0 === mm || !Gx(mm, Tm, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== sm || ! function() {
+               let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rm;
+               const xm = [],
+                 Qm = Uint8Array.from({
+                   length: 34
+                 }, ((mm, xm) => 7 * xm + 3)),
+ ... (55 more added lines; see GitHub link above)
```

#### 297. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10656-L10665` → after: `L9815-L9821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9815-L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9815-L9821) · [Before (L10656-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10656-L10665)

```diff
-           addStandardCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
-             for (let Nm = Dm; Nm <= Bm; Nm++) {
-               const Dm = Nm - xm;
-               for (let xm = am; xm <= km; xm++) {
-                 let Bm;
-                 Bm = xm === Rm ? gU.TOP : xm === Rm - 1 ? gU.MIDDLE : gU.BOTTOM;
-                 const am = lm[Bm];
-                 for (let km = Pm; km <= Lm; km++) {
-                   const Bm = km - Am;
-                   this.applyCanopyGenerationSchema(mm, Hm, Um, dm, Nm, xm, km, Fm, hm, bm, Dm, Bm, am, Im)
+           sample(mm) {
+             const xm = `${KQ.sample(mm)} ${this.mobType}`;
+             return {
+               customDisplayName: xm,
+               customAttributes: {
+                 mobSettings: {
+                   name: xm
```

#### 298. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10670-L10685` → after: `L9826-L9876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9826-L9876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9826-L9876) · [Before (L10670-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10670-L10685)

```diff
-           addFrilledCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
-             const Nm = Im.next() < .7;
-             for (let sm = Dm; sm <= Bm; sm++) {
-               const Dm = sm - xm;
-               for (let xm = am; xm <= km; xm++) {
-                 const Bm = Rm - xm;
-                 let am;
-                 if (0 === Bm) am = gU.TOP;
-                 else if (2 === Bm) {
-                   if (!Nm) continue;
-                   am = gU.LOWER_MIDDLE
-                 } else am = 4 === Bm ? gU.BOTTOM : gU.UPPER_MIDDLE;
-                 const km = lm[am];
-                 for (let Rm = Pm; Rm <= Lm; Rm++) {
-                   const Bm = Rm - Am;
-                   this.applyCanopyGenerationSchema(mm, Hm, Um, dm, sm, xm, Rm, Fm, hm, bm, Dm, Bm, km, Im)
+         }
+         class eQ {
+           constructor(mm) {
+             this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
+             const xm = [];
+             for (const am of mm.itemCategories) {
+               const mm = new cm.k(am.minItems, am.maxItems + 1),
+                 Xm = [];
+               for (const xm of am.items) {
+                 var Qm;
+                 const mm = xm.amount ? new cm.k(xm.amount.min, xm.amount.max + 1) : null,
+                   am = null !== (Qm = xm.itemAttributesDistribution) && void 0 !== Qm ? Qm : null;
+                 Xm.push({
+                   weight: xm.frequency,
+                   value: {
+                     name: xm.name,
+ ... (35 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10689-L10701` → after: `L9880-L10110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9880-L10110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9880-L10110) · [Before (L10689-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10689-L10701)

```diff
-           }
-           addTallOrDroopyCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
-             for (let Nm = Dm; Nm <= Bm; Nm++) {
-               const Dm = Nm - xm;
-               for (let xm = am; xm <= km; xm++) {
-                 let Bm;
-                 Bm = xm === Rm ? gU.TOP : xm === Rm - 1 ? gU.UPPER_MIDDLE : xm === Rm - 2 ? gU.LOWER_MIDDLE : gU.BOTTOM;
-                 const am = lm[Bm];
-                 for (let km = Pm; km <= Lm; km++) {
-                   const Bm = km - Am;
-                   this.applyCanopyGenerationSchema(mm, Hm, Um, dm, Nm, xm, km, Fm, hm, bm, Dm, Bm, am, Im)
-                 }
-               }
+             return (0, cm.q)(Qm, mm), Qm
+           }
+           getEnchantmentAttributesForItem(mm, xm, Qm) {
+             if (!this.shouldEnchantDistribution.sample(mm)) return null;
+             const am = YQ.getPossibleEnchantmentsForItem(Qm);
+             return 0 === am.length ? null : YQ.chooseRandomEnchantmentAttributes(mm, this.enchantmentTier, am, xm())
+           }
+         }
+ 
+         function FQ(mm, xm) {
+           let Qm = 0;
+           for (const Om of mm) Qm += Om.frequency;
+           const am = xm / Qm,
+             Xm = [];
+           for (const Om of mm) Xm.push({
+             ...Om,
+ ... (215 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10703-L10715` → after: `L10112-L10117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10112-L10117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10112-L10117) · [Before (L10703-L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10703-L10715)

```diff
-           }
-           addFlatCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
-             for (let Nm = Dm; Nm <= Bm; Nm++) {
-               const Dm = Nm - xm;
-               for (let xm = am; xm <= km; xm++) {
-                 let Bm;
-                 xm === Rm ? Bm = gU.TOP : xm === Rm - 1 && (Bm = gU.UPPER_MIDDLE);
-                 const am = lm[Bm];
-                 for (let km = Pm; km <= Lm; km++) {
-                   const Bm = km - Am;
-                   this.applyCanopyGenerationSchema(mm, Hm, Um, dm, Nm, xm, km, Fm, hm, bm, Dm, Bm, am, Im)
-                 }
-               }
+           }, {
+             name: "Bricks",
+             frequency: .5,
+             amount: {
+               min: 15,
+               max: 40
```

#### 301. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10717-L10727` → after: `L10119-L10124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10119-L10124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10119-L10124) · [Before (L10717-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10717-L10727)

```diff
-           }
-           applyCanopyGenerationSchema(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am) {
-             if (Am <= Bm && 0 === Fm && 0 === hm) return;
-             let km;
-             const Rm = bm.get(Fm, hm);
-             if (Rm === EU.ALWAYS) km = Pm;
-             else {
-               if (Rm === EU.NEVER) return;
-               if (Rm !== EU.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Rm}`);
-               if (!(am.next() < .8)) return;
-               km = Pm
+           }, {
+             name: "Chalk",
+             frequency: .5,
+             amount: {
+               min: 15,
+               max: 40
```

#### 302. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10729` → after: `L10126-L10150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10126-L10150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10126-L10150) · [Before (L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10729)

```diff
-             null !== Lm && am.next() < 1 / 15 && (km = Lm), mm.set(xm - Hm, Am - Um, Dm - dm, km)
+           }], mm)
+         }
+ 
+         function oQ(mm) {
+           const xm = [
+               ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Re … [truncated]
+               ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
+               ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned C … [truncated]
+               ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Cl … [truncated]
+               ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "B … [truncated]
+               ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone",  … [truncated]
+               ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
+             ],
+             Qm = [];
+           for (const Om of xm) {
+             const mm = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10731-L10745` → after: `L10152-L10159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10152-L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10152-L10159) · [Before (L10731-L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10731-L10745)

```diff
-           addTreeTrunkToChunk(mm, Hm, Um, dm, xm, Am) {
-             const Dm = Hm + this.Bb,
-               Bm = Um + this.Bb,
-               Pm = dm + this.Bb,
-               Lm = xm.treeX,
-               Fm = xm.trunkBase,
-               hm = xm.treeZ,
-               bm = this.treeInfos[xm.treeType],
-               am = Hm <= Lm && Lm < Dm && dm <= hm && hm < Pm,
-               km = Um <= Fm && Fm < Bm,
-               Rm = Math.max(Fm + 1, Um),
-               lm = Math.min(Fm + xm.height, Bm) - 1;
-             if (Am = Math.min(Am, Bm), am) {
-               km && mm.set(Lm - Hm, Fm - Um, hm - dm, bm.trunkBaseId);
-               for (let xm = Rm; xm <= lm; xm++) mm.set(Lm - Hm, xm - Um, hm - dm, bm.trunkBlockId)
+           const am = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
+             Xm = [];
+           for (const Om of am) Xm.push({
+             name: Om,
+             frequency: 1,
+             amount: {
+               min: 1,
+               max: 1
```

#### 304. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10747-L10756` → after: `L10161-L10202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10161-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10161-L10202) · [Before (L10747-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10747-L10756)

```diff
-             const Im = xm.vineDir;
-             if (-1 === Im) return;
-             let Nm, sm = 0,
-               pm = 0;
-             0 === Im ? (sm = -1, Nm = this.blockMetadata["Vines|meta|rot4"].id) : 1 === Im ? (pm = 1, Nm = this.blockMetadata.Vines.id) : 2 === Im ? (sm = 1, Nm = this.blockMetadata["Vines|meta|rot2"].id) : 3 === Im && (pm = -1, Nm = this.blockMetadata["Vines|meta|rot3"].id);
-             const Mm = Lm + sm,
-               Km = hm + pm;
-             if (!(Mm < Hm || Mm >= Dm || Km < dm || Km >= Pm)) {
-               km && mm.set(Mm - Hm, Fm - Um, Km - dm, Nm);
-               for (let xm = Rm; xm < Am; xm++) mm.set(Mm - Hm, xm - Um, Km - dm, Nm)
+           });
+           return [...FQ(Qm, .999 * mm), ...FQ(Xm, .001 * mm)]
+         }
+ 
+         function SQ(mm, xm) {
+           return FQ([{
+             name: `${mm} Pickaxe`,
+             frequency: 1,
+             amount: null
+           }, {
+             name: `${mm} Axe`,
+             frequency: .9,
+             amount: null
+           }, {
+             name: `${mm} Spade`,
+             frequency: .7,
+ ... (26 more added lines; see GitHub link above)
```

#### 305. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10758-L10767` → after: `L10204-L10205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10204-L10205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10204-L10205) · [Before (L10758-L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10758-L10767)

```diff
-           }
-           getAllBlocksForTree(mm) {
-             const Hm = this.Bb >> 1,
-               Um = mm.treeX - Hm,
-               dm = mm.trunkBase,
-               xm = mm.treeZ - Hm,
-               Am = [],
-               Dm = new WU(Am, Um, dm, xm);
-             return this.addTreesToChunk(Dm, Um, dm, xm, [mm]), Am
-           }
+           });
+           return Qm.push(...FQ(Xm, xm)), FQ(Qm, mm)
```

#### 306. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10769-L10780` → after: `L10207-L10254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10207-L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10207-L10254) · [Before (L10769-L10780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10769-L10780)

```diff
-         class WU {
-           constructor(mm, Hm, Um, dm) {
-             this.treeBlocks = mm, this.startX = Hm, this.startY = Um, this.startZ = dm
-           }
-           set(mm, Hm, Um, dm) {
-             this.treeBlocks.push({
-               x: mm + this.startX,
-               y: Hm + this.startY,
-               z: Um + this.startZ,
-               id: dm
-             })
-           }
+ 
+         function rQ(mm, xm) {
+           return FQ([{
+             name: `${mm} Sword`,
+             frequency: .75,
+             amount: null
+           }, {
+             name: `${mm} Bow`,
+             frequency: .6,
+             amount: null
+           }, {
+             name: `${mm} Crossbow`,
+             frequency: .15,
+             amount: null
+           }, ...TQ(1, {
+             [bQ.WOOD]: .05,
+ ... (32 more added lines; see GitHub link above)
```

#### 307. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10782-L10830` → after: `L10256-L10469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10256-L10469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10256-L10469) · [Before (L10782-L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10782-L10830)

```diff
-         class OU {
-           constructor(mm, Hm, Um, dm, Am, Dm, Bm, Pm) {
-             this.prefabGenerator = dm, this.seed = void 0, this.Bb = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
-           }
-           fillChunk(mm, Hm, Um, dm, xm) {
-             var Am, Bm;
-             if (Um + this.Bb <= Dm.v.bedrockLevel) return {
-               specialBlocks: []
-             };
-             const Pm = null !== (Am = null === (Bm = this.nativeFill) || void 0 === Bm ? void 0 : Bm.fill(mm, Hm, Um, dm, xm)) && void 0 !== Am ? Am : "none";
-             if ("object" === typeof Pm) return {
-               specialBlocks: Pm
-             };
-             "none" === Pm && this.fillBaseJs(mm, Hm, Um, dm, xm);
-             const Lm = new cm.d;
-             this.fillPrefabsJs(mm, Hm, Um, dm, xm.chunkPrefabs, Lm), this.fillOverlaysJs(mm, Hm, Um, dm, xm), this.fillFixedPointPrefabsJs(mm, Hm, Um, dm, xm.fixedPointPrefabsForChunk);
- ... (33 more removed lines; see GitHub link above)
+         const sQ = {
+           [Ym.c.COMMON]: new eQ({
+             enchantmentTier: "Tier 1",
+             enchantmentProbability: 1,
+             itemCategories: [{
+               minItems: 1,
+               maxItems: 2,
+               items: JQ(1)
+             }, {
+               minItems: 2,
+               maxItems: 3,
+               items: AQ(1)
+             }, {
+               minItems: 2,
+               maxItems: 3,
+               items: ZQ(1)
+ ... (198 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10832-L10861` → after: `L10471-L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10471-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10471-L10476) · [Before (L10832-L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10832-L10861)

```diff
-                 }
-             if (km + 1 >= Um && am - 4 < Um + this.Bb)
-               for (let Dm = Hm; Dm < Hm + this.Bb; Dm++)
-                 for (let xm = dm; xm < dm + this.Bb; xm++) {
-                   const Pm = Fm.biomeIds.get(Dm, xm),
-                     Lm = this.biomeSelector.getBiomeFromId(Pm),
-                     hm = Bm.get(Dm, xm, Am.e.GroundHeight),
-                     bm = Math.min(hm, Um + this.Bb);
-                   for (let Am = Math.max(hm - 4, Um); Am < bm; Am++) mm.set(Dm - Hm, Am - Um, xm - dm, Lm.getLowsoilBlockType(Dm, Am, xm, hm))
-                 }
-             const Rm = bm.banks;
-             for (let Am = 0; Am < Rm.length; Am += 3) {
-               const Hm = Rm[Am],
-                 dm = Rm[Am + 1] - Um,
-                 xm = Rm[Am + 2];
-               for (let Um = Math.max(dm - 4, 0); Um < Math.min(dm, this.Bb); Um++) mm.set(Hm, Um, xm, this.dirtId);
- ... (14 more removed lines; see GitHub link above)
+                 }, {
+                   name: "Fireball",
+                   frequency: 1,
+                   amount: {
+                     min: 4,
+                     max: 9
```

#### 309. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10863-L10881` → after: `L10478-L10483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10478-L10483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10478-L10483) · [Before (L10863-L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10863-L10881)

```diff
-                 }
-             }
-             if (km - 4 >= Um && this.oreGenerator.addOresToChunk(mm, Hm, Um, dm, 4, Bm, Lm), km >= Um && (Nm.addCavesToChunk(mm, Hm, Um, dm, Bm, Pm), pH.addCaveDecorationsToChunk(mm, Hm, Um, dm, this.Bb, hm)), Dm.v.bedrockLevel >= Um && Dm.v.bedrockLevel < Um + this.Bb)
-               for (let Am = Hm; Am < Hm + this.Bb; Am++)
-                 for (let xm = dm; xm < dm + this.Bb; xm++) mm.set(Am - Hm, Dm.v.bedrockLevel - Um, xm - dm, this.bedrockId);
-             this.addSurfaceBlocks(mm, Um, bm.flora)
-           }
-           fillPrefabsJs(mm, Hm, Um, dm, xm, Am) {
-             for (const Dm of xm) {
-               const xm = Dm.worldBox,
-                 Bm = Math.min(Hm + this.Bb - 1, xm.maxX),
-                 Pm = Math.min(Um + this.Bb - 1, xm.RH),
-                 Lm = Math.min(dm + this.Bb - 1, xm.maxZ),
-                 Fm = this.prefabGenerator.getDecodedPrefabSchematic(Dm.prefab);
-               for (let hm = Math.max(Hm, xm.minX); hm <= Bm; hm++)
-                 for (let Bm = Math.max(Um, xm.kH); Bm <= Pm; Bm++)
- ... (3 more removed lines; see GitHub link above)
+                 }, {
+                   name: "Iceball",
+                   frequency: 1,
+                   amount: {
+                     min: 4,
+                     max: 9
```

#### 310. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10883-L10931` → after: `L10485-L10490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10485-L10490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10485-L10490) · [Before (L10883-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10883-L10931)

```diff
-             }
-           }
-           fillOverlaysJs(mm, Hm, Um, xm, Bm) {
-             const {
-               heightmapVals: Pm,
-               treesForChunk: Fm,
-               biomeInfos: hm,
-               surface: bm
-             } = Bm, am = bm.minTerrainHeight, km = bm.maxTerrainHeight, Rm = bm.hasWater;
-             km + this.treeGenerator.maxTreeHeight >= Um && this.treeGenerator.addTreesToChunk(mm, Hm, Um, xm, Fm);
-             const lm = bm.water;
-             for (let dm = 0; dm < lm.length; dm += 5) {
-               const Hm = lm[dm],
-                 xm = lm[dm + 1],
-                 Am = lm[dm + 2] - Um,
-                 Dm = lm[dm + 3] - Um;
- ... (33 more removed lines; see GitHub link above)
+                 }, {
+                   name: "Bouncy Bomb",
+                   frequency: 1,
+                   amount: {
+                     min: 4,
+                     max: 9
```

#### 311. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10935-L11167` → after: `L10517-L10541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10517-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10517-L10541) · [Before (L10935-L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10935-L11167)

```diff
-           addSurfaceBlocks(mm, Hm, Um) {
-             for (let dm = 0; dm < Um.length; dm += 4) {
-               const xm = Um[dm + 1] - Hm;
-               xm >= 0 && xm < this.Bb && mm.set(Um[dm], xm, Um[dm + 2], Um[dm + 3])
-             }
-           }
-         }
-         var fU = Um(66929);
-         class GU {
-           constructor(mm) {
-             this.closest = mm
-           }
-           biome(mm, Hm) {
-             return this.closest.getOrGenerate(mm, Hm)[0].biome
-           }
-           biomeId(mm, Hm) {
- ... (217 more removed lines; see GitHub link above)
+           jsChestStr() {
+             const mm = `${this.seed}|${this.x}|${this.y}|${this.z}`,
+               xm = new cm.h(`${mm}|lootChestIds`),
+               Qm = Rm(Hm, 21, (mm => Uint8Array.from({
+                 length: mm
+               }, (() => Math.floor(256 * xm.next()))))),
+               am = this.lootChestInventoryDistribution.sample(new cm.h(`${mm}|lootChest`), Qm);
+             return (0, Ym.x)(am)
+           }
+         }
+         class hQ {
+           constructor(mm) {
+             this.seed = void 0, this.vy = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot … [truncated]
+             const {
+               seed: xm,
+               vy: Qm,
+ ... (9 more added lines; see GitHub link above)
```

#### 312. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11176-L11187` → after: `L10544-L10556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10544-L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10544-L10556) · [Before (L11176-L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11176-L11187)

```diff
-             }(dm),
-             Rm = function(mm) {
-               const Hm = (0, HH.g)(mm.pointGenerator),
-                 Um = (0, HH.e)(mm.lakeRadiusNoiseModifier),
-                 dm = dd({
-                   minRadius: mm.minRadius,
-                   maxRadius: mm.maxRadius,
-                   minGapFromHydrologyWater: mm.minGapFromHydrologyWater,
-                   needOutsideWaterDist: mm.needOutsideWaterDist,
-                   lakeRadiusNoiseAmplitude: mm.lakeRadiusNoiseAmplitude
-                 });
-               if (mm.constructor !== rH || null === Hm || null === Um || "string" !== typeof mm.seed || null === dm) return null;
+             }(xm))) : null, this.invisibleSolidBlockId = am["Invisible Solid"].id, this.emptySpawnerBlockId = am["Empty Spawner Block"].id, this.chestToLootChestBlockId = new om.e({
+               [am.Chest.id]: am["Loot Chest"].id,
+               [am["Chest|meta|rot2"].id]: am["Loot Chest|meta|rot2"].id,
+               [am["Chest|meta|rot3"].id]: am["Loot Chest|meta|rot3"].id,
+               [am["Chest|meta|rot4"].id]: am["Loot Chest|meta|rot4"].id
+             }, "number");
+             const cm = {};
+             for (const Xm of Om.l) cm[Xm] = am[`${Xm} Spawner Block`].id;
+             this.mobTypeToSpawnerBlockId = cm, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[hQ.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(gm / 2);
+             const Km = {};
+             for (const Om in Ym) {
+               const mm = Number(Om);
+               Km[mm] = {};
```

#### 313. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11189-L11197` → after: `L10558-L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10558-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10558-L10568) · [Before (L11189-L11197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11189-L11197)

```diff
-                 lakeRadiusNoiseAmplitude: xm,
-                 ...Am
-               } = dm;
-               return {
-                 seed: mm.seed,
-                 points: Hm,
-                 ...Am,
-                 lakeRadiusNoise: Um,
-                 lakeRadiusNoiseAmplitude: xm
+                 densitySettings: am
+               } = Ym[mm];
+               for (const Om in am) {
+                 const nm = Number(Om),
+                   gm = am[nm];
+                 let Ym = null;
+                 if (null !== gm) {
+                   const am = Math.ceil(400 / gm.minDistanceBetweenPrefabs);
+                   Ym = new Xm.d(`prefab|${mm}|${nm}`, gm.minDistanceBetweenPrefabs, !1, !0, xm, am, Qm, null, !0)
+                 }
+                 Km[mm][nm] = Ym
```

#### 314. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11199-L11215` → after: `L10570-L10571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10570-L10571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10570-L10571) · [Before (L11199-L11215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11199-L11215)

```diff
-             }(dm.scatteredLakes),
-             lm = (0, HH.d)(Hm.biomesTotalFrequency),
-             Im = (0, HH.d)(Hm.biomeOffsetBound);
-           return null === Fm || null === hm || null === bm || null === am || null === km || null === Rm || null === lm || null === Im || null !== Bm && null === Lm ? null : {
-             seed: Hm.seed,
-             JH: Am,
-             entries: Dm,
-             biomesTotalFrequency: lm,
-             biomePoints: Fm,
-             biomeOffset: hm,
-             biomeOffsetBound: Im,
-             globalOffset: bm,
-             perturb: am,
-             IH: Boolean(dm.IH),
-             water: km,
-             scatteredLakes: Rm,
- ... (1 more removed lines; see GitHub link above)
+             }
+             this.prefabCentrePointGeneratorPerDensityPerType = Km
```

#### 315. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11217-L11231` → after: `L10573-L10582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10573-L10582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10573-L10582) · [Before (L11217-L11231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11217-L11231)

```diff
-         }
-         const Dd = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
-           Bd = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];
- 
-         function Pd(mm) {
-           const {
-             seed: Hm,
-             spanWaterId: Um,
-             stillWaterId: dm,
-             sandId: xm,
-             clayId: Am,
-             chalkId: Dm
-           } = mm, Bm = function(mm) {
-             const Hm = mm;
-             if (!CH(mm, VU, Bd) || Hm.Bb !== tH || !Array.isArray(Hm.deadWoodIds)) return null;
+           static isWithinPrefabClearing(mm, xm, Qm) {
+             for (const am of Qm) {
+               if ((mm - am.centreX) ** 2 + (xm - am.centreZ) ** 2 < am.prefab.clearingRadiusSquared) return !0
+             }
+             return !1
+           }
+           prefabRandomAt(mm, xm) {
+             return new cm.h(`${mm}|${xm}|${this.seed}|prefabGenerator`)
+           }
+           getLootPrefabCentres(mm, xm, Qm, am, Xm) {
```

#### 316. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11233-L11251` → after: `L10584-L10602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10584-L10602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10584-L10602) · [Before (L11233-L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11233-L11251)

```diff
-             for (let Dm = 0; Dm < 5; Dm++) {
-               const mm = Hm.canopyInfos[Dm];
-               if (void 0 === mm) return null;
-               const {
-                 canopyBottomOffset: xm,
-                 canopyTopOffset: Am,
-                 radius: Bm,
-                 canopyLevelToGenerationSchema: Pm
-               } = mm;
-               if (![Bm, xm, Am].every(Number.isInteger)) return null;
-               const Lm = [];
-               for (let Hm = 0; Hm < 5; Hm++) {
-                 var dm;
-                 const mm = null !== (dm = Pm[Hm]) && void 0 !== dm ? dm : null,
-                   Um = [];
-                 if (null !== mm)
- ... (3 more removed lines; see GitHub link above)
+             for (const nm in this.prefabCentrePointGeneratorPerDensityPerType) {
+               const gm = Number(nm),
+                 Ym = this.prefabCentrePointGeneratorPerDensityPerType[gm];
+               for (const nm in Ym) {
+                 const cm = Number(nm),
+                   Km = Ym[cm];
+                 if (null === Km) continue;
+                 const ym = Km.gridSize;
+                 for (let nm = Math.floor(mm / ym); nm <= Math.floor((Qm - 1) / ym); nm++)
+                   for (let Ym = Math.floor(xm / ym); Ym <= Math.floor((am - 1) / ym); Ym++)
+                     for (const [ym, em] of Km.getCell(nm, Ym).points) {
+                       if (ym < mm || ym >= Qm || em < xm || em >= am) continue;
+                       const nm = Xm.generate(ym, em)[0].biome.getRandomPrefab(this.prefabRandomAt(ym, em), gm, cm);
+                       null !== nm && nm.chestLocations.length > 0 && Om.push({
+                         x: ym,
+                         z: em,
+ ... (3 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11260-L11276` → after: `L10605-L10652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10605-L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10605-L10652) · [Before (L11260-L11276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11260-L11276)

```diff
-             const xm = [];
-             for (const Dm of Object.keys(Hm.treeInfos)) {
-               const {
-                 trunkBlockId: mm,
-                 trunkBaseId: dm,
-                 canopyLeavesId: Am,
-                 canopyLeavesWithDropId: Bm,
-                 canopyType: Pm
-               } = Hm.treeInfos[Dm], Lm = Number(Dm);
-               if (!Number.isInteger(Lm) || Lm < 0 || Lm > 255 || !Um[Pm] || void 0 === Bm) return null;
-               for (; xm.length <= Lm;) xm.push(null);
-               xm[Lm] = {
-                 trunk: ZH(mm),
-                 trunkBase: ZH(dm),
-                 leaves: ZH(Am),
-                 leavesWithDrop: null === Bm ? null : ZH(Bm),
- ... (1 more removed lines; see GitHub link above)
+             return Om
+           }
+           getPrefabsForChunk(mm, xm, Qm, am, Xm, nm, gm) {
+             const Ym = [],
+               cm = this.vy >> 1,
+               Km = mm - this.prefabRadius,
+               ym = mm + this.vy + this.prefabRadius,
+               em = xm - this.prefabRadius,
+               Fm = xm + this.vy + this.prefabRadius;
+             for (const bm in this.prefabCentrePointGeneratorPerDensityPerType) {
+               const Vm = Number(bm),
+                 Dm = this.prefabCentrePointGeneratorPerDensityPerType[Vm];
+               for (const bm in Dm) {
+                 const um = Number(bm),
+                   Pm = Dm[um];
+                 if (null === Pm) continue;
+ ... (32 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11279-L11283` → after: `L10655-L10665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10655-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10655-L10665) · [Before (L11279-L11283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11279-L11283)

```diff
-             const Am = [];
-             for (const Dm of Dd) {
-               const mm = Hm.blockMetadata[Dm];
-               if (void 0 === mm || null === mm) return null;
-               Am.push(ZH(mm.id))
+             return Ym
+           }
+           prefabAtPoint(mm, xm, Qm, am, Xm, Om) {
+             const nm = mm.prefab,
+               gm = new Sm.b;
+             for (let Km = 0; Km < nm.chestLocations.length; Km++) {
+               const xm = nm.chestLocations[Km],
+                 Qm = EQ(mm, xm.localX, xm.localZ),
+                 Om = BQ(mm, xm.localX, xm.localZ),
+                 Ym = am + xm.localY;
+               gm.set(Qm, Ym, Om, Xm[Km])
```

#### 319. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11285-L11292` → after: `L10667-L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10667-L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10667-L10683) · [Before (L11285-L11292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11285-L11292)

```diff
-             return {
-               maxHeight: mm.maxTreeHeight,
-               types: xm,
-               canopies: Um,
-               dead: Pm.w.Dead,
-               fallenLog: Pm.w.FallenLog,
-               deadWoods: Hm.deadWoodIds.map(ZH),
-               vines: Am
+             const Ym = new Sm.b;
+             for (let Km = 0; Km < nm.spawnerBlockLocations.length; Km++) {
+               const xm = nm.spawnerBlockLocations[Km],
+                 Qm = EQ(mm, xm.localX, xm.localZ),
+                 Xm = BQ(mm, xm.localX, xm.localZ),
+                 gm = am + xm.localY,
+                 cm = this.mobTypeToSpawnerBlockId[Om[Km]];
+               Ym.set(Qm, gm, Xm, cm)
+             }
+             let cm = null;
+             return (0 !== xm || Qm) && (cm = hQ.BLOCK_ID_MAPPINGS.getBlockIdMapping(xm, Qm)), {
+               ...mm,
+               anchorY: am,
+               chestLocationToQuality: gm,
+               spawnerBlockLocationToBlockId: Ym,
+               blockIdMapping: cm,
+ ... (1 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11357-L11362` → after: `L10686-L10694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10686-L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10686-L10694) · [Before (L11357-L11362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11357-L11362)

```diff
-           lookIndex(mm, Hm) {
-             if (null === this.shared) {
-               const mm = Uint16Array.from(this.prefabGenerator.specialBlockIds());
-               this.shared = {
-                 special: mm,
-                 looks: Rd(this.backend, mm)
+           static footprintRelief(mm, xm, Qm, am, Xm) {
+             let nm = 1 / 0,
+               gm = -1 / 0;
+             const Ym = Qm >> 1,
+               cm = am >> 1;
+             for (let Km = -Ym; Km <= Ym; Km += Math.max(1, Ym))
+               for (let Qm = -cm; Qm <= cm; Qm += Math.max(1, cm)) {
+                 const am = Xm.getOrGenerate(mm + Km, xm + Qm, Om.d.GroundHeight);
+                 nm = Math.min(nm, am), gm = Math.max(gm, am)
```

#### 321. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11364-L11381` → after: `L10696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10696) · [Before (L11364-L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11364-L11381)

```diff
-             }
-             const {
-               shared: Um
-             } = this;
-             let dm = Um.looks.get(mm);
-             void 0 === dm && (dm = new Map, Um.looks.set(mm, dm));
-             let xm = dm.get(Hm);
-             if (void 0 === xm) {
-               const {
-                 backend: Am,
-                 methods: Dm
-               } = this, Bm = Hm === bd ? hd : Um.special, Pm = Hm === bd || null === Hm ? hd : Hm;
-               xm = new bm.b(Am, (() => {
-                 const Hm = Fd(Am, Dm, mm);
-                 return -1 === Hm ? -1 : Dm.addLook(Hm, Bm, Pm)
-               })), dm.set(Hm, xm)
- ... (2 more removed lines; see GitHub link above)
+             return gm - nm
```

#### 322. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11383-L11386` → after: `L10698-L10712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10698-L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10698-L10712) · [Before (L11383-L11386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11383-L11386)

```diff
-           columnValues(mm, Hm, Um, dm) {
-             const xm = [],
-               Am = (Um, dm, xm, Am) => Um < mm + tH && dm >= mm && xm < Hm + tH && Am >= Hm;
-             for (const Bm of Um) {
+           getPrefabGroundingInfo(mm, xm, Qm, am, Xm) {
+             const Om = mm.prefab,
+               nm = mm.centreX,
+               gm = mm.centreZ,
+               Ym = [];
+             if ("centre" === Om.groundingPoints) Ym.push([nm, gm]);
+             else
+               for (const ym of Om.groundingPoints) {
+                 const xm = EQ(mm, ym.localX, ym.localZ),
+                   Qm = BQ(mm, ym.localX, ym.localZ);
+                 Ym.push([xm, Qm])
+               }
+             let cm;
+             const Km = Om.undergroundYInterval;
+             if (null !== Km) {
```

#### 323. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11388-L11392` → after: `L10714-L10715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10714-L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10714-L10715) · [Before (L11388-L11392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11388-L11392)

```diff
-                 prefab: mm,
-                 worldBox: Hm,
-                 blockIdMapping: Um,
-                 chestLocationToQuality: dm,
-                 spawnerBlockLocationToBlockId: Dm
+                 Ax: mm,
+                 Zx: Qm
```

#### 324. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11394-L11410` → after: `L10717-L10742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10717-L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10717-L10742) · [Before (L11394-L11410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11394-L11410)

```diff
-               if (!Am(Hm.minX, Hm.maxX, Hm.minZ, Hm.maxZ)) continue;
-               const {
-                 x: Pm,
-                 y: Lm,
-                 z: Fm
-               } = mm.schematic.dimensions, hm = this.lookIndex(mm.schematic, Um);
-               if (-1 === hm || Pm !== mm.dimensionX || Lm !== mm.dimensionY || Fm !== mm.dimensionZ) return null;
-               const bm = (Bm.shouldSwapXZ ? 1 : 0) | (null === Bm.xRotationOffset ? 0 : 2) | (null === Bm.zRotationOffset ? 0 : 4);
-               xm.push(hm, Hm.minX, Hm.kH, Hm.minZ, bm, dm.getNumItems(), Dm.getNumItems()), dm.forEachUnordered(((mm, Hm, Um, dm) => {
-                 xm.push(mm, Hm, Um, dm)
-               }));
-               let am = !1;
-               if (Dm.forEachUnordered(((mm, Hm, dm, Am) => {
-                   var Dm;
-                   const Bm = null !== (Dm = null === Um || void 0 === Um ? void 0 : Um[Am]) && void 0 !== Dm ? Dm : Am;
-                   am ||= this.prefabGenerator.isLootChest(Bm), xm.push(mm, Hm, dm, Bm)
- ... (1 more removed lines; see GitHub link above)
+               cm = this.getCaveGroundingInfoFromGroundingPoints(Ym, Om.groundingRadius, xm, mm, Qm, am)
+             } else cm = this.getSurfaceGroundingInfoFromGroundingPoints(Ym, Om.groundingRadius, Qm, am, Xm);
+             return cm.anchorY += Om.yOffset, cm
+           }
+           getSurfaceGroundingInfoFromGroundingPoints(mm, xm, Qm, am, Xm) {
+             let gm = 1e4;
+             for (const Ym of mm) {
+               const mm = Ym[0],
+                 cm = Ym[1];
+               for (let Ym = mm - xm; Ym < mm + xm; Ym++)
+                 for (let mm = cm - xm; mm < cm + xm; mm++) {
+                   if (Qm.getOrGenerate(Ym, mm, Om.d.WaterHeight) !== nm.m) return {
+                     anchorY: -1e4,
+                     isOnSolidGround: !1
+                   };
+                   const xm = Qm.getOrGenerate(Ym, mm, Om.d.GroundHeight);
+ ... (10 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11412-L11424` → after: `L10744-L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10744-L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10744-L10746) · [Before (L11412-L11424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11412-L11424)

```diff
-             for (const {
-                 schematic: Bm,
-                 bottomLeftX: Pm,
-                 bottomLeftZ: Lm,
-                 floorY: Fm,
-                 topRightX: hm,
-                 topRightZ: bm
-               }
-               of dm) {
-               if (!Am(Pm, hm, Lm, bm)) continue;
-               const mm = this.lookIndex(Bm, bd);
-               if (-1 === mm) return null;
-               xm.push(mm, Pm, Fm, Lm, 8, 0, 0)
+             return {
+               anchorY: gm,
+               isOnSolidGround: !0
```

#### 326. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11429-L11430` → after: `L10749-L10756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10749-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10749-L10756) · [Before (L11429-L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11429-L11430)

```diff
-         }
-         const Id = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];
+           getCaveGroundingInfoFromGroundingPoints(mm, xm, Qm, am, Xm, Om) {
+             const nm = [];
+             for (const Ym of mm) {
+               const mm = Ym[0],
+                 Qm = Ym[1];
+               for (let am = mm - xm; am < mm + xm; am++)
+                 for (let mm = Qm - xm; mm < Qm + xm; mm++) yx(am, mm, Om, !1, nm)
+             }
```

#### 327. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11432-L11459` → after: `L10758-L10777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10758-L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10758-L10777) · [Before (L11432-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11432-L11459)

```diff
-         function Nd(mm) {
-           if (!(mm instanceof eH.j)) return null;
-           if ((0, QH.e)(mm)) return {
-             wasteland: !0
-           };
-           const Hm = eH.j.prototype;
-           if (Id.every((Um => mm[Um] === Hm[Um]))) return {
-             snowy: !1,
-             topsoil: ZH(mm.topsoilBlockType),
-             lowsoil: ZH(mm.lowsoilBlockType)
-           };
-           const Um = eH.Z.prototype;
-           if (mm.getTopsoilBlock !== Um.getTopsoilBlock || mm.getLowsoilBlockType !== Um.getLowsoilBlockType || mm.getDryBedBlock !== Hm.getDryBedBlock || mm.getStrataBlock !== Hm.getStrataBlock) return null;
-           const dm = [];
-           for (const Fm of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
-             var xm;
- ... (12 more removed lines; see GitHub link above)
+             function gm(mm, xm) {
+               return Math.floor(Qm.next() * (xm - mm + 1)) + mm
+             }
+             if (0 === nm.length) return {
+               anchorY: gm(am, Xm),
+               isOnSolidGround: !0
+             };
+             if (function(mm, xm, Qm) {
+                 for (let am = 0; am < mm.length; am++) {
+                   const Xm = mm[am];
+                   (Xm.floorY < xm || Xm.floorY > Qm) && (mm.splice(am, 1), am--)
+                 }
+               }(nm, am, Xm), 0 === nm.length) return {
+               anchorY: -1e4,
+               isOnSolidGround: !1
+             };
+ ... (4 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11461-L11468` → after: `L10779-L10780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10779-L10780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10779-L10780) · [Before (L11461-L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11461-L11468)

```diff
-         }
- 
-         function sd(mm, Hm, Um) {
-           return (0 | mm) === mm && (0 | Hm) === Hm && (0 | Um) === Um
-         }
-         class pd {
-           constructor(mm, Hm, Um, dm, xm) {
-             this.methods = Hm, this.tables = Um, this.prefabGenerator = dm, this.caveFreeCentre = xm, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Um.spec.overlays ? null : new ld(mm, Hm, dm), this.isWasteland = Um.spec.JH. … [truncated]
+           specialBlockIds() {
+             return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
```

#### 329. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11470-L11471` → after: `L10782-L10783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10782-L10783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10782-L10783) · [Before (L11470-L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11470-L11471)

```diff
-           idNow() {
-             return this.registration.idNow()
+           isLootChest(mm) {
+             return void 0 !== this.chestToLootChestBlockId.reverseGet(mm)
```

#### 330. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11473-L11474` → after: `L10785-L10786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10785-L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10785-L10786) · [Before (L11473-L11474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11473-L11474)

```diff
-           get isWhole() {
-             return null !== this.prefabs
+           lootChestData(mm, xm, Qm, am) {
+             return new fQ(0, this.seed, mm, xm, Qm, am, this.nativeLoot).generate()
```

#### 331. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11476` → after: `L10788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10788) · [Before (L11476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11476)

```diff
-           prefabValues(mm, Hm, Um, dm) {
+           getBlockFromPrefabAtPoint(mm, xm, Qm, am, Xm, Om) {
```

#### 332. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11478-L11483` → after: `L10790-L10791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10790-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10790-L10791) · [Before (L11478-L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11478-L11483)

```diff
-             return null !== (xm = null === (Am = this.prefabs) || void 0 === Am ? void 0 : Am.columnValues(mm, Hm, Um, dm)) && void 0 !== xm ? xm : null
-           }
-           out() {
-             return this.methods.fillOut()
-           }
-           fill(mm, Hm, Um, dm, xm) {
+             let Ym = this.getPrefabBlock(mm, xm, Qm, am, Xm);
+             if (0 === Ym) return Ym;
```

#### 333. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11485-L11547` → after: `L10793-L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10793-L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10793-L10798) · [Before (L11485-L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11485-L11547)

```diff
-             const Dm = mm.data;
-             if (this.isWasteland || !(Dm instanceof Uint16Array) || 32768 !== Dm.length || 0 !== mm.offset || 1024 !== mm.stride[0] || 32 !== mm.stride[1] || 1 !== mm.stride[2] || !sd(Hm, Um, dm)) return "none";
-             const {
-               methods: Bm
-             } = this, Pm = this.registration.idNow(), Lm = this.caveFreeCentre(Hm, dm);
-             let Fm = Bm.fillChunk(Pm, Hm, Um, dm, Lm);
-             if (Fm === bm.t) {
-               const mm = this.prefabValues(Hm, dm, xm.chunkPrefabs, xm.fixedPointPrefabsForChunk),
-                 Am = function(mm, Hm, Um, dm, xm) {
-                   var Am, Dm;
-                   const {
-                     heightmapVals: Bm,
-                     biomeInfos: Pm,
-                     caveHeightmapVals: Lm,
-                     chunkOres: Fm,
-                     caveDecorations: hm,
- ... (47 more removed lines; see GitHub link above)
+             if (Ym === this.emptySpawnerBlockId && (Ym = null !== (cm = am.spawnerBlockLocationToBlockId.get(mm, xm, Qm)) && void 0 !== cm ? cm : this.defaultSpawnerBlockId), Ym < 0) return Ym;
+             if (Ym = null !== (nm = null === (gm = am.blockIdMapping) || void 0 === gm ? void 0 : gm[Ym]) && void 0 !== nm ? nm : Ym, this.isLootChest(Ym)) {
+               var Km;
+               const Xm = null !== (Km = am.chestLocationToQuality.get(mm, xm, Qm)) && void 0 !== Km ? Km : hQ.DEFAULT_CHEST_QUALITY,
+                 nm = new fQ(Ym, this.seed, mm, xm, Qm, Xm, this.nativeLoot);
+               Om.set(mm, xm, Qm, nm)
```

#### 334. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11549-L11551` → after: `L10800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10800) · [Before (L11549-L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11549-L11551)

```diff
-             if (Fm === bm.g) return [];
-             const hm = Fm === bm.k ? "base" : null !== (Am = this.specialBlocksOf(Fm)) && void 0 !== Am ? Am : "none";
-             return "none" !== hm && Dm.set(Bm.fillOut()), hm
+             return Ym
```

#### 335. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11553-L11554` → after: `L10802-L10814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10802-L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10802-L10814) · [Before (L11553-L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11553-L11554)

```diff
-           specialBlocksOf(mm) {
-             return mm === bm.g ? [] : (mm & bm.i) === bm.p ? this.lootChests(mm >> bm.n) : null
+           getPrefabBlock(mm, xm, Qm, am, Xm) {
+             const Om = am.prefab,
+               nm = xm - am.anchorY;
+             if (nm < 0 || nm >= Om.dimensionY) return 0;
+             const gm = function(mm, xm, Qm) {
+                 if (mm.shouldSwapXZ) return NQ(mm, Qm);
+                 return UQ(mm, xm)
+               }(am, mm, Qm),
+               Ym = function(mm, xm, Qm) {
+                 if (mm.shouldSwapXZ) return UQ(mm, xm);
+                 return NQ(mm, Qm)
+               }(am, mm, Qm);
+             return gm < 0 || gm >= Om.dimensionX || Ym < 0 || Ym >= Om.dimensionZ ? 0 : Xm.get(gm, nm, Ym)
```

#### 336. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11556-L11567` → after: `L10816-L10852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10816-L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10816-L10852) · [Before (L11556-L11567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11556-L11567)

```diff
-           lootChests(mm) {
-             if (0 === mm) return [];
-             const Hm = this.methods.fillChests(mm).slice();
-             return Array.from({
-               length: mm
-             }, ((mm, Um) => {
-               const [dm, xm, Am, Dm] = Hm.subarray(4 * Um);
-               return {
-                 pos: [dm, xm, Am],
-                 ...this.prefabGenerator.lootChestData(dm, xm, Am, Dm)
-               }
-             }))
+           getDecodedPrefabSchematic(mm) {
+             const xm = hQ.DECODED_PREFAB_SCHEMATIC_CACHE.get(mm.schematic);
+             if (void 0 !== xm) return xm;
+             const {
+               dimensionX: Qm,
+               dimensionY: am,
+               dimensionZ: Xm
+             } = mm, Om = Cm()(new Int32Array(Qm * am * Xm), [Qm, am, Xm]), nm = new Sm.b;
+             for (const gm of mm.chestLocations) nm.set(gm.localX, gm.localY, gm.localZ, !0);
+             const cm = new Sm.b;
+             for (const gm of mm.spawnerBlockLocations) cm.set(gm.localX, gm.localY, gm.localZ, !0);
+             for (let Km = 0; Km < Qm; Km += Ym.t)
+               for (let xm = 0; xm < am; xm += Ym.t)
+                 for (let ym = 0; ym < Xm; ym += Ym.t) {
+                   const em = Cm()(new Uint16Array(Ym.t * Ym.t * Ym.t), [Ym.t, Ym.t, Ym.t]),
+                     Fm = mm.schematic.getRLEChunk((0, Ym.M)(Km), (0, Ym.M)(xm), (0, Ym.M)(ym));
+ ... (21 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11571-L11599` → after: `L10856-L10858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10856-L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10856-L10858) · [Before (L11571-L11599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11571-L11599)

```diff
-         function Md(mm, Hm, Um) {
-           const dm = [];
-           let xm = 0;
-           for (; xm < mm.length;) {
-             if (xm + Qd > mm.length) return null;
-             const Am = Hm.prefabs[mm[xm]],
-               Dm = mm[xm + 6],
-               Bm = mm[xm + 7],
-               Pm = xm + Qd + Dm + Bm;
-             if (void 0 === Am || Dm !== Am.chestLocations.length || Bm !== Am.spawnerBlockLocations.length || Pm > mm.length) return null;
-             const Lm = Am.transformationsEnabled ? Hm.rotationValues[mm[xm + 3]] : 0,
-               Fm = !!Am.transformationsEnabled && Hm.mirrorValues[mm[xm + 4]];
-             if (void 0 === Lm || void 0 === Fm) return null;
-             const hm = [];
-             for (let Hm = 0; Hm < Dm; Hm++) {
-               const Um = Kd(Am.chestLocations[Hm].qualityDistribution, mm[xm + Qd + Hm]);
- ... (13 more removed lines; see GitHub link above)
+         function UQ(mm, xm) {
+           let Qm = xm - mm.anchorX;
+           return null !== mm.xRotationOffset && (Qm = mm.xRotationOffset - Qm), Qm
```

#### 338. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11603-L11604` → after: `L10862-L10863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10862-L10863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10862-L10863) · [Before (L11603-L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11603-L11604)

```diff
-           var Um;
-           return null === (Um = mm.distribution[Hm]) || void 0 === Um ? void 0 : Um.value
+           let Qm = xm - mm.anchorZ;
+           return null !== mm.zRotationOffset && (Qm = mm.zRotationOffset - Qm), Qm
```

#### 339. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11606-L11610` → after: `L10865-L10883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10865-L10883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10865-L10883) · [Before (L11606-L11610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11606-L11610)

```diff
-         const Qd = 8,
-           qd = 6;
-         class cd {
-           constructor(mm, Hm, Um, dm, xm, Am) {
-             this.methods = mm, this.terrain = Hm, this.fill = Um, this.parts = dm, this.live = xm, this.prefabGenerator = Am
+ 
+         function wQ(mm, xm, Qm, am, Xm) {
+           let Om = null,
+             nm = null,
+             gm = Xm;
+           switch (am) {
+             case 0:
+               break;
+             case 90:
+               Om = mm.dimensionX - 1, gm = !gm;
+               break;
+             case 180:
+               Om = mm.dimensionX - 1, nm = mm.dimensionZ - 1;
+               break;
+             case 270:
+               nm = mm.dimensionZ - 1, gm = !gm;
+ ... (3 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11612-L11631` → after: `L10885-L10893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10885-L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10885-L10893) · [Before (L11612-L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11612-L11631)

```diff
-           make(mm, Hm, Um) {
-             if (!sd(mm, Hm, Um)) return null;
-             const {
-               methods: dm,
-               parts: xm
-             } = this, Am = xm.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, Um);
-             if (Am.length > bm.v) return null;
-             const Dm = this.fill.idNow();
-             let Bm = dm.makeChunk(this.terrain.idNow(), Dm, mm, Hm, Um, Am, xm.caveFreeCentre(mm, Um));
-             if (Bm === bm.d) {
-               const xm = Md(dm.chunkPrefabs(), this.live, this.prefabGenerator),
-                 Pm = null === xm ? null : this.fill.prefabValues(mm, Um, xm, Am);
-               if (null === Pm) return null;
-               Bm = dm.finishChunk(Dm, mm, Hm, Um, Pm)
-             }
-             const Pm = this.fill.specialBlocksOf(Bm);
- ... (4 more removed lines; see GitHub link above)
+           return {
+             centreX: xm,
+             centreZ: Qm,
+             anchorX: xm - (mm.dimensionX >> 1),
+             anchorZ: Qm - (mm.dimensionZ >> 1),
+             prefab: mm,
+             xRotationOffset: Om,
+             zRotationOffset: nm,
+             shouldSwapXZ: gm
```

#### 341. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11634-L11635` → after: `L10896-L10936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10896-L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10896-L10936) · [Before (L11634-L11635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11634-L11635)

```diff
-         var vd = Um(66942);
-         let Xd = null;
+ 
+         function IQ(mm, xm) {
+           const {
+             prefab: Qm
+           } = mm, am = Qm.dimensionX - 1, Xm = Qm.dimensionZ - 1, Om = EQ(mm, 0, 0), nm = EQ(mm, am, Xm), gm = BQ(mm, 0, 0), Ym = BQ(mm, am, Xm);
+           return {
+             minX: Math.min(Om, nm),
+             maxX: Math.max(Om, nm),
+             Ax: xm,
+             Zx: xm + Qm.dimensionY - 1,
+             minZ: Math.min(gm, Ym),
+             maxZ: Math.max(gm, Ym)
+           }
+         }
+ 
+         function EQ(mm, xm, Qm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11637-L11651` → after: `L10938-L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10938-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10938-L11109) · [Before (L11637-L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11637-L11651)

```diff
-           constructor(mm, Hm, Um, xm, Dm, Bm, Pm, Lm, Fm, am, km) {
-             var Rm, lm, Im, sm, pm, Mm, Km, Qm, qm;
-             if (this.Bb = mm, this.hashChunkContents = Fm, this.YH = km, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
-               const mm = Dm ? 1750 : 125;
-               Xd = new hm.e("chunk columns", mm, 4e4)
-             }
-             this.chunkColumnInfos = Xd.partition(), this.cactusIds = new Set([Hm.Cactus.id, Hm["Fat Cactus"].id]), this.caveGenerator = new Nm(xm, mm, Hm, null !== (Rm = null === Pm || void 0 === Pm ? void 0 : Pm.NH.pH) && void 0 !== Rm ? Rm : "Lava");
-             const cm = new cH(Hm, xm, mm, null !== (lm = null === Pm || void 0 === Pm ? void 0 : Pm.gH) && void 0 !== lm ? lm : [...qH, ...null !== (Im = null === Lm || void 0 === Lm ? void 0 : Lm.wH) && void 0 !== Im ? Im : []]),
-               Xm = {
-                 Bb: mm,
-                 blockMetadata: Hm,
-                 worldGenerator: this,
-                 seed: xm,
-                 biomeOpts: {
-                   oreGenerator: cm
+           static initCanopyGenerationSchemaByShape(mm, xm, Qm, am) {
+             return this.initCanopyGenerationSchemaByFunction(Qm, ((Qm, Xm) => {
+               const Om = am === MQ.CIRCLE ? Math.sqrt(Qm * Qm + Xm * Xm) : Math.max(Math.abs(Qm - Xm), Math.abs(Qm + Xm));
+               return Om < mm ? iQ.ALWAYS : Om < xm ? iQ.SOMETIMES : iQ.NEVER
+             }))
+           }
+           static initCanopyGenerationSchemaByFunction(mm, xm) {
+             const Qm = new am.f(2 * mm + 1, [-mm, -mm]);
+             for (let am = -mm; am <= mm; am++)
+               for (let Xm = -mm; Xm <= mm; Xm++) {
+                 const mm = xm(am, Xm);
+                 Qm.set(am, Xm, mm)
+               }
+             return Qm
+           }
+           constructor(mm, xm, Qm, am, Om) {
+ ... (156 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11654-L11683` → after: `L11112-L11121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11112-L11121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11112-L11121) · [Before (L11654-L11683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11654-L11683)

```diff
-               tm = null !== (sm = null === Pm || void 0 === Pm ? void 0 : Pm.JH) && void 0 !== sm ? sm : null,
-               jm = null !== (pm = null === Lm || void 0 === Lm ? void 0 : Lm.buildBiomes) && void 0 !== pm ? pm : null,
-               Zm = null !== tm ? (0, UH.c)(tm, Xm) : null !== jm ? this.buildTerrainBiomes(jm, Xm) : (0, UH.g)(Xm);
-             this.biomeSelector = new UH.b(this, cm, xm, mm, Hm, Zm), this.treeGenerator = new VU(this, this.biomeSelector, mm, xm, Hm), this.fixedPointPrefabTracker = new mH.d(Bm, mm), this.prefabGenerator = new oU({
-               seed: xm,
-               Bb: mm,
-               blockMetadata: Hm,
-               itemMetadata: Um,
-               typeSettings: {
-                 [Am.j.SURFACE]: {
-                   densitySettings: {
-                     [Am.i.MEDIUM]: {
-                       minDistanceBetweenPrefabs: 100
-                     },
-                     [Am.i.HIGH]: {
-                       minDistanceBetweenPrefabs: 50
- ... (14 more removed lines; see GitHub link above)
+               [pQ.FRILLED]: {
+                 canopyBottomOffset: -3,
+                 canopyTopOffset: 1,
+                 radius: 2,
+                 canopyLevelToGenerationSchema: {
+                   [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(.1, .1, 2, MQ.CIRCLE),
+                   [lQ.UPPER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(2, 2, 2, MQ.DIAMOND),
+                   [lQ.MIDDLE]: null,
+                   [lQ.LOWER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(3, 3, 2, MQ.DIAMOND),
+                   [lQ.BOTTOM]: WQ.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, MQ.CIRCLE)
```

#### 344. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11686-L11699` → after: `L11124-L11167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11124-L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11124-L11167) · [Before (L11686-L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11686-L11699)

```diff
-               prefabSize: this.prefabSize
-             }), this.noWaterHeightmapGenerator = new fU.g((0, fU.k)(xm)), this.heightmapPerturb = new dm.i([{
-               amplitude: 1,
-               frequency: 1 / 14
-             }, {
-               amplitude: 5,
-               frequency: 1 / 65
-             }, {
-               amplitude: 20,
-               frequency: .004
-             }], `${xm}HeightmapPerturb`);
-             let Cm = 0;
-             for (const {
-                 amplitude: dm
+               [pQ.TALL]: {
+                 canopyBottomOffset: -1,
+                 canopyTopOffset: 2,
+                 radius: 2,
+                 canopyLevelToGenerationSchema: {
+                   [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(.8, 2, 2, MQ.DIAMOND),
+                   [lQ.UPPER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, MQ.CIRCLE),
+                   [lQ.MIDDLE]: null,
+                   [lQ.LOWER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, MQ.CIRCLE),
+                   [lQ.BOTTOM]: WQ.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, MQ.CIRCLE)
+                 }
+               },
+               [pQ.FLAT]: {
+                 canopyBottomOffset: 0,
+                 canopyTopOffset: 1,
+                 radius: 3,
+ ... (28 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11711-L11858` → after: `L11170-L11172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11170-L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11170-L11172) · [Before (L11711-L11858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11711-L11858)

```diff
-             const nm = (0, bm.bb)((() => Ad(this)), this.caveGenerator.nativeCaves, (() => TH(this)), (() => iH(this)));
-             this.nativeColumnTerrain = null === nm ? null : new Ud(nm, this.terrainParts), this.nativePlacementLive = null !== (Qm = null === nm || void 0 === nm || null === (qm = nm.placement) || void 0 === qm ? void 0 : qm.live) && void 0 !== Qm ? Qm : null, this.chunkFiller.na … [truncated]
-               const dm = (0, bm.eb)(),
-                 xm = null === dm || void 0 === dm ? void 0 : dm.fill;
-               if (!bm.x || void 0 === xm) return null;
-               const Am = mm();
-               return null === Am ? null : new pd(dm, xm, Am, Hm, Um)
-             }((() => function(mm) {
-               const {
-                 biomeSelector: Hm,
-                 chunkFiller: Um,
-                 caveGenerator: dm
-               } = mm;
-               if (mm.Bb !== tH || !CH(Um, OU, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Um.Bb !== tH || Um.biomeSelector !== Hm || !CH(Hm, UH.b, ["getBiomeFromId"]) || !CH(Um.oreGenerator, cH, ["addOresToChunk"]) || Um.oreGenerator.Bb !== tH) return null;
-               const xm = [];
-               for (const am of Hm.JH) {
- ... (132 more removed lines; see GitHub link above)
+             for (const Xm in this.canopyInfos) {
+               const mm = this.canopyInfos[Xm];
+               if (mm.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${mm.radius} for canopy type "${Xm}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 346. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11860` → after: `L11174-L11181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11174-L11181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11174-L11181) · [Before (L11860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11860)

```diff
-             return [...Um]
+             let gm = 1e5,
+               cm = 0;
+             for (const Xm of mm.biomeSelector.zx) Xm.biome.treeMinDist && (gm = Math.min(gm, Xm.biome.treeMinDist), cm = Math.max(cm, Xm.biome.treeMinDist));
+             this.treePointGen = new Xm.d("tree", 6, !0, !1, am, 300, Qm, {
+               func: mm => xm.getBiome(mm[0], mm[1]).biome.treeMinDist || cm,
+               min: gm,
+               max: cm
+             }, !1, 2)
```

#### 347. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11862-L11870` → after: `L11183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11183) · [Before (L11862-L11870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11862-L11870)

```diff
-           getPrefabLootChests(mm, Hm, Um, dm, xm) {
-             const Am = new Map;
-             for (const Pm of this.prefabGenerator.getLootPrefabCentres(mm, Hm, Um, dm, this.biomeSelector)) {
-               var Dm;
-               if (void 0 !== xm && Pm.prefab.name !== xm) continue;
-               const mm = `${Math.floor(Pm.x/this.Bb)}|${Math.floor(Pm.z/this.Bb)}`,
-                 Hm = null !== (Dm = Am.get(mm)) && void 0 !== Dm ? Dm : [];
-               Hm.push(Pm), Am.set(mm, Hm)
-             }
+           getTreesForChunk(mm, xm, Qm, am, Xm, gm, Km) {
```

#### 348. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11872-L11888` → after: `L11185-L11208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11185-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11185-L11208) · [Before (L11872-L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11872-L11888)

```diff
-             for (const Pm of Am.values()) {
-               const mm = Math.floor(Pm[0].x / this.Bb) * this.Bb,
-                 Hm = Math.floor(Pm[0].z / this.Bb) * this.Bb,
-                 {
-                   mainBiomes: Um,
-                   nearestFixedPrefabInfoForChunk: dm,
-                   heightmapVals: xm,
-                   caveHeightmapVals: Am
-                 } = this.getColumnTerrain(mm, Hm),
-                 Dm = this.prefabGenerator.getPrefabsForChunk(mm, Hm, xm, Um, Am, dm, this.biomeSelector);
-               for (const Lm of Dm) {
-                 if (!Pm.some((mm => mm.x === Lm.centreX && mm.z === Lm.centreZ && mm.prefab === Lm.prefab))) continue;
-                 const mm = null !== Lm.prefab.undergroundYInterval;
-                 for (const {
-                     x: Hm,
-                     y: Um,
- ... (1 more removed lines; see GitHub link above)
+             for (let em = mm - this.maxTreeRadius; em < mm + this.vy + this.maxTreeRadius; em++)
+               for (let mm = xm - this.maxTreeRadius; mm < xm + this.vy + this.maxTreeRadius; mm++) {
+                 if (!this.treePointGen.isPoint(em, mm)) continue;
+                 const xm = am.biome(em, mm);
+                 if (null !== xm.treeMinDist) {
+                   if (xm.getTotalTreeChance() <= 0 && console.error("Biome", xm, "has 0 total tree chance"), Qm.getOrGenerate(em, mm, Om.d.WaterHeight) !== nm.m) continue;
+                   const am = Qm.getOrGenerate(em, mm, Om.d.GroundHeight);
+                   if (Pm.isInCave(em, am, mm, Xm)) continue;
+                   if (hQ.isWithinPrefabClearing(em, mm, gm)) continue;
+                   if (mx.c.isNearFixedPointPrefab(em, mm, Km)) continue;
+                   const Fm = new cm.h(`${em}${mm}${this.seed}treeHeight`),
+                     bm = WQ.getTreeTypeFromBiome(xm, Fm);
+                   let {
+                     height: Vm,
+                     vineDir: Dm
+                   } = this.getRandTreeInfo(Fm, bm);
+ ... (8 more added lines; see GitHub link above)
```

#### 349. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11890-L11896` → after: `L11210-L11218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11210-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11210-L11218) · [Before (L11890-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11890-L11896)

```diff
-                   of Lm.chestLocationToQuality.entries()) Bm.push({
-                   x: Hm,
-                   y: Um,
-                   z: dm,
-                   underground: mm,
-                   FH: Lm.prefab.name
-                 })
+                   ym.push({
+                     treeX: em,
+                     treeZ: mm,
+                     trunkBase: am + 1,
+                     height: Vm,
+                     vineDir: Dm,
+                     treeType: bm
+                   })
+                 }
```

#### 350. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11901-L11937` → after: `L11222-L11229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11222-L11229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11222-L11229) · [Before (L11901-L11937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11901-L11937)

```diff
-           nativeChunk(mm, Hm, Um) {
-             return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(mm, Um) ? null : this.nativeChunks.make(mm, Hm, Um)
-           }
-           getChunkInternal(mm, Hm, Um, dm) {
-             return this.chunkFiller.fillChunk(mm, Hm, Um, dm, this.getInfoForChunkColumn(Hm, dm))
-           }
-           getInfoForChunkColumn(mm, Hm) {
-             var Um, dm, xm;
-             if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === mm && this.mostRecentlyAccessedChunkColumnPos[1] === Hm) return this.mostRecentlyAccessedChunkColumn;
-             const Am = this.chunkColumnInfos.get(mm, Hm);
-             if (Am) return this.mostRecentlyAccessedChunkColumnPos[0] = mm, this.mostRecentlyAccessedChunkColumnPos[1] = Hm, this.mostRecentlyAccessedChunkColumn = Am, Am;
-             const Dm = this.getColumnTerrain(mm, Hm),
-               {
-                 mainBiomes: Bm,
-                 nearestFixedPrefabInfoForChunk: Pm,
-                 fixedPointPrefabsForChunk: Lm,
- ... (21 more removed lines; see GitHub link above)
+           getRandTreeInfo(mm, xm) {
+             var Qm, am;
+             const Xm = this.treeInfos[xm],
+               Om = null !== (Qm = Xm.minHeight) && void 0 !== Qm ? Qm : this.minTreeHeight,
+               nm = null !== (am = Xm.maxHeight) && void 0 !== am ? am : this.maxTreeHeight;
+             return {
+               height: Math.floor(mm.next() * (nm - Om)) + Om,
+               vineDir: mm.next() < Xm.vineProbability ? Math.floor(4 * mm.next()) : -1
```

#### 351. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11955-L11974` → after: `L11232-L11244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11232-L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11232-L11244) · [Before (L11955-L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11955-L11974)

```diff
-           getColumnTerrain(mm, Hm) {
-             var Um, xm;
-             return null !== (Um = null === (xm = this.nativeColumnTerrain) || void 0 === xm ? void 0 : xm.make(mm, Hm)) && void 0 !== Um ? Um : function(mm, Hm, Um) {
-               const xm = mm.closestBiomesForChunk(Hm, Um),
-                 {
-                   nearestFixedPrefabInfoForChunk: Dm,
-                   fixedPointPrefabsForChunk: Bm
-                 } = mm.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(Hm, Um),
-                 Pm = mm.heightmapGenerator(xm, Dm, mm.caveFreeCentre(Hm, Um)),
-                 Lm = dm.q.create(mm.Bb, [Hm, Um], Am.e.NumFields, Pm),
-                 Fm = mm.caveGenerator.getCaveHeightmapVals(Hm, Um, Lm),
-                 hm = new GU(xm);
-               return {
-                 mainBiomes: hm,
-                 nearestFixedPrefabInfoForChunk: Dm,
-                 fixedPointPrefabsForChunk: Bm,
- ... (4 more removed lines; see GitHub link above)
+           static getTreeTypeFromBiome(mm, xm) {
+             const Qm = Math.floor(xm.next() * mm.getTotalTreeChance());
+             let am = 0,
+               Xm = 0;
+             for (; am <= Qm;) am += mm.treeChances[Xm].chance, Xm++;
+             return mm.treeChances[Xm - 1].treeType
+           }
+           addTreesToChunk(mm, xm, Qm, am, Xm) {
+             for (const Om of Xm) {
+               const Xm = new cm.h(`${Om.treeX}|${Om.treeZ}|${Om.trunkBase}|tree`);
+               if (Om.treeType === Ym.m.Dead || Om.treeType === Ym.m.FallenLog) {
+                 this.addDeadTreeToChunk(mm, xm, Qm, am, Om, Xm);
+                 continue
```

#### 352. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11976` → after: `L11246-L11248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11246-L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11246-L11248) · [Before (L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11976)

```diff
-             }(this.terrainParts, mm, Hm)
+               const nm = this.addTreeCanopyToChunk(mm, xm, Qm, am, Om, Xm);
+               this.addTreeTrunkToChunk(mm, xm, Qm, am, Om, nm)
+             }
```

#### 353. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11978-L11979` → after: `L11250-L11276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11250-L11276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11250-L11276) · [Before (L11978-L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11978-L11979)

```diff
-           getClosestBiomesForChunk(mm, Hm) {
-             return dm.u.create(this.Bb, [mm, Hm], this.biomeSelector)
+           addDeadTreeToChunk(mm, xm, Qm, am, Xm, Om) {
+             const nm = this.deadWoodIds[Math.floor(Om.next() * this.deadWoodIds.length)],
+               {
+                 treeX: gm,
+                 treeZ: cm,
+                 trunkBase: Km,
+                 height: ym
+               } = Xm,
+               em = (Xm, Om, gm) => {
+                 Xm >= xm && Xm < xm + this.vy && Om >= Qm && Om < Qm + this.vy && gm >= am && gm < am + this.vy && mm.set(Xm - xm, Om - Qm, gm - am, nm)
+               };
+             if (Xm.treeType === Ym.m.FallenLog) {
+               if (ym <= 1) return void em(gm, Km, cm);
+               for (let mm = -1; mm < ym - 1; mm++) em(0 === Xm.vineDir ? gm + mm : gm, Km, 0 === Xm.vineDir ? cm : cm + mm);
+               return
+             }
+ ... (11 more added lines; see GitHub link above)
```

#### 354. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11981-L12009` → after: `L11278-L11298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11278-L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11278-L11298) · [Before (L11981-L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11981-L12009)

```diff
-         }
-       },
-       66942: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           c: () => Dm,
-           d: () => Bm
-         });
-         const dm = 50,
-           xm = {
-             x: 0,
-             z: 0
-           };
- 
-         function Am(mm) {
-           return 1e3 * Math.round((mm - 300) / 1e3) + 300
-         }
- ... (13 more removed lines; see GitHub link above)
+           addTreeCanopyToChunk(mm, xm, Qm, am, Xm, Om) {
+             const nm = Xm.treeX,
+               gm = Xm.treeZ,
+               Ym = Xm.trunkBase,
+               cm = Ym + Xm.height - 1,
+               Km = this.treeInfos[Xm.treeType],
+               ym = this.canopyInfos[Km.canopyType],
+               em = Ym + Xm.height + ym.canopyBottomOffset,
+               Fm = Ym + Xm.height + ym.canopyTopOffset,
+               bm = Math.max(em, Qm),
+               Vm = Math.min(Fm, Qm + this.vy - 1);
+             if (Vm < bm) return em;
+             const Dm = Math.max(nm - ym.radius, xm),
+               um = Math.min(nm + ym.radius, xm + this.vy - 1);
+             if (Dm > um) return em;
+             const Pm = Math.max(gm - ym.radius, am),
+ ... (5 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12011-L12015` → after: `L11300-L11312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11300-L11312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11300-L11312) · [Before (L12011-L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12011-L12015)

```diff
-           let Lm = xm,
-             Fm = Pm;
-           for (const xm of dm) {
-             const mm = Math.max(Math.abs(xm.x - Dm), Math.abs(xm.z - Bm));
-             mm < Fm && (Lm = xm, Fm = mm)
+           addStandardCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
+             for (let Pm = nm; Pm <= gm; Pm++) {
+               const nm = Pm - Xm;
+               for (let Xm = Fm; Xm <= bm; Xm++) {
+                 let gm;
+                 gm = Xm === Vm ? lQ.TOP : Xm === Vm - 1 ? lQ.MIDDLE : lQ.BOTTOM;
+                 const Fm = Dm[gm];
+                 for (let bm = Ym; bm <= cm; bm++) {
+                   const gm = bm - Om;
+                   this.applyCanopyGenerationSchema(mm, xm, Qm, am, Pm, Xm, bm, Km, ym, em, nm, gm, Fm, um)
+                 }
+               }
+             }
```

#### 356. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017-L12047` → after: `L11314-L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11314-L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11314-L11332) · [Before (L12017-L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017-L12047)

```diff
-           return Lm
-         }
- 
-         function Bm(mm, Hm, Um) {
-           return null !== mm && Math.abs(Hm - mm.x) < dm && Math.abs(Um - mm.z) < dm
-         }
-       },
-       66831: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           d: () => Am,
-           e: () => Dm,
-           g: () => Bm
-         });
-         var dm = Um(66833),
-           xm = Um(66842);
- 
- ... (15 more removed lines; see GitHub link above)
+           addFrilledCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
+             const Pm = um.next() < .7;
+             for (let tm = nm; tm <= gm; tm++) {
+               const nm = tm - Xm;
+               for (let Xm = Fm; Xm <= bm; Xm++) {
+                 const gm = Vm - Xm;
+                 let Fm;
+                 if (0 === gm) Fm = lQ.TOP;
+                 else if (2 === gm) {
+                   if (!Pm) continue;
+                   Fm = lQ.LOWER_MIDDLE
+                 } else Fm = 4 === gm ? lQ.BOTTOM : lQ.UPPER_MIDDLE;
+                 const bm = Dm[Fm];
+                 for (let Vm = Ym; Vm <= cm; Vm++) {
+                   const gm = Vm - Om;
+                   this.applyCanopyGenerationSchema(mm, xm, Qm, am, tm, Xm, Vm, Km, ym, em, nm, gm, bm, um)
+ ... (3 more added lines; see GitHub link above)
```

#### 357. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12049-L12052` → after: `L11334-L11346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11334-L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11334-L11346) · [Before (L12049-L12052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12049-L12052)

```diff
-           return {
-             seeds: Hm,
-             amplitudes: Um,
-             frequencies: dm
+           addTallOrDroopyCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
+             for (let Pm = nm; Pm <= gm; Pm++) {
+               const nm = Pm - Xm;
+               for (let Xm = Fm; Xm <= bm; Xm++) {
+                 let gm;
+                 gm = Xm === Vm ? lQ.TOP : Xm === Vm - 1 ? lQ.UPPER_MIDDLE : Xm === Vm - 2 ? lQ.LOWER_MIDDLE : lQ.BOTTOM;
+                 const Fm = Dm[gm];
+                 for (let bm = Ym; bm <= cm; bm++) {
+                   const gm = bm - Om;
+                   this.applyCanopyGenerationSchema(mm, xm, Qm, am, Pm, Xm, bm, Km, ym, em, nm, gm, Fm, um)
+                 }
+               }
+             }
```

#### 358. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12054-L12065` → after: `L11348-L11360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11348-L11360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11348-L11360) · [Before (L12054-L12065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12054-L12065)

```diff
-         }
- 
-         function Bm(mm) {
-           if (mm.constructor !== dm.c || mm.useJitteredGrid || null !== mm.variableDensitySettings || !mm.useKthClosestPoint || "string" !== typeof mm.seed) return null;
-           const Hm = Am(mm.gridSize - (mm.customCellGap || mm.minDist)),
-             Um = Am(mm.gridSize),
-             xm = Am(mm.minDist);
-           return null === Hm || null === Um || null === xm ? null : {
-             seed: mm.seed,
-             gridSize: Um,
-             minDistance: xm,
-             shapeSize: Hm
+           addFlatCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
+             for (let Pm = nm; Pm <= gm; Pm++) {
+               const nm = Pm - Xm;
+               for (let Xm = Fm; Xm <= bm; Xm++) {
+                 let gm;
+                 Xm === Vm ? gm = lQ.TOP : Xm === Vm - 1 && (gm = lQ.UPPER_MIDDLE);
+                 const Fm = Dm[gm];
+                 for (let bm = Ym; bm <= cm; bm++) {
+                   const gm = bm - Om;
+                   this.applyCanopyGenerationSchema(mm, xm, Qm, am, Pm, Xm, bm, Km, ym, em, nm, gm, Fm, um)
+                 }
+               }
+             }
```

#### 359. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12067-L12096` → after: `L11362-L11401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11362-L11401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11362-L11401) · [Before (L12067-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12067-L12096)

```diff
-         }
-       },
-       66824: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           c: () => Dm,
-           e: () => Lm,
-           g: () => hm,
-           j: () => bm,
-           l: () => am
-         });
-         var dm = Um(66831);
-         const xm = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
-           Am = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "B … [truncated]
-           Dm = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
-           Bm = 65535;
- 
- ... (14 more removed lines; see GitHub link above)
+           applyCanopyGenerationSchema(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm) {
+             if (Om <= gm && 0 === Km && 0 === ym) return;
+             let bm;
+             const Vm = em.get(Km, ym);
+             if (Vm === iQ.ALWAYS) bm = Ym;
+             else {
+               if (Vm === iQ.NEVER) return;
+               if (Vm !== iQ.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Vm}`);
+               if (!(Fm.next() < .8)) return;
+               bm = Ym
+             }
+             null !== cm && Fm.next() < 1 / 15 && (bm = cm), mm.set(Xm - xm, Om - Qm, nm - am, bm)
+           }
+           addTreeTrunkToChunk(mm, xm, Qm, am, Xm, Om) {
+             const nm = xm + this.vy,
+               gm = Qm + this.vy,
+ ... (24 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12098-L12133` → after: `L11403-L11410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11403-L11410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11403-L11410) · [Before (L12098-L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12098-L12133)

```diff
-           return Hm
-         }
- 
-         function hm(mm, Hm) {
-           const Um = xm.indexOf(Hm.look),
-             Am = Fm(Hm.heights),
-             {
-               lowsoilBlockType: Dm,
-               strataDepth: Bm
-             } = mm,
-             Lm = (0, dm.d)(Hm.canyonCut),
-             hm = (0, dm.d)(Hm.outcropChance);
-           return -1 !== Um && null !== Am && null !== Lm && null !== hm && Pm(Dm) && Pm(Bm) ? {
-             look: Um,
-             heights: Am,
-             canyonCut: Lm,
- ... (20 more removed lines; see GitHub link above)
+           getAllBlocksForTree(mm) {
+             const xm = this.vy >> 1,
+               Qm = mm.treeX - xm,
+               am = mm.trunkBase,
+               Xm = mm.treeZ - xm,
+               Om = [],
+               nm = new jQ(Om, Qm, am, Xm);
+             return this.addTreesToChunk(nm, Qm, am, Xm, [mm]), Om
```

#### 361. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12136-L12153` → after: `L11413-L11415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11413-L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11413-L11415) · [Before (L12136-L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12136-L12153)

```diff
- 
-         function am(mm, Hm) {
-           const Um = Fm([mm.globalHeight, mm.canyon, mm.canyonWarp, mm.canyonMask, mm.patch, mm.fine]),
-             xm = Am.map((mm => {
-               var Um;
-               return null === (Um = Hm[mm]) || void 0 === Um ? void 0 : Um.id
-             }));
-           if (null === (0, dm.d)(mm.salt) || null === Um || !xm.every(Pm)) return null;
-           const [Dm, Bm, Lm, hm, bm, am] = Um;
-           return {
-             salt: 0 | mm.salt,
-             globalHeight: Dm,
-             canyon: Bm,
-             canyonWarp: Lm,
-             canyonMask: hm,
-             patch: bm,
- ... (2 more removed lines; see GitHub link above)
+         class jQ {
+           constructor(mm, xm, Qm, am) {
+             this.treeBlocks = mm, this.startX = xm, this.startY = Qm, this.startZ = am
```

#### 362. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12155-L12209` → after: `L11417-L11423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11417-L11423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11417-L11423) · [Before (L12155-L12209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12155-L12209)

```diff
-         }
-       },
-       66845: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           A: () => hm,
-           E: () => Fm,
-           I: () => Bm,
-           L: () => Pm,
-           O: () => Lm,
-           S: () => Am,
-           T: () => xm,
-           U: () => Dm,
-           V: () => tm,
-           Y: () => nm,
-           _: () => cm,
-           b: () => Qm,
- ... (39 more removed lines; see GitHub link above)
+           set(mm, xm, Qm, am) {
+             this.treeBlocks.push({
+               x: mm + this.startX,
+               y: xm + this.startY,
+               z: Qm + this.startZ,
+               id: am
+             })
```

#### 363. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12212-L12214` → after: `L11426-L11584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11426-L11584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11426-L11584) · [Before (L12212-L12214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12212-L12214)

```diff
- 
-         function Km() {
-           return pm
+         class qQ {
+           constructor(mm, xm, Qm, am, Om, nm, gm, Ym) {
+             this.prefabGenerator = am, this.seed = void 0, this.vy = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
+           }
+           fillChunk(mm, xm, Qm, am, Xm) {
+             var Om, gm;
+             if (Qm + this.vy <= nm.p.bedrockLevel) return {
+               specialBlocks: []
+             };
+             const Ym = null !== (Om = null === (gm = this.nativeFill) || void 0 === gm ? void 0 : gm.fill(mm, xm, Qm, am, Xm)) && void 0 !== Om ? Om : "none";
+             if ("object" === typeof Ym) return {
+               specialBlocks: Ym
+             };
+             "none" === Ym && this.fillBaseJs(mm, xm, Qm, am, Xm);
+             const cm = new Sm.b;
+             this.fillPrefabsJs(mm, xm, Qm, am, Xm.chunkPrefabs, cm), this.fillOverlaysJs(mm, xm, Qm, am, Xm), this.fillFixedPointPrefabsJs(mm, xm, Qm, am, Xm.fixedPointPrefabsForChunk);
+ ... (143 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12217-L12218` → after: `L11588-L11589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11588-L11589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11588-L11589) · [Before (L12217-L12218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12217-L12218)

```diff
-           constructor(mm, Hm) {
-             this.backend = mm, this.add = Hm, this.id = 0, this.generation = 0, this.register()
+           constructor(mm) {
+             this.closest = mm
```

#### 365. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12220-L12221` → after: `L11591-L11592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11591-L11592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11591-L11592) · [Before (L12220-L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12220-L12221)

```diff
-           idNow() {
-             return this.generation !== this.backend.generation.value && this.register(), this.id
+           biome(mm, xm) {
+             return this.closest.getOrGenerate(mm, xm)[0].biome
```

#### 366. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12223-L12225` → after: `L11594-L11598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11594-L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11594-L11598) · [Before (L12223-L12225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12223-L12225)

```diff
-           register() {
-             const mm = this.backend.generation.value;
-             this.id = this.add(), this.generation = mm
+           biomeId(mm, xm) {
+             return this.closest.getOrGenerate(mm, xm)[0].biomeId
+           }
+           stoneTypeId(mm, xm) {
+             return this.closest.getOrGenerate(mm, xm)[0].biomeModifiers.stoneTypeId
```

#### 367. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12230` → after: `L11603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11603) · [Before (L12230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12230)

```diff
-             this.backend = mm, this.registration = void 0, this.registration = new Qm(mm, (() => void 0 === xm ? mm.addOctaves(Hm, Um, dm) : mm.addThreshold(Hm, Um, dm, xm.remaining, xm.low, xm.high)))
+             this.native = mm, this.chunkX = xm, this.chunkZ = Qm, this.fixed = am, this.caveFree = Xm, this.columns = []
```

#### 368. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12232-L12233` → after: `L11605-L11612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11605-L11612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11605-L11612) · [Before (L12232-L12233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12232-L12233)

```diff
-           getOctaves(mm, Hm) {
-             return this.backend.octaves(this.registration.idNow(), mm, Hm)
+           get(mm, xm) {
+             const Qm = this.columns[mm] ??= [];
+             let am = Qm[xm];
+             if (void 0 === am) {
+               const Xm = this.native.column(this.chunkX, this.chunkZ, mm, xm, this.fixed, this.caveFree);
+               am = null === Xm ? null : Float64Array.from(Xm), Qm[xm] = am
+             }
+             return am
```

#### 369. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12236-L12254` → after: `L11615-L11616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11615-L11616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11615-L11616) · [Before (L12236-L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12236-L12254)

```diff
- 
-         function cm(mm, Hm, Um) {
-           const dm = pm;
-           if (null === dm) return null;
-           const xm = Hm.map(((Hm, Um) => `${mm}${Um}`)),
-             Am = Hm.map((mm => {
-               let {
-                 amplitude: Hm
-               } = mm;
-               return Hm
-             })),
-             Dm = Hm.map((mm => {
-               let {
-                 frequency: Hm
-               } = mm;
-               return Hm
- ... (3 more removed lines; see GitHub link above)
+         const RQ = Om.d.NumFields,
+           HQ = Om.d.NumFields + 1;
```

#### 370. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12257-L12263` → after: `L11619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619) · [Before (L12257-L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12257-L12263)

```diff
-             this.backend = mm, this.registration = void 0, this.registration = new Qm(mm, (() => mm.addCaves(Hm)))
-           }
-           idNow() {
-             return this.registration.idNow()
-           }
-           chunk(mm, Hm, Um) {
-             return this.backend.cavesChunk(this.registration.idNow(), mm, Hm, Um)
+             this.outer = mm, this.makeJs = xm, this.js = null
```

#### 371. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12265-L12266` → after: `L11621-L11624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11621-L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11621-L11624) · [Before (L12265-L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12265-L12266)

```diff
-           column(mm, Hm, Um, dm) {
-             return this.backend.cavesColumn(this.registration.idNow(), mm, Hm, Um, dm)
+           generateAndSet(mm, xm, Qm) {
+             const am = this.outer.get(mm, xm);
+             if (null === am) return this.js ??= this.makeJs(), void this.js.generateAndSet(mm, xm, Qm);
+             Qm.set(mm, xm, Om.d.GroundHeight, am[Om.d.GroundHeight]), Qm.set(mm, xm, Om.d.WaterHeight, am[Om.d.WaterHeight]), Qm.set(mm, xm, Om.d.CavesAllowedBelowY, am[Om.d.CavesAllowedBelowY]), Qm.set(mm, xm, Om.d.IsLake, am[Om.d.IsLake])
```

#### 372. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12274-L12275` → after: `L11628-L11629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11628-L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11628-L11629) · [Before (L12274-L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12274-L12275)

```diff
-           constructor(mm, Hm, Um, dm, xm) {
-             this.backend = mm, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== dm, this.placement = xm, this.registration = new Qm(mm, (() => mm.addTerrain(Hm, null === Um ? null : Um.idNow(), dm, null === xm ? null : xm.s … [truncated]
+           constructor(mm, xm, Qm, am, Xm, Om, nm, gm) {
+             this.biomeSelector = mm, this.chunkX = xm, this.chunkZ = Qm, this.vy = am, this.biomeIds = Xm, this.stoneIds = Om, this.outer = nm, this.js = gm
```

#### 373. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12277-L12278` → after: `L11631-L11632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11631-L11632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11631-L11632) · [Before (L12277-L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12277-L12278)

```diff
-           idNow() {
-             return this.registration.idNow()
+           inner(mm, xm) {
+             return mm >= this.chunkX && mm < this.chunkX + this.vy && xm >= this.chunkZ && xm < this.chunkZ + this.vy
```

#### 374. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12280-L12281` → after: `L11634-L11637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11634-L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11634-L11637) · [Before (L12280-L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12280-L12281)

```diff
-           chunk(mm, Hm, Um, dm) {
-             return this.backend.terrainChunk(this.registration.idNow(), mm, Hm, Um, dm)
+           biome(mm, xm) {
+             if (this.inner(mm, xm)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(mm, xm));
+             const Qm = this.outer.get(mm, xm);
+             return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biome : this.biomeSelector.getBiomeFromId(Qm[RQ])
```

#### 375. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12283-L12284` → after: `L11639-L11642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11639-L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11639-L11642) · [Before (L12283-L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12283-L12284)

```diff
-           column(mm, Hm, Um, dm, xm, Am) {
-             return this.backend.terrainColumn(this.registration.idNow(), mm, Hm, Um, dm, xm, Am)
+           biomeId(mm, xm) {
+             if (this.inner(mm, xm)) return this.biomeIds.get(mm, xm);
+             const Qm = this.outer.get(mm, xm);
+             return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biomeId : Qm[RQ]
```

#### 376. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12286-L12287` → after: `L11644-L11647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11644-L11647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11644-L11647) · [Before (L12286-L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12286-L12287)

```diff
-           surface(mm, Hm, Um) {
-             return this.backend.terrainSurface(this.registration.idNow(), mm, Hm, Um)
+           stoneTypeId(mm, xm) {
+             if (this.inner(mm, xm)) return this.stoneIds.get(mm, xm);
+             const Qm = this.outer.get(mm, xm);
+             return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biomeModifiers.stoneTypeId : Qm[HQ]
```

#### 377. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12299` → after: `L11652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11652) · [Before (L12299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12299)

```diff
-             this.backend = mm, this.registration = void 0, this.registration = new Qm(mm, (() => mm.addLoot(Hm)))
+             this.native = mm, this.parts = xm
```

#### 378. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12301-L12302` → after: `L11654-L11688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11654-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11654-L11688) · [Before (L12301-L12302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12301-L12302)

```diff
-           chest(mm, Hm, Um, dm) {
-             return this.backend.lootChest(this.registration.idNow(), mm, Hm, Um, dm)
+           make(mm, xm) {
+             const {
+               parts: Qm
+             } = this, Xm = Qm.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, xm);
+             if (Xm.length > em.u) return null;
+             const nm = Qm.caveFreeCentre(mm, xm),
+               gm = this.native.chunk(mm, xm, Xm, nm);
+             if (null === gm) return null;
+             const Ym = gm.heightmap.slice(),
+               cm = new am.f(Qm.vy, [mm, xm], gm.biomeIds.slice()),
+               Km = new am.f(Qm.vy, [mm, xm], gm.stoneIds.slice()),
+               ym = null === gm.Sx ? null : gm.Sx.slice(),
+               Fm = (this.native.hasSurface ? em.H : 0) | (null === this.native.placement ? 0 : em.E & this.native.placement.stages),
+               bm = null !== ym && 0 !== Fm ? this.native.surface(mm, xm, Fm) : null,
+               {
+                 nearestFixedPrefabInfoForChunk: Vm,
+ ... (19 more added lines; see GitHub link above)
```

#### 379. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12307-L12310` → after: `L11693-L11695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11693-L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11693-L11695) · [Before (L12307-L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12307-L12310)

```diff
-           const Hm = pm;
-           if (null === Hm) return null;
-           const Um = mm();
-           return null === Um ? null : new Cm(Hm, Um)
+           for (const xm in mm)
+             if (null === (0, xx.c)(mm[xm])) return null;
+           return mm
```

#### 380. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12312-L12365` → after: `L11697-L11818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11697-L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11697-L11818) · [Before (L12312-L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12312-L12365)

```diff
-       },
-       66842: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           d: () => gm,
-           h: () => Xm,
-           i: () => qm,
-           m: () => cm,
-           o: () => nm,
-           q: () => Tm,
-           u: () => Cm,
-           x: () => Mm,
-           A: () => pm,
-           E: () => Qm,
-           I: () => lm,
-           L: () => Km,
-           O: () => sm,
- ... (38 more removed lines; see GitHub link above)
+ 
+         function Xa(mm, xm) {
+           if (null === xm && mm.carveGround !== Ex.h.prototype.carveGround) return null;
+           let Qm = null;
+           if (null !== xm) {
+             const am = (0, Zx.j)(mm, xm);
+             Qm = null === am ? null : {
+               kind: "wasteland",
+               tables: am
+             }
+           } else if (mm.getHeightmapVal === Ex.h.prototype.getHeightmapVal) {
+             const xm = (0, xx.f)(mm._heightmapSimplex);
+             Qm = null === xm ? null : {
+               kind: "octaves",
+               octaves: xm
+             }
+ ... (106 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12367-L12374` → after: `L11820-L11841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11820-L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11820-L11841) · [Before (L12367-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12367-L12374)

```diff
-             }(mm);
-             this.p = function(mm) {
-               const Hm = new Uint8Array(256);
-               for (let Um = 0; Um < 256; Um++) Hm[Um] = Um;
-               for (let Um = 0; Um < 255; Um++) {
-                 const dm = Um + ~~(mm() * (256 - Um)),
-                   xm = Hm[Um];
-                 Hm[Um] = Hm[dm], Hm[dm] = xm
+             }(am),
+             Vm = function(mm) {
+               const xm = (0, xx.i)(mm.pointGenerator),
+                 Qm = (0, xx.f)(mm.lakeRadiusNoiseModifier),
+                 am = aa({
+                   minRadius: mm.minRadius,
+                   maxRadius: mm.maxRadius,
+                   minGapFromHydrologyWater: mm.minGapFromHydrologyWater,
+                   needOutsideWaterDist: mm.needOutsideWaterDist,
+                   lakeRadiusNoiseAmplitude: mm.lakeRadiusNoiseAmplitude
+                 });
+               if (mm.constructor !== px || null === xm || null === Qm || "string" !== typeof mm.seed || null === am) return null;
+               const {
+                 lakeRadiusNoiseAmplitude: Xm,
+                 ...Om
+               } = am;
+ ... (6 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12376-L12415` → after: `L11843-L11859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11843-L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11843-L11859) · [Before (L12376-L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12376-L12415)

```diff
-               return Hm
-             }(Hm), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
-             for (let Um = 0; Um < 512; Um++) this.perm[Um] = this.p[255 & Um], this.permMod12[Um] = this.perm[Um] % 12
-           }
-           noise2D(mm, Hm) {
-             const Um = this.permMod12,
-               dm = this.perm;
-             let xm = 0,
-               Bm = 0,
-               Pm = 0;
-             const Lm = (mm + Hm) * Am,
-               Fm = Math.floor(mm + Lm),
-               bm = Math.floor(Hm + Lm),
-               am = (Fm + bm) * Dm,
-               km = mm - (Fm - am),
-               Rm = Hm - (bm - am);
- ... (24 more removed lines; see GitHub link above)
+             }(am.scatteredLakes),
+             Dm = (0, xx.c)(xm.biomesTotalFrequency),
+             um = (0, xx.c)(xm.biomeOffsetBound);
+           return null === Km || null === ym || null === em || null === Fm || null === bm || null === Vm || null === Dm || null === um || null !== gm && null === cm ? null : {
+             seed: xm.seed,
+             zx: Om,
+             entries: nm,
+             biomesTotalFrequency: Dm,
+             biomePoints: Km,
+             biomeOffset: ym,
+             biomeOffsetBound: um,
+             globalOffset: em,
+             perturb: Fm,
+             ox: Boolean(am.ox),
+             water: bm,
+             scatteredLakes: Vm,
+ ... (1 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12417-L12447` → after: `L11861-L11902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11861-L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11861-L11902) · [Before (L12417-L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12417-L12447)

```diff
-           noise3D(mm, Hm, Um) {
-             const dm = this.permMod12,
-               xm = this.perm;
-             let Am, Dm, Lm, Fm;
-             const bm = (mm + Hm + Um) * Bm,
-               am = Math.floor(mm + bm),
-               km = Math.floor(Hm + bm),
-               Rm = Math.floor(Um + bm),
-               lm = (am + km + Rm) * Pm,
-               Im = mm - (am - lm),
-               Nm = Hm - (km - lm),
-               sm = Um - (Rm - lm);
-             let pm, Mm, Km, Qm, qm, cm;
-             Im >= Nm ? Nm >= sm ? (pm = 1, Mm = 0, Km = 0, Qm = 1, qm = 1, cm = 0) : Im >= sm ? (pm = 1, Mm = 0, Km = 0, Qm = 1, qm = 0, cm = 1) : (pm = 0, Mm = 0, Km = 1, Qm = 1, qm = 0, cm = 1) : Nm < sm ? (pm = 0, Mm = 0, Km = 1, Qm = 0, qm = 1, cm = 1) : Im < sm ? (pm = 0, Mm … [truncated]
-             const Xm = Im - pm + Pm,
-               tm = Nm - Mm + Pm,
- ... (15 more removed lines; see GitHub link above)
+         }
+         const na = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
+           ga = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];
+ 
+         function Ya(mm) {
+           const {
+             seed: xm,
+             spanWaterId: Qm,
+             stillWaterId: am,
+             sandId: Xm,
+             clayId: Om,
+             chalkId: nm
+           } = mm, gm = function(mm) {
+             const xm = mm;
+             if (!Gx(mm, WQ, ga) || xm.vy !== rx || !Array.isArray(xm.deadWoodIds)) return null;
+             const Qm = [];
+ ... (26 more added lines; see GitHub link above)
```

#### 384. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12449-L12453` → after: `L11904-L11921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11904-L11921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11904-L11921) · [Before (L12449-L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12449-L12453)

```diff
-             let rm = .6 - Xm * Xm - tm * tm - jm * jm;
-             if (rm < 0) Dm = 0;
-             else {
-               const mm = 3 * dm[um + pm + xm[Tm + Mm + xm[em + Km]]];
-               rm *= rm, Dm = rm * rm * (hm[mm] * Xm + hm[mm + 1] * tm + hm[mm + 2] * jm)
+             const Xm = [];
+             for (const nm of Object.keys(xm.treeInfos)) {
+               const {
+                 trunkBlockId: mm,
+                 trunkBaseId: am,
+                 canopyLeavesId: Om,
+                 canopyLeavesWithDropId: gm,
+                 canopyType: Ym
+               } = xm.treeInfos[nm], cm = Number(nm);
+               if (!Number.isInteger(cm) || cm < 0 || cm > 255 || !Qm[Ym] || void 0 === gm) return null;
+               for (; Xm.length <= cm;) Xm.push(null);
+               Xm[cm] = {
+                 trunk: sx(mm),
+                 trunkBase: sx(am),
+                 leaves: sx(Om),
+                 leavesWithDrop: null === gm ? null : sx(gm),
+ ... (2 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12455-L12459` → after: `L11923-L11927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11923-L11927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11923-L11927) · [Before (L12455-L12459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12455-L12459)

```diff
-             let gm = .6 - Zm * Zm - Cm * Cm - nm * nm;
-             if (gm < 0) Lm = 0;
-             else {
-               const mm = 3 * dm[um + Qm + xm[Tm + qm + xm[em + cm]]];
-               gm *= gm, Lm = gm * gm * (hm[mm] * Zm + hm[mm + 1] * Cm + hm[mm + 2] * nm)
+             const Om = [];
+             for (const nm of na) {
+               const mm = xm.blockMetadata[nm];
+               if (void 0 === mm || null === mm) return null;
+               Om.push(sx(mm.id))
```

#### 386. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12461-L12465` → after: `L11929-L11936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11929-L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11929-L11936) · [Before (L12461-L12465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12461-L12465)

```diff
-             let ym = .6 - om * om - zm * zm - Jm * Jm;
-             if (ym < 0) Fm = 0;
-             else {
-               const mm = 3 * dm[um + 1 + xm[Tm + 1 + xm[em + 1]]];
-               ym *= ym, Fm = ym * ym * (hm[mm] * om + hm[mm + 1] * zm + hm[mm + 2] * Jm)
+             return {
+               maxHeight: mm.maxTreeHeight,
+               types: Xm,
+               canopies: Qm,
+               dead: Ym.m.Dead,
+               fallenLog: Ym.m.FallenLog,
+               deadWoods: xm.deadWoodIds.map(sx),
+               vines: Om
```

#### 387. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12467` → after: `L11938-L11999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11938-L11999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11938-L11999) · [Before (L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12467)

```diff
-             return 32 * (Am + Dm + Lm + Fm)
+           }(mm.treeGenerator), cm = Ux(mm.riverbedFeatureGenerator);
+           return null !== gm && null !== cm && Gx(mm, qQ, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && Gx(mm.prefabGenerator, hQ, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof xm && (0 | am) === am ? {
+             trees: gm,
+             seed: xm,
+             riverbed: cm,
+             spanWater: sx(Qm),
+             stillWater: am,
+             sand: sx(Xm),
+             clay: sx(Om),
+             chalk: sx(nm)
+           } : null
+         }
+         const va = new WeakMap;
+ 
+         function ca(mm, xm, Qm) {
+           let am = va.get(mm);
+ ... (46 more added lines; see GitHub link above)
```

#### 388. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12469-L12523` → after: `L12001-L12007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12001-L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12001-L12007) · [Before (L12469-L12523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12469-L12523)

```diff
-           noise4D(mm, Hm, Um, dm) {
-             const xm = this.perm;
-             let Am, Dm, Bm, Pm, hm;
-             const am = (mm + Hm + Um + dm) * Lm,
-               km = Math.floor(mm + am),
-               Rm = Math.floor(Hm + am),
-               lm = Math.floor(Um + am),
-               Im = Math.floor(dm + am),
-               Nm = (km + Rm + lm + Im) * Fm,
-               sm = mm - (km - Nm),
-               pm = Hm - (Rm - Nm),
-               Mm = Um - (lm - Nm),
-               Km = dm - (Im - Nm);
-             let Qm = 0,
-               qm = 0,
-               cm = 0,
- ... (39 more removed lines; see GitHub link above)
+           lookIndex(mm, xm) {
+             if (null === this.shared) {
+               const mm = Uint16Array.from(this.prefabGenerator.specialBlockIds());
+               this.shared = {
+                 special: mm,
+                 looks: Fa(this.backend, mm)
+               }
```

#### 389. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12525-L12529` → after: `L12009-L12023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12009-L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12009-L12023) · [Before (L12525-L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12525-L12529)

```diff
-             let LH = .6 - rm * rm - gm * gm - ym * ym - Em * Em;
-             if (LH < 0) Dm = 0;
-             else {
-               const mm = xm[xH + tm + xm[AH + jm + xm[DH + Zm + xm[BH + Cm]]]] % 32 * 4;
-               LH *= LH, Dm = LH * LH * (bm[mm] * rm + bm[mm + 1] * gm + bm[mm + 2] * ym + bm[mm + 3] * Em)
+             const {
+               shared: Qm
+             } = this;
+             let am = Qm.looks.get(mm);
+             void 0 === am && (am = new Map, Qm.looks.set(mm, am));
+             let Xm = am.get(xm);
+             if (void 0 === Xm) {
+               const {
+                 backend: Om,
+                 methods: nm
+               } = this, gm = xm === ya ? Ka : Qm.special, Ym = xm === ya || null === xm ? Ka : xm;
+               Xm = new em.b(Om, (() => {
+                 const xm = ca(Om, nm, mm);
+                 return -1 === xm ? -1 : nm.addLook(xm, gm, Ym)
+               })), am.set(xm, Xm)
```

#### 390. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12531-L12535` → after: `L12025-L12054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12025-L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12025-L12054) · [Before (L12531-L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12531-L12535)

```diff
-             let FH = .6 - Vm * Vm - Wm * Wm - Om * Om - fm * fm;
-             if (FH < 0) Bm = 0;
-             else {
-               const mm = xm[xH + nm + xm[AH + om + xm[DH + zm + xm[BH + Jm]]]] % 32 * 4;
-               FH *= FH, Bm = FH * FH * (bm[mm] * Vm + bm[mm + 1] * Wm + bm[mm + 2] * Om + bm[mm + 3] * fm)
+             return Xm.idNow()
+           }
+           columnValues(mm, xm, Qm, am) {
+             const Xm = [],
+               Om = (Qm, am, Xm, Om) => Qm < mm + rx && am >= mm && Xm < xm + rx && Om >= xm;
+             for (const gm of Qm) {
+               const {
+                 prefab: mm,
+                 worldBox: xm,
+                 blockIdMapping: Qm,
+                 chestLocationToQuality: am,
+                 spawnerBlockLocationToBlockId: nm
+               } = gm;
+               if (!Om(xm.minX, xm.maxX, xm.minZ, xm.maxZ)) continue;
+               const {
+                 x: Ym,
+ ... (14 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12537-L12541` → after: `L12056-L12068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12056-L12068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12056-L12068) · [Before (L12537-L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12537-L12541)

```diff
-             let hH = .6 - Gm * Gm - wm * wm - Ym * Ym - im * im;
-             if (hH < 0) Pm = 0;
-             else {
-               const mm = xm[xH + um + xm[AH + Tm + xm[DH + em + xm[BH + Sm]]]] % 32 * 4;
-               hH *= hH, Pm = hH * hH * (bm[mm] * Gm + bm[mm + 1] * wm + bm[mm + 2] * Ym + bm[mm + 3] * im)
+             for (const {
+                 schematic: gm,
+                 bottomLeftX: Ym,
+                 bottomLeftZ: cm,
+                 floorY: Km,
+                 topRightX: ym,
+                 topRightZ: em
+               }
+               of am) {
+               if (!Om(Ym, ym, cm, em)) continue;
+               const mm = this.lookIndex(gm, ya);
+               if (-1 === mm) return null;
+               Xm.push(mm, Ym, Km, cm, 8, 0, 0)
```

#### 392. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12543-L12547` → after: `L12070-L12191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12070-L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12070-L12191) · [Before (L12543-L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12543-L12547)

```diff
-             let bH = .6 - mH * mH - HH * HH - UH * UH - dH * dH;
-             if (bH < 0) hm = 0;
-             else {
-               const mm = xm[xH + 1 + xm[AH + 1 + xm[DH + 1 + xm[BH + 1]]]] % 32 * 4;
-               bH *= bH, hm = bH * bH * (bm[mm] * mH + bm[mm + 1] * HH + bm[mm + 2] * UH + bm[mm + 3] * dH)
+             const nm = Int32Array.from(Xm);
+             return nm.every(((mm, xm) => mm === Xm[xm])) ? nm : null
+           }
+         }
+         const Va = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];
+ 
+         function Da(mm) {
+           if (!(mm instanceof Ex.h)) return null;
+           if ((0, Zx.f)(mm)) return {
+             wasteland: !0
+           };
+           const xm = Ex.h.prototype;
+           if (Va.every((Qm => mm[Qm] === xm[Qm]))) return {
+             snowy: !1,
+             topsoil: sx(mm.topsoilBlockType),
+             lowsoil: sx(mm.lowsoilBlockType)
+ ... (106 more added lines; see GitHub link above)
```

#### 393. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12549` → after: `L12193-L12195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12193-L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12193-L12195) · [Before (L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12549)

```diff
-             return 27 * (Am + Dm + Bm + Pm + hm)
+             if (Km === em.g) return [];
+             const ym = Km === em.l ? "base" : null !== (Om = this.specialBlocksOf(Km)) && void 0 !== Om ? Om : "none";
+             return "none" !== ym && nm.set(gm.fillOut()), ym
```

#### 394. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12551-L12584` → after: `L12197-L12198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12197-L12198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12197-L12198) · [Before (L12551-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12551-L12584)

```diff
-         };
-         var km = Um(66817),
-           Rm = Um(66845);
- 
-         function lm(mm, Hm, Um) {
-           return Math.abs(mm[0] - Hm) + Math.abs(mm[1] - Um)
-         }
- 
-         function Im(mm, Hm) {
-           const Um = mm[0] - Hm[0],
-             dm = mm[1] - Hm[1];
-           return Um * Um + dm * dm
-         }
- 
-         function Nm(mm, Hm, Um) {
-           const dm = mm[0] - Hm,
- ... (18 more removed lines; see GitHub link above)
+           specialBlocksOf(mm) {
+             return mm === em.g ? [] : (mm & em.i) === em.r ? this.lootChests(mm >> em.o) : null
```

#### 395. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12586-L12598` → after: `L12200-L12211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12200-L12211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12200-L12211) · [Before (L12586-L12598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12586-L12598)

```diff
-         }
- 
-         function Mm(mm, Hm, Um) {
-           const dm = Im(Hm, Um),
-             xm = ((mm[0] - Hm[0]) * (Um[0] - Hm[0]) + (mm[1] - Hm[1]) * (Um[1] - Hm[1])) / dm;
-           return sm(mm, Hm[0] + xm * (Um[0] - Hm[0]), Hm[1] + xm * (Um[1] - Hm[1]))
-         }
- 
-         function Km(mm) {
-           if (Math.abs(mm[0]) < 1e-4) mm[0] = 0, mm[1] = 1;
-           else {
-             const Hm = Math.sqrt(mm[0] * mm[0] + mm[1] * mm[1]);
-             mm[0] = mm[0] / Hm, mm[1] = mm[1] / Hm
+           lootChests(mm) {
+             if (0 === mm) return [];
+             const xm = this.methods.fillChests(mm).slice();
+             return Array.from({
+               length: mm
+             }, ((mm, Qm) => {
+               const [am, Xm, Om, nm] = xm.subarray(4 * Qm);
+               return {
+                 pos: [am, Xm, Om],
+                 ...this.prefabGenerator.lootChestData(am, Xm, Om, nm)
+               }
+             }))
```

#### 396. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12602` → after: `L12215-L12216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12215-L12216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12215-L12216) · [Before (L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12602)

```diff
-         function Qm(mm) {
+         function ta(mm, xm, Qm) {
+           const am = [];
```

#### 397. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12604-L12605` → after: `L12218-L12232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12218-L12232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12218-L12232) · [Before (L12604-L12605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12604-L12605)

```diff
-           for (const {
-               amplitude: Um
+           for (; Xm < mm.length;) {
+             if (Xm + Aa > mm.length) return null;
+             const Om = xm.prefabs[mm[Xm]],
+               nm = mm[Xm + 6],
+               gm = mm[Xm + 7],
+               Ym = Xm + Aa + nm + gm;
+             if (void 0 === Om || nm !== Om.chestLocations.length || gm !== Om.spawnerBlockLocations.length || Ym > mm.length) return null;
+             const cm = Om.transformationsEnabled ? xm.rotationValues[mm[Xm + 3]] : 0,
+               Km = !!Om.transformationsEnabled && xm.mirrorValues[mm[Xm + 4]];
+             if (void 0 === cm || void 0 === Km) return null;
+             const ym = [];
+             for (let xm = 0; xm < nm; xm++) {
+               const Qm = Ja(Om.chestLocations[xm].qualityDistribution, mm[Xm + Aa + xm]);
+               if (void 0 === Qm) return null;
+               ym.push(Qm)
```

#### 398. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12607` → after: `L12234-L12242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12234-L12242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12234-L12242) · [Before (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12607)

```diff
-             of mm.customOctaves) Hm += Um;
+             const em = [];
+             for (let xm = 0; xm < gm; xm++) {
+               const Qm = Ja(Om.spawnerBlockLocations[xm].mobTypeDistribution, mm[Xm + Aa + nm + xm]);
+               if (void 0 === Qm) return null;
+               em.push(Qm)
+             }
+             const Fm = wQ(Om, mm[Xm + 1], mm[Xm + 2], cm, Km);
+             am.push(Qm.prefabAtPoint(Fm, cm, Km, mm[Xm + 5], ym, em)), Xm = Ym
+           }
```

#### 399. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12611-L12621` → after: `L12253-L12254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12253-L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12253-L12254) · [Before (L12611-L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12611-L12621)

```diff
-           constructor(mm, Hm) {
-             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== Hm, "Seed must be defined"), this.customOctaves = mm, this.seed = Hm, this.native = (0, Rm._)(Hm, mm), null === this.native)
-               for (let Um = 0; Um < mm.length; Um++) this._simplexes.push(new am(`${Hm}${Um}`))
-           }
-           maxMagnitude() {
-             let mm = 1;
-             for (const {
-                 amplitude: Hm
-               }
-               of this.customOctaves) mm += Math.abs(Hm);
-             return mm
+           constructor(mm, xm, Qm, am, Xm, Om) {
+             this.methods = mm, this.terrain = xm, this.fill = Qm, this.parts = am, this.live = Xm, this.prefabGenerator = Om
```

#### 400. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12623-L12631` → after: `L12256-L12274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12256-L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12256-L12274) · [Before (L12623-L12631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12623-L12631)

```diff
-           getOctaves(mm, Hm) {
-             if (null !== this.native) return this.native.getOctaves(mm, Hm);
-             let Um = 0;
-             for (let dm = 0; dm < this.customOctaves.length; dm++) {
-               const {
-                 amplitude: xm,
-                 frequency: Am
-               } = this.customOctaves[dm];
-               Um += this._simplexes[dm].noise2D(mm * Am, Hm * Am) * xm
+           make(mm, xm, Qm) {
+             if (!ua(mm, xm, Qm)) return null;
+             const {
+               methods: am,
+               parts: Xm
+             } = this, Om = Xm.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, Qm);
+             if (Om.length > em.u) return null;
+             const nm = this.fill.idNow();
+             let gm = am.makeChunk(this.terrain.idNow(), nm, mm, xm, Qm, Om, Xm.caveFreeCentre(mm, Qm));
+             if (gm === em.e) {
+               const Xm = ta(am.chunkPrefabs(), this.live, this.prefabGenerator),
+                 Ym = null === Xm ? null : this.fill.prefabValues(mm, Qm, Xm, Om);
+               if (null === Ym) return null;
+               gm = am.finishChunk(nm, mm, xm, Qm, Ym)
+             }
+             const Ym = this.fill.specialBlocksOf(gm);
+ ... (3 more added lines; see GitHub link above)
```

#### 401. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12637-L12638` → after: `L12281-L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12281-L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12281-L12340) · [Before (L12637-L12638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12637-L12638)

```diff
-           constructor(mm, Hm, Um) {
-             this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Um, "Seed must be defined"), this.customOctaves = mm, this.threshold = Hm, this.remainingAmplitudes = new Arr … [truncated]
+           constructor(mm, xm, Qm, Xm, nm, gm, Ym, cm, Km, Fm, bm) {
+             var Vm, Dm, um, tm, Jm, Am, Zm, km, om;
+             if (this.vy = mm, this.hashChunkContents = Km, this.KQ = bm, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
+               const mm = nm ? 1750 : 125;
+               Sa = new ym.c("chunk columns", mm, 4e4)
+             }
+             this.chunkColumnInfos = Sa.partition(), this.cactusIds = new Set([xm.Cactus.id, xm["Fat Cactus"].id]), this.caveGenerator = new Pm(Xm, mm, xm, null !== (Vm = null === Ym || void 0 === Ym ? void 0 : Ym.Sx.Gx) && void 0 !== Vm ? Vm : "Lava");
+             const Sm = new ox(xm, Xm, mm, null !== (Dm = null === Ym || void 0 === Ym ? void 0 : Ym.xQ) && void 0 !== Dm ? Dm : [...kx, ...null !== (um = null === cm || void 0 === cm ? void 0 : cm.cQ) && void 0 !== um ? um : []]),
+               Tm = {
+                 vy: mm,
+                 blockMetadata: xm,
+                 worldGenerator: this,
+                 seed: Xm,
+                 biomeOpts: {
+                   oreGenerator: Sm
+                 }
+ ... (44 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12640-L12646` → after: `L12342-L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12342-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12342-L12427) · [Before (L12640-L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12640-L12646)

```diff
-             for (let xm = this.remainingAmplitudes.length - 1; xm >= 0; xm--) dm += this.customOctaves[xm].amplitude, this.remainingAmplitudes[xm] = dm;
-             if (this.native = (0, Rm._)(Um, mm, {
-                 remaining: this.remainingAmplitudes,
-                 low: Hm.low,
-                 high: Hm.high
-               }), null === this.native)
-               for (let xm = 0; xm < mm.length; xm++) this._simplexes.push(new am(`${Um}${xm}`))
+             for (const {
+                 amplitude: am
+               }
+               of this.heightmapPerturb.customOctaves) Gm += am;
+             this.waterBodyGenerator = new ix(this.biomeSelector, this.noWaterHeightmapGenerator, Xm, mm, Gm, this.needOutsideWaterDist, nm, null === (Am = null === Ym || void 0 === Ym ? void 0 : Ym.ox) || void 0 === Am || Am), this.caveDecorationGenerator = new tx(xm, mm, Xm, nul … [truncated]
+               vy: mm,
+               biomeSelector: this.biomeSelector,
+               caveGenerator: this.caveGenerator,
+               fixedPointPrefabTracker: this.fixedPointPrefabTracker,
+               closestBiomesForChunk: (mm, xm) => this.getClosestBiomesForChunk(mm, xm),
+               heightmapGenerator: (mm, xm, Qm) => new zQ.d(mm, xm, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, Qm),
+               caveFreeCentre: (xm, Qm) => (0, oa.c)(xm, Qm, mm, this.KQ)
+             };
+             const fm = (0, em.ib)((() => Oa(this)), this.caveGenerator.nativeCaves, (() => Ix(this)), (() => Hx(this)));
+             this.nativeColumnTerrain = null === fm ? null : new Qa(fm, this.terrainParts), this.nativePlacementLive = null !== (km = null === fm || void 0 === fm || null === (om = fm.placement) || void 0 === om ? void 0 : om.live) && void 0 !== km ? km : null, this.chunkFiller.na … [truncated]
+               const am = (0, em.mb)(),
+ ... (70 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12648-L12652` → after: `L12429-L12434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12429-L12434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12429-L12434) · [Before (L12648-L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12648-L12652)

```diff
-           getOctaves(mm, Hm) {
-             if (null !== this.native) return this.native.getOctaves(mm, Hm);
-             let Um = 0;
-             for (let dm = 0; dm < this.customOctaves.length; dm++) {
-               if (Um - this.remainingAmplitudes[dm] > this.threshold.high || Um + this.remainingAmplitudes[dm] < this.threshold.low) return km.d;
+           setCaveFreeStarts(mm) {
+             this.KQ = mm, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Sa.partition()
+           }
+           getChunk(mm, xm, Qm, am) {
+             try {
+               var Xm;
```

#### 404. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12654-L12657` → after: `L12436-L12447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12436-L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12436-L12447) · [Before (L12654-L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12654-L12657)

```diff
-                 amplitude: xm,
-                 frequency: Am
-               } = this.customOctaves[dm];
-               Um += this._simplexes[dm].noise2D(mm * Am, Hm * Am) * xm
+                 blocks: Om,
+                 specialBlocks: nm
+               } = null !== (Xm = this.nativeChunk(xm, Qm, am)) && void 0 !== Xm ? Xm : {
+                 blocks: mm.data,
+                 ...this.getChunkInternal(mm, xm, Qm, am)
+               };
+               return {
+                 hash: this.hashChunkContents(Om, JSON.stringify(nm)),
+                 specialBlocks: nm
+               }
+             } catch (Om) {
+               return console.log(Om.stack), void console.error(Om.stack)
```

#### 405. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12713-L12714` → after: `L12450-L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12450-L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12450-L12451) · [Before (L12713-L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12713-L12714)

```diff
-           get(mm, Hm, Um) {
-             return this.array.get(mm - this.chunkBottomLeft[0], Hm - this.chunkBottomLeft[1], Um)
+           getDistToLakeEdge(mm, xm, Qm) {
+             return this.waterBodyGenerator.getDistToScatteredLakeEdge(mm, xm, Qm)
```

#### 406. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12716-L12717` → after: `L12453-L12458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12453-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12453-L12458) · [Before (L12716-L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12716-L12717)

```diff
-           int16DataAt(mm, Hm) {
-             return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === Hm ? this.array.data : null
+           getOresForChunkColumn(mm, xm) {
+             const Qm = this.vy,
+               am = Math.floor(mm / Qm) * Qm,
+               Xm = Math.floor(xm / Qm) * Qm,
+               Om = Math.floor(Qm / 2);
+             return this.getClosestBiomesForChunk(am, Xm).getOrGenerate(am + Om, Xm + Om)[0].biome.oreGenerator.getOreBlocksForChunk(am, Xm)
```

#### 407. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12719-L12726` → after: `L12460-L12487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12460-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12460-L12487) · [Before (L12719-L12726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12719-L12726)

```diff
-         }
-         class Zm {
-           constructor(mm, Hm) {
-             let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             this.chunkBottomLeft = Hm, this.needOutsideChunkDist = Um, this.chunkTopRight = void 0, this.array = void 0;
-             const dm = mm + 2 * Um,
-               Am = new Array(dm * dm);
-             this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = xm()(Am, [dm, dm])
+           getGroundColumn(mm, xm) {
+             const Qm = Math.floor(mm / this.vy) * this.vy,
+               am = Math.floor(xm / this.vy) * this.vy,
+               {
+                 heightmapVals: Xm,
+                 caveHeightmapVals: nm,
+                 treesForChunk: gm,
+                 chunkPrefabs: Ym,
+                 surface: cm
+               } = this.getInfoForChunkColumn(Qm, am),
+               Km = Xm.get(mm, xm, Om.d.GroundHeight);
+             return {
+               kx: Km,
+               hasWater: Xm.get(mm, xm, Om.d.WaterHeight) > Km,
+               hasCaveOpening: Pm.isInCave(mm, Km, xm, nm),
+               isOccupied: gm.some((Qm => {
+ ... (12 more added lines; see GitHub link above)
```

#### 408. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12728-L12729` → after: `L12489-L12504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12489-L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12489-L12504) · [Before (L12728-L12729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12728-L12729)

```diff
-           isInBounds(mm, Hm) {
-             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && Hm >= this.chunkBottomLeft[1] && Hm <= this.chunkTopRight[1]
+           buildTerrainBiomes(mm, xm) {
+             const Qm = mm({
+               ...xm,
+               biomeAt: (mm, xm) => this.biomeSelector.getBiome(mm, xm).biome
+             });
+             if (0 === Qm.length) throw new Error("A world-gen terrain must build at least one biome");
+             const am = new Map;
+             for (const {
+                 biome: Om
+               }
+               of Qm) {
+               var Xm;
+               if ((null !== (Xm = am.get(Om.key)) && void 0 !== Xm ? Xm : Om) !== Om) throw new Error(`A world-gen terrain built two biomes keyed "${Om.key}"`);
+               am.set(Om.key, Om)
+             }
+             return [...Qm]
```

#### 409. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12731-L12732` → after: `L12506-L12543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12506-L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12506-L12543) · [Before (L12731-L12732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12731-L12732)

```diff
-           set(mm, Hm, Um) {
-             this.array.set(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, Hm - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Um)
+           getPrefabLootChests(mm, xm, Qm, am, Xm) {
+             const Om = new Map;
+             for (const Ym of this.prefabGenerator.getLootPrefabCentres(mm, xm, Qm, am, this.biomeSelector)) {
+               var nm;
+               if (void 0 !== Xm && Ym.prefab.name !== Xm) continue;
+               const mm = `${Math.floor(Ym.x/this.vy)}|${Math.floor(Ym.z/this.vy)}`,
+                 xm = null !== (nm = Om.get(mm)) && void 0 !== nm ? nm : [];
+               xm.push(Ym), Om.set(mm, xm)
+             }
+             const gm = [];
+             for (const Ym of Om.values()) {
+               const mm = Math.floor(Ym[0].x / this.vy) * this.vy,
+                 xm = Math.floor(Ym[0].z / this.vy) * this.vy,
+                 {
+                   mainBiomes: Qm,
+                   nearestFixedPrefabInfoForChunk: am,
+ ... (22 more added lines; see GitHub link above)
```

#### 410. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12734-L12735` → after: `L12545-L12546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12545-L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12545-L12546) · [Before (L12734-L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12734-L12735)

```diff
-           get(mm, Hm) {
-             return this.array.get(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, Hm - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
+           nativeChunk(mm, xm, Qm) {
+             return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(mm, Qm) ? null : this.nativeChunks.make(mm, xm, Qm)
```

#### 411. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12737-L12740` → after: `L12548-L12549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12548-L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12548-L12549) · [Before (L12737-L12740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12737-L12740)

```diff
-         }
-         class Cm {
-           constructor(mm, Hm) {
-             this.innerContiguousArray = mm, this.generator = Hm, this.outerSparseArray = []
+           getChunkInternal(mm, xm, Qm, am) {
+             return this.chunkFiller.fillChunk(mm, xm, Qm, am, this.getInfoForChunkColumn(xm, am))
```

#### 412. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12742-L12749` → after: `L12551-L12597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12551-L12597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12551-L12597) · [Before (L12742-L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12742-L12749)

```diff
-           static create(mm, Hm, Um) {
-             const dm = new Zm(mm, Hm);
-             for (let xm = Hm[0]; xm < Hm[0] + mm; xm++)
-               for (let Am = Hm[1]; Am < Hm[1] + mm; Am++) {
-                 const mm = Um.generate(xm, Am);
-                 dm.set(xm, Am, mm)
-               }
-             return new Cm(dm, Um)
+           getInfoForChunkColumn(mm, xm) {
+             var Qm, am, Xm;
+             if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === mm && this.mostRecentlyAccessedChunkColumnPos[1] === xm) return this.mostRecentlyAccessedChunkColumn;
+             const Om = this.chunkColumnInfos.get(mm, xm);
+             if (Om) return this.mostRecentlyAccessedChunkColumnPos[0] = mm, this.mostRecentlyAccessedChunkColumnPos[1] = xm, this.mostRecentlyAccessedChunkColumn = Om, Om;
+             const nm = this.getColumnTerrain(mm, xm),
+               {
+                 mainBiomes: gm,
+                 nearestFixedPrefabInfoForChunk: Ym,
+                 fixedPointPrefabsForChunk: cm,
+                 heightmapVals: Km,
+                 caveHeightmapVals: ym,
+                 native: em
+               } = nm,
+               Fm = null !== em && void 0 !== em && em.prefabs && null !== this.nativePlacementLive ? ta(em.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
+               bm = null !== Fm && void 0 !== Fm ? Fm : this.prefabGenerator.getPrefabsForChunk(mm, xm, Km, gm, ym, Ym, this.biomeSelector),
+ ... (31 more added lines; see GitHub link above)
```

#### 413. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12751-L12755` → after: `L12599-L12623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12599-L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12599-L12623) · [Before (L12751-L12755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12751-L12755)

```diff
-           getOrGenerate(mm, Hm) {
-             var Um;
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm);
-             let dm = null === (Um = this.outerSparseArray[mm]) || void 0 === Um ? void 0 : Um[Hm];
-             return void 0 !== dm || (dm = this.generator.generate(mm, Hm), this.outerSparseArray[mm] || (this.outerSparseArray[mm] = []), this.outerSparseArray[mm][Hm] = dm), dm
+           getColumnTerrain(mm, xm) {
+             var Qm, Xm;
+             return null !== (Qm = null === (Xm = this.nativeColumnTerrain) || void 0 === Xm ? void 0 : Xm.make(mm, xm)) && void 0 !== Qm ? Qm : function(mm, xm, Qm) {
+               const Xm = mm.closestBiomesForChunk(xm, Qm),
+                 {
+                   nearestFixedPrefabInfoForChunk: nm,
+                   fixedPointPrefabsForChunk: gm
+                 } = mm.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(xm, Qm),
+                 Ym = mm.heightmapGenerator(Xm, nm, mm.caveFreeCentre(xm, Qm)),
+                 cm = am.r.create(mm.vy, [xm, Qm], Om.d.NumFields, Ym),
+                 Km = mm.caveGenerator.getCaveHeightmapVals(xm, Qm, cm),
+                 ym = new LQ(Xm);
+               return {
+                 mainBiomes: ym,
+                 nearestFixedPrefabInfoForChunk: nm,
+                 fixedPointPrefabsForChunk: gm,
+ ... (9 more added lines; see GitHub link above)
```

#### 414. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12758-L12760` → after: `L12626-L12653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12626-L12653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12626-L12653) · [Before (L12758-L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12758-L12760)

```diff
-         class nm {
-           constructor(mm) {
-             this.generator = mm, this.cache = new Map
+       },
+       66701: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           c: () => nm,
+           g: () => gm
+         });
+         const am = 50,
+           Xm = {
+             x: 0,
+             z: 0
+           };
+ 
+         function Om(mm) {
+           return 1e3 * Math.round((mm - 300) / 1e3) + 300
+         }
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12762-L12769` → after: `L12655-L12659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12655-L12659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12655-L12659) · [Before (L12762-L12769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12762-L12769)

```diff
-           getOrGenerate(mm, Hm) {
-             let Um = this.cache.get(mm);
-             if (void 0 !== Um) {
-               const mm = Um.get(Hm);
-               if (void 0 !== mm) return mm
-             } else Um = new Map, this.cache.set(mm, Um);
-             const dm = this.generator.generate(mm, Hm);
-             return Um.set(Hm, dm), dm
+           let cm = Xm,
+             Km = Ym;
+           for (const Xm of am) {
+             const mm = Math.max(Math.abs(Xm.x - nm), Math.abs(Xm.z - gm));
+             mm < Km && (cm = Xm, Km = mm)
```

#### 416. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12772-L12783` → after: `L12663-L12691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12663-L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12663-L12691) · [Before (L12772-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12772-L12783)

```diff
-         class om {
-           constructor() {
-             this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
-           }
-           get(mm, Hm) {
-             if (mm !== this.lastX || Hm !== this.lastZ) {
-               var Um;
-               const dm = null === (Um = this.columns[mm]) || void 0 === Um ? void 0 : Um[Hm];
-               if (void 0 === dm) return;
-               this.keep(mm, Hm, dm)
-             }
-             return this.lastColumn
+ 
+         function gm(mm, xm, Qm) {
+           return null !== mm && Math.abs(xm - mm.x) < am && Math.abs(Qm - mm.z) < am
+         }
+       },
+       66593: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           c: () => Om,
+           f: () => nm,
+           i: () => gm
+         });
+         var am = Qm(66596),
+           Xm = Qm(66600);
+ 
+         function Om(mm) {
+           return "number" === typeof mm ? mm : null
+ ... (13 more added lines; see GitHub link above)
```

#### 417. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12785-L12786` → after: `L12693-L12696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12693-L12696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12693-L12696) · [Before (L12785-L12786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12785-L12786)

```diff
-           getOrCreate(mm, Hm) {
-             return mm === this.lastX && Hm === this.lastZ || this.keep(mm, Hm, (this.columns[mm] ??= [])[Hm] ??= []), this.lastColumn
+           return {
+             seeds: xm,
+             amplitudes: Qm,
+             frequencies: am
```

#### 418. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12788-L12789` → after: `L12698-L12709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12698-L12709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12698-L12709) · [Before (L12788-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12788-L12789)

```diff
-           keep(mm, Hm, Um) {
-             this.lastX = mm, this.lastZ = Hm, this.lastColumn = Um
+         }
+ 
+         function gm(mm) {
+           if (mm.constructor !== am.d || mm.useJitteredGrid || null !== mm.variableDensitySettings || !mm.useKthClosestPoint || "string" !== typeof mm.seed) return null;
+           const xm = Om(mm.gridSize - (mm.customCellGap || mm.minDist)),
+             Qm = Om(mm.gridSize),
+             Xm = Om(mm.minDist);
+           return null === xm || null === Qm || null === Xm ? null : {
+             seed: mm.seed,
+             gridSize: Qm,
+             minDistance: Xm,
+             shapeSize: xm
```

#### 419. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12792-L12794` → after: `L12712-L12740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12712-L12740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12712-L12740) · [Before (L12792-L12794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12792-L12794)

```diff
-         class zm {
-           constructor() {
-             this.columns = new om
+       },
+       66585: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           d: () => nm,
+           f: () => cm,
+           j: () => ym,
+           m: () => em,
+           o: () => Fm
+         });
+         var am = Qm(66593);
+         const Xm = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
+           Om = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "B … [truncated]
+           nm = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
+           gm = 65535;
+ 
+         function Ym(mm) {
+ ... (13 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12796` → after: `L12742-L12770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12742-L12770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12742-L12770) · [Before (L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12796)

```diff
-           get(mm, Hm, Um) {
+           return xm
+         }
+ 
+         function ym(mm, xm) {
+           const Qm = Xm.indexOf(xm.look),
+             Om = Km(xm.heights),
+             {
+               lowsoilBlockType: nm,
+               strataDepth: gm
+             } = mm,
+             cm = (0, am.c)(xm.canyonCut),
+             ym = (0, am.c)(xm.outcropChance);
+           return -1 !== Qm && null !== Om && null !== cm && null !== ym && Ym(nm) && Ym(gm) ? {
+             look: Qm,
+             heights: Om,
+             canyonCut: cm,
+ ... (13 more added lines; see GitHub link above)
```

#### 421. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12798-L12801` → after: `L12772-L12777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12772-L12777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12772-L12777) · [Before (L12798-L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12798-L12801)

```diff
-             return null === (dm = this.columns.get(mm, Hm)) || void 0 === dm ? void 0 : dm[Um]
-           }
-           set(mm, Hm, Um, dm) {
-             this.columns.getOrCreate(mm, Hm)[Um] = dm
+             return null !== (xm = Qm[mm]) && void 0 !== xm ? xm : 0
+           }));
+           return [xm, Xm, ...Om].map(am.c).includes(null) ? null : {
+             salt: 0 | xm,
+             chances: Om,
+             outcropChance: Xm
```

#### 422. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12804-L12812` → after: `L12780-L12797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12780-L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12780-L12797) · [Before (L12804-L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12804-L12812)

```diff
-         class Jm {
-           constructor(mm, Hm) {
-             this.outerSparseArray = mm, this.innerContiguousArray = Hm
-           }
-           get(mm, Hm, Um) {
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um);
-             const dm = this.outerSparseArray.get(mm, Hm, Um);
-             if (void 0 === dm) throw new Error(`Number not found for x=${mm}, z=${Hm}, thirdIndex=${Um}`);
-             return dm
+ 
+         function Fm(mm, xm) {
+           const Qm = Km([mm.globalHeight, mm.canyon, mm.canyonWarp, mm.canyonMask, mm.patch, mm.fine]),
+             Xm = Om.map((mm => {
+               var Qm;
+               return null === (Qm = xm[mm]) || void 0 === Qm ? void 0 : Qm.id
+             }));
+           if (null === (0, am.c)(mm.salt) || null === Qm || !Xm.every(Ym)) return null;
+           const [nm, gm, cm, ym, em, Fm] = Qm;
+           return {
+             salt: 0 | mm.salt,
+             globalHeight: nm,
+             canyon: gm,
+             canyonWarp: cm,
+             canyonMask: ym,
+             patch: em,
+ ... (2 more added lines; see GitHub link above)
```

#### 423. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12814-L12815` → after: `L12799-L12853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12799-L12853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12799-L12853) · [Before (L12814-L12815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12814-L12815)

```diff
-           int16DataAt(mm, Hm) {
-             return this.innerContiguousArray.int16DataAt(mm, Hm)
+         }
+       },
+       66604: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           $: () => rm,
+           B: () => ym,
+           E: () => Km,
+           H: () => gm,
+           J: () => Ym,
+           N: () => cm,
+           Q: () => Om,
+           U: () => Xm,
+           Y: () => nm,
+           ab: () => fm,
+           b: () => km,
+           e: () => um,
+ ... (39 more added lines; see GitHub link above)
```

#### 424. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12818-L12820` → after: `L12856-L12859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12856-L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12856-L12859) · [Before (L12818-L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12818-L12820)

```diff
-         const um = new class {
-           get(mm, Hm, Um) {}
-         };
+ 
+         function Zm() {
+           return Jm
+         }
```

#### 425. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12822-L12832` → after: `L12861-L12862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12861-L12862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12861-L12862) · [Before (L12822-L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12822-L12832)

```diff
-           constructor(mm, Hm) {
-             this.innerContiguousArray = mm, this.generator = Hm, this.outerSparseArray = new zm
-           }
-           static create(mm, Hm, Um, dm) {
-             const xm = new jm(mm, Hm, Um);
-             for (let Am = Hm[0]; Am < Hm[0] + mm; Am++)
-               for (let Um = Hm[1]; Um < Hm[1] + mm; Um++) dm.generateAndSet(Am, Um, xm);
-             return new Tm(xm, dm)
-           }
-           static fromInner(mm, Hm, Um, dm, xm) {
-             return new Tm(new jm(Hm, Um, dm, mm), xm)
+           constructor(mm, xm) {
+             this.backend = mm, this.add = xm, this.id = 0, this.generation = 0, this.register()
```

#### 426. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12834-L12840` → after: `L12864-L12865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12864-L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12864-L12865) · [Before (L12834-L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12834-L12840)

```diff
-           getOrGenerate(mm, Hm, Um) {
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um);
-             {
-               const dm = this.outerSparseArray.get(mm, Hm, Um);
-               if (void 0 !== dm) return dm
-             }
-             return this.generator.generateAndSet(mm, Hm, this.outerSparseArray), this.outerSparseArray.get(mm, Hm, Um)
+           idNow() {
+             return this.generation !== this.backend.generation.value && this.register(), this.id
```

#### 427. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12842-L12843` → after: `L12867-L12869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12867-L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12867-L12869) · [Before (L12842-L12843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12842-L12843)

```diff
-           viewJustInnerChunk() {
-             return new Jm(um, this.innerContiguousArray)
+           register() {
+             const mm = this.backend.generation.value;
+             this.id = this.add(), this.generation = mm
```

#### 428. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12847-L12852` → after: `L12873-L12874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12873-L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12873-L12874) · [Before (L12847-L12852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12847-L12852)

```diff
-           constructor() {
-             this.columns = new om
-           }
-           get(mm, Hm, Um, dm) {
-             var xm, Am;
-             return null === (xm = this.columns.get(mm, Hm)) || void 0 === xm || null === (Am = xm[Um]) || void 0 === Am ? void 0 : Am[dm]
+           constructor(mm, xm, Qm, am, Xm) {
+             this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => void 0 === Xm ? mm.addOctaves(xm, Qm, am) : mm.addThreshold(xm, Qm, am, Xm.remaining, Xm.low, Xm.high)))
```

#### 429. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12854-L12856` → after: `L12876-L12877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12876-L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12876-L12877) · [Before (L12854-L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12854-L12856)

```diff
-           set(mm, Hm, Um, dm, xm) {
-             const Am = this.columns.getOrCreate(mm, Hm);
-             Am[Um] || (Am[Um] = []), Am[Um][dm] = xm
+           getOctaves(mm, xm) {
+             return this.backend.octaves(this.registration.idNow(), mm, xm)
```

#### 430. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12861` → after: `L12901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12901) · [Before (L12861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12861)

```diff
-             this.outerSparseArray = mm, this.innerContiguousArray = Hm
+             this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => mm.addCaves(xm)))
```

#### 431. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12863-L12867` → after: `L12903-L12904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12903-L12904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12903-L12904) · [Before (L12863-L12867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12863-L12867)

```diff
-           get(mm, Hm, Um, dm) {
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um, dm);
-             const xm = this.outerSparseArray.get(mm, Hm, Um, dm);
-             if (void 0 === xm) throw new Error(`Number not found for x=${mm}, z=${Hm}, thirdIndex=${Um}, fourthIndex=${dm}`);
-             return xm
+           idNow() {
+             return this.registration.idNow()
```

#### 432. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12869-L12870` → after: `L12906-L12910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12906-L12910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12906-L12910) · [Before (L12869-L12870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12869-L12870)

```diff
-           int16DataAt(mm, Hm) {
-             return this.innerContiguousArray.int16DataAt(mm, Hm)
+           chunk(mm, xm, Qm) {
+             return this.backend.cavesChunk(this.registration.idNow(), mm, xm, Qm)
+           }
+           column(mm, xm, Qm, am) {
+             return this.backend.cavesColumn(this.registration.idNow(), mm, xm, Qm, am)
```

#### 433. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12873-L12875` → after: `L12913-L12916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12913-L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12913-L12916) · [Before (L12873-L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12873-L12875)

```diff
-         const rm = new class {
-           get(mm, Hm, Um, dm) {}
-         };
+ 
+         function rm(mm) {
+           return null === Jm ? null : new Tm(Jm, mm)
+         }
```

#### 434. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12877-L12878` → after: `L12918-L12919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12918-L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12918-L12919) · [Before (L12877-L12878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12877-L12878)

```diff
-           constructor(mm, Hm) {
-             this.innerContiguousArray = mm, this.generator = Hm, this.outerSparseArray = new em
+           constructor(mm, xm, Qm, am, Xm) {
+             this.backend = mm, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== am, this.placement = Xm, this.registration = new km(mm, (() => mm.addTerrain(xm, null === Qm ? null : Qm.idNow(), am, null === Xm ? null : Xm.s … [truncated]
```

#### 435. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12880-L12884` → after: `L12921-L12922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12921-L12922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12921-L12922) · [Before (L12880-L12884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12880-L12884)

```diff
-           static create(mm, Hm, Um, dm, xm) {
-             const Am = new tm(mm, Hm, Um, dm);
-             for (let Dm = Hm[0]; Dm < Hm[0] + mm; Dm++)
-               for (let Um = Hm[1]; Um < Hm[1] + mm; Um++) xm.generateAndSet(Dm, Um, Am);
-             return new gm(Am, xm)
+           idNow() {
+             return this.registration.idNow()
```

#### 436. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12886-L12888` → after: `L12924-L12925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12924-L12925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12924-L12925) · [Before (L12886-L12888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12886-L12888)

```diff
-           static fromInner(mm, Hm, Um, dm, xm, Am) {
-             const Dm = new tm(Hm, Um, dm, xm, mm);
-             return new gm(Dm, Am)
+           chunk(mm, xm, Qm, am) {
+             return this.backend.terrainChunk(this.registration.idNow(), mm, xm, Qm, am)
```

#### 437. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12890-L12896` → after: `L12927-L12928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12927-L12928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12927-L12928) · [Before (L12890-L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12890-L12896)

```diff
-           getOrGenerate(mm, Hm, Um, dm) {
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um, dm);
-             {
-               const xm = this.outerSparseArray.get(mm, Hm, Um, dm);
-               if (void 0 !== xm) return xm
-             }
-             return this.generator.generateAndSet(mm, Hm, this.outerSparseArray), this.outerSparseArray.get(mm, Hm, Um, dm)
+           column(mm, xm, Qm, am, Xm, Om) {
+             return this.backend.terrainColumn(this.registration.idNow(), mm, xm, Qm, am, Xm, Om)
```

#### 438. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12898-L12899` → after: `L12930-L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12930-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12930-L12931) · [Before (L12898-L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12898-L12899)

```diff
-           viewJustInnerChunk() {
-             return new Sm(rm, this.innerContiguousArray)
+           surface(mm, xm, Qm) {
+             return this.backend.terrainSurface(this.registration.idNow(), mm, xm, Qm)
```

#### 439. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12902-L12958` → after: `L12934-L12940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12934-L12940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12934-L12940) · [Before (L12902-L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12902-L12958)

```diff
-       },
-       66817: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           d: () => Pm,
-           g: () => Dm,
-           k: () => Lm,
-           o: () => Am,
-           q: () => Bm,
-           s: () => xm,
-           v: () => dm
-         });
-         const dm = {
-             seaLevel: 0,
-             bedrockLevel: -100
-           },
-           xm = -1e4,
- ... (41 more removed lines; see GitHub link above)
+ 
+         function sm(mm, xm, Qm, am) {
+           const Xm = Jm;
+           if (null === Xm) return null;
+           const Om = mm();
+           return null === Om ? null : new dm(Xm, Om, xm, null === xm ? null : Qm(), null === xm ? null : am())
+         }
```

#### 440. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12960-L12966` → after: `L12942-L12943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12942-L12943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12942-L12943) · [Before (L12960-L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12960-L12966)

```diff
-           constructor(mm) {
-             this.a = void 0, this.reseed(mm)
-           }
-           reseed(mm) {
-             let Hm = 2166136261;
-             for (let Um = 0; Um < mm.length; Um++) Hm = Math.imul(Hm ^ mm.charCodeAt(Um), 16777619);
-             this.a = Hm
+           constructor(mm, xm) {
+             this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => mm.addLoot(xm)))
```

#### 441. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12968-L12970` → after: `L12945-L12946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12945-L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12945-L12946) · [Before (L12968-L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12968-L12970)

```diff
-           next() {
-             let mm = this.a += 1831565813;
-             return mm = Math.imul(mm ^ mm >>> 15, 1 | mm), mm ^= mm + Math.imul(mm ^ mm >>> 7, 61 | mm), ((mm ^ mm >>> 14) >>> 0) / 4294967296
+           chest(mm, xm, Qm, am) {
+             return this.backend.lootChest(this.registration.idNow(), mm, xm, Qm, am)
```

#### 442. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12974-L12979` → after: `L12950-L12954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12950-L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12950-L12954) · [Before (L12974-L12979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12974-L12979)

```diff
-         function xm(mm, Hm) {
-           for (let Um = 0; Um < mm.length; Um++) {
-             const dm = Um + Math.floor(Hm.next() * (mm.length - Um));
-             [mm[Um], mm[dm]] = [mm[dm], mm[Um]]
-           }
-           return mm
+         function fm(mm) {
+           const xm = Jm;
+           if (null === xm) return null;
+           const Qm = mm();
+           return null === Qm ? null : new Gm(xm, Qm)
```

#### 443. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12981-L13002` → after: `L12956-L13018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12956-L13018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12956-L13018) · [Before (L12981-L13002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12981-L13002)

```diff
-         class Am {
-           constructor(mm) {
-             if (this.distribution = void 0, mm.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(mm)}`);
-             const Hm = new Set;
-             let Um = 0;
-             for (const xm of mm) {
-               const dm = xm.value;
-               if (Hm.has(dm)) throw new Error(`Values must be unique: ${JSON.stringify(mm)}`);
-               Hm.add(dm);
-               const Am = xm.weight;
-               if (Am <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(mm)}`);
-               Um += Am
-             }
-             let dm = 0;
-             this.distribution = mm.map((mm => {
-               let {
- ... (6 more removed lines; see GitHub link above)
+       },
+       66600: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           b: () => lm,
+           f: () => Tm,
+           g: () => om,
+           j: () => Sm,
+           n: () => fm,
+           r: () => Im,
+           s: () => Gm,
+           u: () => Am,
+           v: () => Jm,
+           y: () => km,
+           C: () => Dm,
+           E: () => Zm,
+           I: () => tm,
+ ... (47 more added lines; see GitHub link above)
```

#### 444. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13004-L13017` → after: `L13020-L13022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13020-L13022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13020-L13022) · [Before (L13004-L13017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13004-L13017)

```diff
-             }))
-           }
-           sample(mm) {
-             const Hm = mm.next();
-             for (const Um of this.distribution)
-               if (Hm < Um.cumulativeProbability) return Um.value;
-             return this.distribution[this.distribution.length - 1].value
-           }
-         }
-         class Dm {
-           constructor(mm, Hm) {
-             let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             if (this.offset = void 0, this.multiplier = void 0, mm > Hm) throw new Error(`Min must be less than or equal to Max, but Min=${mm} and Max=${Hm}`);
-             Um ? (this.multiplier = mm - Hm, this.offset = Hm) : (this.multiplier = Hm - mm, this.offset = mm)
+               return xm
+             }(xm), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
+             for (let Qm = 0; Qm < 512; Qm++) this.perm[Qm] = this.p[255 & Qm], this.permMod12[Qm] = this.perm[Qm] % 12
```

#### 445. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13019-L13020` → after: `L13024-L13059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13024-L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13024-L13059) · [Before (L13019-L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13019-L13020)

```diff
-           sample(mm) {
-             return mm.next() * this.multiplier + this.offset
+           noise2D(mm, xm) {
+             const Qm = this.permMod12,
+               am = this.perm;
+             let Xm = 0,
+               gm = 0,
+               Ym = 0;
+             const cm = (mm + xm) * Om,
+               Km = Math.floor(mm + cm),
+               em = Math.floor(xm + cm),
+               Fm = (Km + em) * nm,
+               bm = mm - (Km - Fm),
+               Vm = xm - (em - Fm);
+             let Dm, um;
+             bm > Vm ? (Dm = 1, um = 0) : (Dm = 0, um = 1);
+             const Pm = bm - Dm + nm,
+               tm = Vm - um + nm,
+ ... (20 more added lines; see GitHub link above)
```

#### 446. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13022-L13026` → after: `L13061-L13111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13061-L13111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13061-L13111) · [Before (L13022-L13026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13022-L13026)

```diff
-         }
-         class Bm {
-           constructor(mm, Hm) {
-             let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Dm(mm, Hm, Um), !Number.isInteger(mm) || !Number.isInteger(Hm)) throw new Error(`Min and Max must be integers, but Min=${mm} and Max=${Hm}`)
+           noise3D(mm, xm, Qm) {
+             const am = this.permMod12,
+               Xm = this.perm;
+             let Om, nm, cm, Km;
+             const em = (mm + xm + Qm) * gm,
+               Fm = Math.floor(mm + em),
+               bm = Math.floor(xm + em),
+               Vm = Math.floor(Qm + em),
+               Dm = (Fm + bm + Vm) * Ym,
+               um = mm - (Fm - Dm),
+               Pm = xm - (bm - Dm),
+               tm = Qm - (Vm - Dm);
+             let Jm, Am, Zm, km, om, Sm;
+             um >= Pm ? Pm >= tm ? (Jm = 1, Am = 0, Zm = 0, km = 1, om = 1, Sm = 0) : um >= tm ? (Jm = 1, Am = 0, Zm = 0, km = 1, om = 0, Sm = 1) : (Jm = 0, Am = 0, Zm = 1, km = 1, om = 0, Sm = 1) : Pm < tm ? (Jm = 0, Am = 0, Zm = 1, km = 0, om = 1, Sm = 1) : um < tm ? (Jm = 0, Am … [truncated]
+             const Tm = um - Jm + Ym,
+               rm = Pm - Am + Ym,
+ ... (35 more added lines; see GitHub link above)
```

#### 447. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13028-L13030` → after: `L13113-L13193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13113-L13193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13113-L13193) · [Before (L13028-L13030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13028-L13030)

```diff
-           sample(mm) {
-             const Hm = this.uniformRealDistribution.sample(mm);
-             return Math.floor(Hm)
+           noise4D(mm, xm, Qm, am) {
+             const Xm = this.perm;
+             let Om, nm, gm, Ym, ym;
+             const Fm = (mm + xm + Qm + am) * cm,
+               bm = Math.floor(mm + Fm),
+               Vm = Math.floor(xm + Fm),
+               Dm = Math.floor(Qm + Fm),
+               um = Math.floor(am + Fm),
+               Pm = (bm + Vm + Dm + um) * Km,
+               tm = mm - (bm - Pm),
+               Jm = xm - (Vm - Pm),
+               Am = Qm - (Dm - Pm),
+               Zm = am - (um - Pm);
+             let km = 0,
+               om = 0,
+               Sm = 0,
+ ... (65 more added lines; see GitHub link above)
```

#### 448. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13033-L13039` → after: `L13202-L13206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13202-L13206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13202-L13206) · [Before (L13033-L13039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13033-L13039)

```diff
-         class Pm {
-           constructor(mm) {
-             this.probability = mm
-           }
-           sample(mm) {
-             return mm.next() < this.probability
-           }
+ 
+         function um(mm, xm) {
+           const Qm = mm[0] - xm[0],
+             am = mm[1] - xm[1];
+           return Qm * Qm + am * am
```

#### 449. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13068-L13069` → after: `L13209-L13212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13209-L13212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13209-L13212) · [Before (L13068-L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13068-L13069)

```diff
-         function Pm(mm) {
-           return Boolean(mm.treeMinDist && mm.treeMinDist <= 10 && !mm.spectralTreeChance && !mm.pineTreeChance && !mm.jungleTreeChance && !mm.autumnMapleTreeChance)
+         function Pm(mm, xm, Qm) {
+           const am = mm[0] - xm,
+             Xm = mm[1] - Qm;
+           return am * am + Xm * Xm
```

#### 450. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13072-L13073` → after: `L13215-L13218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13215-L13218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13215-L13218) · [Before (L13072-L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13072-L13073)

```diff
-         function Lm(mm) {
-           return void 0 === mm || null === mm
+         function tm(mm, xm, Qm) {
+           const am = mm[0] - xm,
+             Xm = mm[1] - Qm;
+           return Math.sqrt(am * am + Xm * Xm)
```

#### 451. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13078-L13079` → after: `L13221-L13229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13221-L13229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13221-L13229) · [Before (L13078-L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13078-L13079)

```diff
-         function bm(mm) {
-           return mm >> hm
+         function Jm(mm, xm, Qm) {
+           const am = um(xm, Qm),
+             Xm = ((mm[0] - xm[0]) * (Qm[0] - xm[0]) + (mm[1] - xm[1]) * (Qm[1] - xm[1])) / am;
+           let Om, nm, gm;
+           return Xm < 0 ? (Om = xm[0], nm = xm[1], gm = 0) : Xm > 1 ? (Om = Qm[0], nm = Qm[1], gm = 1) : (Om = xm[0] + Xm * (Qm[0] - xm[0]), nm = xm[1] + Xm * (Qm[1] - xm[1]), gm = Xm), {
+             Ig: tm(mm, Om, nm),
+             fracAlong: gm,
+             lineSegmentLength: Math.sqrt(am)
+           }
```

#### 452. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13082-L13083` → after: `L13232-L13235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13232-L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13232-L13235) · [Before (L13082-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13082-L13083)

```diff
-         function am(mm) {
-           return mm << hm
+         function Am(mm, xm, Qm) {
+           const am = um(xm, Qm),
+             Xm = ((mm[0] - xm[0]) * (Qm[0] - xm[0]) + (mm[1] - xm[1]) * (Qm[1] - xm[1])) / am;
+           return tm(mm, xm[0] + Xm * (Qm[0] - xm[0]), xm[1] + Xm * (Qm[1] - xm[1]))
```

#### 453. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13087` → after: `L13239-L13243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13239-L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13239-L13243) · [Before (L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13087)

```diff
-           return JSON.stringify(mm)
+           if (Math.abs(mm[0]) < 1e-4) mm[0] = 0, mm[1] = 1;
+           else {
+             const xm = Math.sqrt(mm[0] * mm[0] + mm[1] * mm[1]);
+             mm[0] = mm[0] / xm, mm[1] = mm[1] / xm
+           }
```

#### 454. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13092-L13095` → after: `L13246-L13252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13246-L13252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13246-L13252) · [Before (L13092-L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13092-L13095)

```diff
-         function Rm(mm, Hm) {
-           if ("Air" === mm) return 0;
-           const Um = Hm[mm];
-           return null === Um || void 0 === Um ? void 0 : Um.id
+         function km(mm) {
+           let xm = 0;
+           for (const {
+               amplitude: Qm
+             }
+             of mm.customOctaves) xm += Qm;
+           return xm
```

#### 455. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13109-L13125` → after: `L13255-L13257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13255-L13257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13255-L13257) · [Before (L13109-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13109-L13125)

```diff
-           constructor() {
-             let {
-               max: mm = 1 / 0,
-               ttl: Hm,
-               updateAgeOnGet: Um = !1,
-               checkAgeOnGet: xm = !1,
-               noUpdateTTL: Am = !1,
-               dispose: Dm,
-               noDisposeOnSet: Bm = !1
-             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-             if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== Hm && !dm(Hm)) throw new TypeError("ttl must be positive integer or Infinity if set");
-             if (!dm(mm)) throw new TypeError("max must be positive integer or Infinity");
-             if (this.ttl = Hm, this.max = mm, this.updateAgeOnGet = !!Um, this.checkAgeOnGet = !!xm, this.noUpdateTTL = !!Am, this.noDisposeOnSet = !!Bm, void 0 !== Dm) {
-               if ("function" !== typeof Dm) throw new TypeError("dispose must be function if set");
-               this.dispose = Dm
-             }
- ... (1 more removed lines; see GitHub link above)
+           constructor(mm, xm) {
+             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== xm, "Seed must be defined"), this.customOctaves = mm, this.seed = xm, this.native = (0, Vm.eb)(xm, mm), null === this.native)
+               for (let Qm = 0; Qm < mm.length; Qm++) this._simplexes.push(new Fm(`${xm}${Qm}`))
```

#### 456. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13127-L13134` → after: `L13259-L13262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13259-L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13259-L13262) · [Before (L13127-L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13127-L13134)

```diff
-           setTimer(mm, Hm) {
-             if (this.timerExpiration < mm) return;
-             this.timer && clearTimeout(this.timer);
-             const dm = setTimeout((() => {
-               this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
-               for (const mm in this.expirations) {
-                 this.setTimer(mm, Math.max(0, mm - Um()));
-                 break
+           maxMagnitude() {
+             let mm = 1;
+             for (const {
+                 amplitude: xm
```

#### 457. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13136-L13148` → after: `L13264-L13265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13264-L13265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13264-L13265) · [Before (L13136-L13148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13136-L13148)

```diff
-             }), Hm);
-             dm.unref && dm.unref(), this.timerExpiration = mm, this.timer = dm
-           }
-           cancelTimer() {
-             this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
-           }
-           cancelTimers() {
-             return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
-           }
-           clear() {
-             const mm = this.dispose !== xm.prototype.dispose ? [...this] : [];
-             this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
-             for (const [Hm, Um] of mm) this.dispose(Um, Hm, "delete")
+               of this.customOctaves) mm += Math.abs(xm);
+             return mm
```

#### 458. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13150-L13155` → after: `L13267-L13275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13267-L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13267-L13275) · [Before (L13150-L13155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13150-L13155)

```diff
-           setTTL(mm) {
-             let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
-             const dm = this.expirationMap.get(mm);
-             if (void 0 !== dm) {
-               const Hm = this.expirations[dm];
-               !Hm || Hm.length <= 1 ? delete this.expirations[dm] : this.expirations[dm] = Hm.filter((Hm => Hm !== mm))
+           getOctaves(mm, xm) {
+             if (null !== this.native) return this.native.getOctaves(mm, xm);
+             let Qm = 0;
+             for (let am = 0; am < this.customOctaves.length; am++) {
+               const {
+                 amplitude: Xm,
+                 frequency: Om
+               } = this.customOctaves[am];
+               Qm += this._simplexes[am].noise2D(mm * Om, xm * Om) * Xm
```

#### 459. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13157-L13182` → after: `L13277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13277) · [Before (L13157-L13182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13157-L13182)

```diff
-             if (Hm !== 1 / 0) {
-               const dm = Math.floor(Um() + Hm);
-               this.expirationMap.set(mm, dm), this.expirations[dm] || (this.expirations[dm] = [], this.setTimer(dm, Hm)), this.expirations[dm].push(mm)
-             } else this.expirationMap.set(mm, 1 / 0)
-           }
-           set(mm, Hm) {
-             let {
-               ttl: Um = this.ttl,
-               noUpdateTTL: xm = this.noUpdateTTL,
-               noDisposeOnSet: Am = this.noDisposeOnSet
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             if (!dm(Um)) throw new TypeError("ttl must be positive integer or Infinity");
-             if (this.expirationMap.has(mm)) {
-               xm || this.setTTL(mm, Um);
-               const dm = this.data.get(mm);
-               dm !== Hm && (this.data.set(mm, Hm), Am || this.dispose(dm, mm, "set"))
- ... (10 more removed lines; see GitHub link above)
+             return Qm
```

#### 460. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13184-L13192` → after: `L13279-L13290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13279-L13290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13279-L13290) · [Before (L13184-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13184-L13192)

```diff
-           get(mm) {
-             let {
-               updateAgeOnGet: Hm = this.updateAgeOnGet,
-               ttl: Um = this.ttl,
-               checkAgeOnGet: dm = this.checkAgeOnGet
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const xm = this.data.get(mm);
-             if (!dm || 0 !== this.getRemainingTTL(mm)) return Hm && this.setTTL(mm, Um), xm;
-             this.delete(mm)
+         }
+         class Sm {
+           constructor(mm, xm, Qm) {
+             this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Qm, "Seed must be defined"), this.customOctaves = mm, this.threshold = xm, this.remainingAmplitudes = new Arr … [truncated]
+             let am = 0;
+             for (let Xm = this.remainingAmplitudes.length - 1; Xm >= 0; Xm--) am += this.customOctaves[Xm].amplitude, this.remainingAmplitudes[Xm] = am;
+             if (this.native = (0, Vm.eb)(Qm, mm, {
+                 remaining: this.remainingAmplitudes,
+                 low: xm.low,
+                 high: xm.high
+               }), null === this.native)
+               for (let Xm = 0; Xm < mm.length; Xm++) this._simplexes.push(new Fm(`${Qm}${Xm}`))
```

#### 461. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13194-L13201` → after: `L13292-L13301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13292-L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13292-L13301) · [Before (L13194-L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13194-L13201)

```diff
-           dispose(mm, Hm) {}
-           delete(mm) {
-             const Hm = this.expirationMap.get(mm);
-             if (void 0 !== Hm) {
-               const Um = this.data.get(mm);
-               this.data.delete(mm), this.expirationMap.delete(mm);
-               const dm = this.expirations[Hm];
-               return dm && (dm.length <= 1 ? delete this.expirations[Hm] : this.expirations[Hm] = dm.filter((Hm => Hm !== mm))), this.dispose(Um, mm, "delete"), 0 === this.size && this.cancelTimer(), !0
+           getOctaves(mm, xm) {
+             if (null !== this.native) return this.native.getOctaves(mm, xm);
+             let Qm = 0;
+             for (let am = 0; am < this.customOctaves.length; am++) {
+               if (Qm - this.remainingAmplitudes[am] > this.threshold.high || Qm + this.remainingAmplitudes[am] < this.threshold.low) return bm.e;
+               const {
+                 amplitude: Xm,
+                 frequency: Om
+               } = this.customOctaves[am];
+               Qm += this._simplexes[am].noise2D(mm * Om, xm * Om) * Xm
```

#### 462. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13203` → after: `L13303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13303) · [Before (L13203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13203)

```diff
-             return !1
+             return Qm
```

#### 463. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13205-L13220` → after: `L13305-L13309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13305-L13309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13305-L13309) · [Before (L13205-L13220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13205-L13220)

```diff
-           purgeToCapacity() {
-             for (const mm in this.expirations) {
-               const Hm = this.expirations[mm];
-               if (!(this.size - Hm.length >= this.max)) {
-                 const mm = this.size - this.max,
-                   Um = [];
-                 for (const dm of Hm.splice(0, mm)) Um.push([dm, this.data.get(dm)]), this.data.delete(dm), this.expirationMap.delete(dm);
-                 for (const [Hm, dm] of Um) this.dispose(dm, Hm, "evict");
-                 return
-               } {
-                 delete this.expirations[mm];
-                 const Um = [];
-                 for (const mm of Hm) Um.push([mm, this.data.get(mm)]), this.data.delete(mm), this.expirationMap.delete(mm);
-                 for (const [mm, Hm] of Um) this.dispose(Hm, mm, "evict")
-               }
-             }
+         }
+         class Tm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(mm * mm);
+             this.chunkBottomLeft = xm, this.array = void 0, this.array = Xm()(Qm, [mm, mm])
```

#### 464. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13222-L13223` → after: `L13311-L13312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13311-L13312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13311-L13312) · [Before (L13222-L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13222-L13223)

```diff
-           get size() {
-             return this.data.size
+           set(mm, xm, Qm) {
+             this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm)
```

#### 465. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13225-L13246` → after: `L13314-L13318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13314-L13318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13314-L13318) · [Before (L13225-L13246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13225-L13246)

```diff
-           purgeStale() {
-             const mm = Math.ceil(Um());
-             for (const Hm in this.expirations) {
-               if ("Infinity" === Hm || Hm > mm) return;
-               const Um = [...this.expirations[Hm] || []],
-                 dm = [];
-               delete this.expirations[Hm];
-               for (const mm of Um) dm.push([mm, this.data.get(mm)]), this.data.delete(mm), this.expirationMap.delete(mm);
-               for (const [mm, Hm] of dm) this.dispose(Hm, mm, "stale")
-             }
-             0 === this.size && this.cancelTimer()
-           }* entries() {
-             for (const mm in this.expirations)
-               for (const Hm of this.expirations[mm]) yield [Hm, this.data.get(Hm)]
-           }* keys() {
-             for (const mm in this.expirations)
- ... (6 more removed lines; see GitHub link above)
+           get(mm, xm) {
+             return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1])
+           }
+           int16DataAt(mm, xm) {
+             return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
```
