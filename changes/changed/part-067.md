# Changed — Bundle Modifications Report (Part 067 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `67 / 73` (**366** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 066](part-066.md) · [Part 068 →](part-068.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1036 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 603. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6789-L6790` → after: `L6860-L6862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6860-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6860-L6862) · [Before (L6789-L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6789-L6790)

```diff
-           getOrGenerate(kk, Rk, jk, rk) {
-             return this.data.getOrGenerate(kk, Rk, jk, rk)
+           fixedPointPrefabsForChunk(EE, mE) {
+             var XE;
+             return null !== (XE = this.chunkToFixedPointPrefabs[this.getKeyForChunk(EE, mE)]) && void 0 !== XE ? XE : AE
```

#### 604. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6792-L6793` → after: `L6864-L6896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6864-L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6864-L6896) · [Before (L6792-L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6792-L6793)

```diff
-           viewJustInnerChunk() {
-             return new Ek(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.zA, this.data.viewJustInnerChunk())
+           getFixedPointPrefabInfoForChunk(EE, mE) {
+             const XE = this.getKeyForChunk(EE, mE),
+               pE = this.chunkToFixedPointPrefabs[XE];
+             if (void 0 === pE) return {
+               decodedFixedPointPrefabsForChunk: [],
+               nearestFixedPrefabInfoForChunk: null
+             };
+             const lE = [];
+             for (const uE of pE) {
+               const {
+                 schematic: EE,
+                 bottomLeftX: mE,
+                 bottomLeftZ: XE,
+                 floorY: OE,
+                 ceilingY: pE,
+                 topRightX: UE,
+ ... (17 more added lines; see GitHub link above)
```

#### 605. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6795-L6798` → after: `L6898-L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6898-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6898-L6905) · [Before (L6795-L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6795-L6798)

```diff
-         }
-         class Ek extends Ak {
-           constructor(kk, Rk, jk, rk, Yk) {
-             super(kk, Rk, jk, rk), this.data = Yk
+           static smoothHeightmapForFixedPointPrefab(EE, mE, XE, OE) {
+             if (null === OE) return null;
+             const pE = OE.getOrGenerate(EE, mE, uE.j.DistanceToNearestFixedPrefab);
+             if (pE > JE) return null;
+             let lE = pE / JE;
+             lE *= lE;
+             const UE = OE.getOrGenerate(EE, mE, uE.j.HeightOfNearestFixedPrefab);
+             return Math.floor(XE * lE + (1 - lE) * UE)
```

#### 606. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6800-L6801` → after: `L6907-L6909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6907-L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6907-L6909) · [Before (L6800-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6800-L6801)

```diff
-           getOrGenerate(kk, Rk, jk, rk) {
-             return this.data.get(kk, Rk, jk, rk)
+           static isNearFixedPointPrefab(EE, mE, XE) {
+             if (null === XE) return !1;
+             return XE.getOrGenerate(EE, mE, uE.j.DistanceToNearestFixedPrefab) <= JE
```

#### 607. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6803-L6812` → after: `L6911-L6913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6911-L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6911-L6913) · [Before (L6803-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6803-L6812)

```diff
-         }
- 
-         function Gk(kk) {
-           const Rk = kk.high - kk.low;
-           return {
-             low: kk.low,
-             high: kk.high,
-             midpoint: (kk.low + kk.high) / 2,
-             width: Rk,
-             halfWidth: Rk / 2
+           static isWithinFixedPointPrefab(EE, mE, XE) {
+             if (null === XE) return !1;
+             return 0 === XE.getOrGenerate(EE, mE, uE.j.DistanceToNearestFixedPrefab)
```

#### 608. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6814-L6817` → after: `L6915-L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6915-L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6915-L6928) · [Before (L6814-L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6814-L6817)

```diff
-         }
-         class Lk {
-           constructor(kk, Rk, jk, rk) {
-             this.zA = Rk, this.caveMetadataForChunkCache = void 0, this.caveMetadataForChunkCache = new Ik(kk, Rk, jk, rk)
+           static getBlockFromFixedPointPrefab(EE, mE, XE, uE) {
+             const {
+               bottomLeftX: OE,
+               bottomLeftZ: pE,
+               floorY: lE,
+               ceilingY: UE,
+               topRightX: DE,
+               topRightZ: qE
+             } = uE;
+             if (EE < OE || DE < EE || mE < lE || UE < mE || XE < pE || qE < XE) return 0;
+             const CE = EE - OE,
+               IE = mE - lE,
+               cE = XE - pE;
+             return uE.decodedPrefabSchematic.get(CE, IE, cE)
```

#### 609. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6819-L6825` → after: `L6930-L6931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6930-L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6930-L6931) · [Before (L6819-L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6819-L6825)

```diff
-           static isInCave(kk, Rk, jk, rk) {
-             for (let Yk = 0; Yk < rk.numCaveTypes; Yk++) {
-               const wk = rk.getOrGenerate(kk, jk, Yk, Qk.c.FloorY),
-                 Tk = rk.getOrGenerate(kk, jk, Yk, Qk.c.CeilingY);
-               if (wk <= Rk && Rk <= Tk) return !0
-             }
-             return !1
+           getKeyForChunk(EE, mE) {
+             return `${EE}|${mE}`
```

#### 610. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6827-L6841` → after: `L6933-L6957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6933-L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6933-L6957) · [Before (L6827-L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6827-L6841)

```diff
-           static addCavesToChunk(kk, Rk, jk, rk, Yk, ck) {
-             const yk = new Tk.l(`caveBlocks${Rk}|${jk}|${rk}`);
-             for (let Tk = Rk; Tk < Rk + ck.zA; Tk++)
-               for (let Uk = rk; Uk < rk + ck.zA; Uk++) {
-                 const Ak = Yk.get(Tk, Uk, Qk.d.GroundHeight);
-                 for (const Yk of ck.caveTypePrioritization) {
-                   const Ck = ck.getOrGenerate(Tk, Uk, Yk, Qk.c.FloorY);
-                   if (Ck === wk.m) continue;
-                   const Ek = ck.getOrGenerate(Tk, Uk, Yk, Qk.c.CeilingY),
-                     Gk = Math.min(Ek + 1, jk + ck.zA, Ak + 1),
-                     Lk = ck.caveTypeToBlockIds[Yk];
-                   for (let Yk = Math.max(Ck, jk); Yk < Gk; Yk++) {
-                     const Qk = "number" === typeof Lk ? Lk : Lk.sample(yk);
-                     kk.set(Tk - Rk, Yk - jk, Uk - rk, Qk)
-                   }
+           getDecodedPrefabSchematic(EE) {
+             const mE = EE.name,
+               XE = PE.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(mE);
+             if (!(0, UE.H)(XE)) return XE;
+             const {
+               dimensions: uE
+             } = EE, OE = qE()(new Uint16Array(uE.x * uE.y * uE.z), [uE.x, uE.y, uE.z]);
+             for (let pE = 0; pE < uE.x; pE += UE.A)
+               for (let mE = 0; mE < uE.y; mE += UE.A)
+                 for (let XE = 0; XE < uE.z; XE += UE.A) {
+                   const lE = qE()(new Uint16Array(UE.A * UE.A * UE.A), [UE.A, UE.A, UE.A]),
+                     DE = EE.getRLEChunk((0, UE.R)(pE), (0, UE.R)(mE), (0, UE.R)(XE));
+                   CE.decode(DE, lE.data);
+                   const IE = Math.min(UE.A, uE.x - pE),
+                     cE = Math.min(UE.A, uE.y - mE),
+                     LE = Math.min(UE.A, uE.z - XE);
+ ... (9 more added lines; see GitHub link above)
```

#### 611. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6843-L6852` → after: `L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6959) · [Before (L6843-L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6843-L6852)

```diff
-               }
-           }
-           getCaveHeightmapVals(kk, Rk, jk) {
-             const Yk = [kk, Rk],
-               wk = new Dk(this.caveMetadataForChunkCache, jk, this.zA),
-               Tk = this.caveMetadataForChunkCache.numCaveTypes,
-               ck = this.caveMetadataForChunkCache.caveTypeToBlockId,
-               yk = this.caveMetadataForChunkCache.caveTypePrioritization,
-               Uk = rk.b.create(this.zA, Yk, Tk, Qk.c.NumFields, wk);
-             return new Ck(Tk, ck, yk, this.zA, Uk)
+             return PE.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(mE, OE), OE
```

#### 612. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6856-L6857` → after: `L6968-L6969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6968-L6969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6968-L6969) · [Before (L6856-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6856-L6857)

```diff
-           constructor(kk, Rk, jk) {
-             if (this.caveMetadataForChunkCache = kk, this.heightmapVals = Rk, this.caveGeneratorsPerChunk = [], jk !== Yk.u) throw new Error(`Cave generation is not supported for chunk sizes other than ${Yk.u}`)
+           constructor(EE) {
+             this.fixedPointPrefabsForChunk = EE
```

#### 613. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6860-L6865` → after: `L6972-L6983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6972-L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6972-L6983) · [Before (L6860-L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6860-L6865)

```diff
-             const rk = (0, Yk.H)(kk),
-               Qk = (0, Yk.H)(Rk);
-             this.getOrCreateCaveGeneratorForChunk(rk, Qk).generateAndSet(kk, Rk, jk)
-           }
-           getOrCreateCaveGeneratorForChunk(kk, Rk) {
-             return void 0 === this.caveGeneratorsPerChunk[kk] && (this.caveGeneratorsPerChunk[kk] = []), void 0 === this.caveGeneratorsPerChunk[kk][Rk] && (this.caveGeneratorsPerChunk[kk][Rk] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(kk, Rk, this.heightmap … [truncated]
+             let OE = JE + 1,
+               pE = 0;
+             for (const uE of this.fixedPointPrefabsForChunk) {
+               const {
+                 bottomLeftX: XE,
+                 bottomLeftZ: lE,
+                 topRightX: UE,
+                 topRightZ: DE
+               } = uE, qE = Math.max(XE - EE, 0, EE - UE) + Math.max(lE - mE, 0, mE - DE);
+               qE < OE && (OE = qE, pE = uE.floorY)
+             }
+             XE.set(EE, mE, uE.j.DistanceToNearestFixedPrefab, OE), XE.set(EE, mE, uE.j.HeightOfNearestFixedPrefab, pE)
```

#### 614. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6869-L6870` → after: `L7009-L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7009-L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7009-L7010) · [Before (L6869-L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6869-L6870)

```diff
-           constructor(kk, Rk, jk, rk, Yk, Qk) {
-             this.heightmapVals = kk, this.spaghettiCaveMetadataForChunk = Rk, this.pitCaveMetadataForChunk = jk, this.ravineCaveMetadataForChunk = rk, this.sphereCaveMetadataForChunk = Yk, this.numCaveTypes = Qk
+           constructor(EE) {
+             this.globalHeightmap = EE
```

#### 615. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6872-L6873` → after: `L7012-L7022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7012-L7022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7012-L7022) · [Before (L6872-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6872-L6873)

```diff
-           generateAndSet(kk, Rk, jk) {
-             this.setDefaultCaves(kk, Rk, jk), this.generateAndSetSpaghettiCaves(kk, Rk, jk), this.generateAndSetPitCaves(kk, Rk, jk), this.generateAndSetRavineCaves(kk, Rk, jk), this.generateAndSetSphereCaves(kk, Rk, jk), this.removeCavesNearWater(kk, Rk, jk)
+           getNoWaterHeightmapVal(EE, mE, XE) {
+             const uE = EE,
+               OE = mE;
+             let pE = 0;
+             for (const {
+                 biome: UE,
+                 weight: DE
+               }
+               of XE) pE += UE.getHeightmapVal(uE, OE) * DE;
+             const lE = this.globalHeightmap.getOctaves(uE, OE);
+             return Math.floor(pE) + Math.floor(lE)
```

#### 616. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6875-L6876` → after: `L7024-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7024-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7024-L7027) · [Before (L6875-L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6875-L6876)

```diff
-           setDefaultCaves(kk, Rk, jk) {
-             for (let rk = 0; rk < this.numCaveTypes; rk++) jk.set(kk, Rk, rk, Qk.c.FloorY, wk.m), jk.set(kk, Rk, rk, Qk.c.CeilingY, wk.m)
+         }
+         class qE {
+           constructor(EE, mE, XE, uE, OE) {
+             this.closestBiomesForChunk = EE, this.nearestFixedPrefabInfoForChunk = mE, this.noWaterHeightmapGenerator = XE, this.heightmapPerturb = uE, this.waterBodyGenerator = OE
```

#### 617. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6878-L6885` → after: `L7029-L7045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7029-L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7029-L7045) · [Before (L6878-L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6878-L6885)

```diff
-           generateAndSetSpaghettiCaves(kk, Rk, jk) {
-             for (const rk of this.spaghettiCaveMetadataForChunk) {
-               const Yk = rk.caveEdgeNoiseGenerator.getOctaves(kk, Rk);
-               if (Yk >= bk.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
-               const Tk = rk.caveHeightNoiseGenerator.getOctaves(kk, Rk);
-               if (Tk === wk.b) continue;
-               if (!(rk.caveHeightThreshold.low < Tk && Tk < rk.caveHeightThreshold.high)) continue;
-               let ck;
+           generateAndSet(EE, mE, XE) {
+             const uE = this.closestBiomesForChunk.getOrGenerate(EE, mE),
+               OE = Math.floor(this.heightmapPerturb.getOctaves(EE, mE)),
+               lE = Math.floor(this.heightmapPerturb.getOctaves(EE + 200, mE + 778)),
+               UE = this.waterBodyGenerator.columnMayHaveScatteredLakes(uE, EE, mE),
+               DE = this.getWithWaterHeightmapVal(EE + OE, mE + lE, uE, UE);
+             let {
+               groundHeight: qE,
+               waterHeight: CE,
+               cavesAllowedBelowY: IE,
+               isLake: cE
+             } = DE;
+             const LE = uE[0].biome.carveGround(EE, mE, qE);
+             null !== LE && (qE = LE, CE = pE.q, IE = LE - pE.g, cE = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(EE, mE, OE, lE, XE, qE, CE, IE, cE)
+           }
+           getWithWaterHeightmapVal(EE, mE, XE, uE) {
+ ... (1 more added lines; see GitHub link above)
```

#### 618. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6887-L6888` → after: `L7047-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7047-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7047-L7072) · [Before (L6887-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6887-L6888)

```diff
-                 let kk = 1 - Math.abs(Tk - rk.caveHeightThreshold.midpoint) / rk.caveHeightThreshold.halfWidth;
-                 kk = Math.min(rk.caveHeightPercentageUpperBound, kk), ck = rk.caveHeightMax * kk
+                 distFromWater: lE,
+                 waterRadius: UE,
+                 waterHeight: DE,
+                 waterbedHeight: qE,
+                 isLake: CE,
+                 needOutsideWaterDist: IE
+               } = this.waterBodyGenerator.getInfoNeededForWaterGen(EE, mE, uE);
+             let cE = 0,
+               LE = pE.q,
+               ME = pE.o,
+               eE = 0;
+             const AE = UE + IE;
+             if (lE <= AE) {
+               const EE = UE + 4,
+                 mE = DE + 2;
+               if (lE <= UE) {
+ ... (10 more added lines; see GitHub link above)
```

#### 619. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6890-L6896` → after: `L7074-L7080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7074-L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7074-L7080) · [Before (L6890-L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6890-L6896)

```diff
-               Yk > 0 && (ck *= (bk.SPAGHETTI_CAVE_EDGE_CUTOFF - Yk) / bk.SPAGHETTI_CAVE_EDGE_CUTOFF);
-               const yk = rk.caveXZPerturbNoiseGenerator.getOctaves(kk, Rk),
-                 Uk = rk.caveXZPerturbNoiseGenerator.getOctaves(kk + 980, Rk - 370),
-                 Ak = rk.caveYPerturbNoiseGenerator.getOctaves(kk + yk, Rk + Uk),
-                 Ck = Math.floor(rk.caveCentreY + Ak - ck);
-               let Ek = Math.floor(rk.caveCentreY + Ak + ck);
-               Ek + 1 === this.heightmapVals.getOrGenerate(kk, Rk, Qk.d.GroundHeight) && Ek++, jk.set(kk, Rk, rk.caveType, Qk.c.FloorY, Ck), jk.set(kk, Rk, rk.caveType, Qk.c.CeilingY, Ek)
+               ME = cE - pE.g
+             } else cE = OE;
+             return {
+               groundHeight: cE,
+               waterHeight: LE,
+               cavesAllowedBelowY: ME,
+               isLake: eE
```

#### 620. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6899-L6924` → after: `L7083-L7118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7083-L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7083-L7118) · [Before (L6899-L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6899-L6924)

```diff
-           generateAndSetPitCaves(kk, Rk, jk) {
-             for (const rk of this.pitCaveMetadataForChunk) {
-               const Yk = rk.pitMinX,
-                 wk = rk.pitMaxX,
-                 Tk = rk.pitMinZ,
-                 ck = rk.pitMaxZ;
-               if (kk < rk.reachMinX || kk > rk.reachMaxX || Rk < rk.reachMinZ || Rk > rk.reachMaxZ) continue;
-               const yk = kk + rk.pitXZPerturbNoiseGenerator.getOctaves(kk, Rk),
-                 Uk = Rk + rk.pitXZPerturbNoiseGenerator.getOctaves(kk + 430, Rk - 330);
-               if (yk < Yk || yk > wk || Uk < Tk || Uk > ck) continue;
-               const Ak = null === rk.pitHeightPerturbNoiseGenerator,
-                 Ck = rk.pitFloorYPerturbNoiseGenerator.getOctaves(kk, Rk),
-                 Ek = Ak ? 0 : rk.pitHeightPerturbNoiseGenerator.getOctaves(kk, Rk);
-               let Gk = rk.pitFloorY + Ck,
-                 Lk = rk.pitFloorY + rk.pitHeight + Ek;
-               const Dk = 4,
- ... (10 more removed lines; see GitHub link above)
+           setHeightmapValuesWithFixedPrefabSmoothing(EE, mE, XE, uE, UE, DE, qE, CE, IE) {
+             const cE = lE.c.smoothHeightmapForFixedPointPrefab(Math.round(EE + XE / 4), Math.round(mE + uE / 4), DE, this.nearestFixedPrefabInfoForChunk);
+             null !== cE && qE > (DE = cE) && (qE = pE.q, IE = 0), UE.set(EE, mE, OE.g.GroundHeight, DE), UE.set(EE, mE, OE.g.WaterHeight, qE), UE.set(EE, mE, OE.g.CavesAllowedBelowY, CE), UE.set(EE, mE, OE.g.IsLake, IE), this.shouldCurtailCave(EE, mE, null !== cE) && UE.set(EE, m … [truncated]
+           }
+           shouldCurtailCave(EE, mE, XE) {
+             if (XE) return !0;
+             const uE = Math.max(Math.abs(EE), Math.abs(mE));
+             if (uE < 50) return !0;
+             const OE = Math.min(Math.abs((EE - 300) % 1e3), 1e3 - Math.abs((EE - 300) % 1e3)),
+               pE = Math.min(Math.abs((mE - 300) % 1e3), 1e3 - Math.abs((mE - 300) % 1e3));
+             return uE > 1e4 && Math.max(OE, pE) < 50
+           }
+         }
+       },
+       65283: (EE, mE, XE) => {
+         XE.d(mE, {
+ ... (20 more added lines; see GitHub link above)
```

#### 621. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6927-L6955` → after: `L7122-L7141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7122-L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7122-L7141) · [Before (L6927-L6955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6927-L6955)

```diff
-           generateAndSetRavineCaves(kk, Rk, jk) {
-             for (const Yk of this.ravineCaveMetadataForChunk) {
-               const wk = Yk.ravineCentre,
-                 Tk = Yk.ravineWidth,
-                 ck = Yk.ravineLength,
-                 yk = kk - wk[0],
-                 Uk = Rk - wk[1];
-               if (yk * yk + Uk * Uk > Yk.reachDistanceSquared) continue;
-               if (Math.abs(yk * Yk.axisNormalX + Uk * Yk.axisNormalZ) > Yk.reachFromAxis) continue;
-               const Ak = kk + Yk.ravineXZPerturbNoiseGenerator.getOctaves(kk, Rk),
-                 Ck = Rk + Yk.ravineXZPerturbNoiseGenerator.getOctaves(kk + 430, Rk - 330),
-                 Ek = (0, rk.N)(wk, Ak, Ck);
-               if (Ek > ck) continue;
-               const Gk = [Ak, Ck],
-                 Lk = wk,
-                 Dk = [wk[0] + Yk.ravineDirection[0], wk[1] + Yk.ravineDirection[1]],
- ... (13 more removed lines; see GitHub link above)
+           assertReachableFromChunkCentre(EE, mE) {
+             const XE = EE / 2 + mE - 1;
+             if (this.gridSize < XE) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${XE} (chunkSize=${EE}, halfBox=${mE}). Points near chunk edges would be missed.`)
+           }
+           isPoint(EE, mE) {
+             const XE = this.getCellCoordFromGlobalCoord(EE, mE),
+               {
+                 pointsSet: uE
+               } = this.getCell(XE[0], XE[1]);
+             return !!uE.has((0, UE.e)(EE, mE))
+           }
+           getClosestPoint(EE, mE) {
+             const XE = this.getCellCoordFromGlobalCoord(EE, mE),
+               OE = this.getCell(XE[0], XE[1]),
+               pE = this._getPointsSurroundingCell(XE, OE);
+             let lE = [0, 0],
+ ... (4 more added lines; see GitHub link above)
```

#### 622. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6958-L6972` → after: `L7145-L7160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7145-L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7145-L7160) · [Before (L6958-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6958-L6972)

```diff
-           generateAndSetSphereCaves(kk, Rk, jk) {
-             for (const rk of this.sphereCaveMetadataForChunk) {
-               const Yk = kk - rk.sphereCentreX,
-                 wk = Rk - rk.sphereCentreZ;
-               if (Yk * Yk + wk * wk > rk.reachDistanceSquared) continue;
-               const Tk = kk + rk.sphereXZPerturbNoiseGenerator.getOctaves(kk, Rk),
-                 ck = Rk + rk.sphereXZPerturbNoiseGenerator.getOctaves(kk + 430, Rk - 330),
-                 yk = rk.sphereCentreX - Tk,
-                 Uk = rk.sphereCentreZ - ck,
-                 Ak = yk * yk + Uk * Uk;
-               if (Ak > rk.sphereRadiusSquared) continue;
-               const Ck = Math.sqrt(rk.sphereRadiusSquared - Ak),
-                 Ek = Math.floor(rk.sphereCentreY - Ck);
-               let Gk = Math.floor(rk.sphereCentreY + Ck);
-               Gk + 1 === this.heightmapVals.getOrGenerate(kk, Rk, Qk.d.GroundHeight) && Gk++, jk.set(kk, Rk, rk.caveType, Qk.c.FloorY, Ek), jk.set(kk, Rk, rk.caveType, Qk.c.CeilingY, Gk)
+           getKClosestPointsWithWeights(EE, mE, XE) {
+             const uE = this.getCellCoordFromGlobalCoord(EE, mE),
+               OE = this.getCell(uE[0], uE[1]);
+             return this._getPointsSurroundingCell(uE, OE), this._getClosestPointsForGeneratedCell(OE, EE, mE, XE)
+           }
+           getPointsAroundPoint(EE, mE) {
+             const XE = this.getCellCoordFromGlobalCoord(EE, mE),
+               uE = this.getCell(XE[0], XE[1]);
+             return this._getPointsSurroundingCell(XE, uE)
+           }
+           _getPointsSurroundingCell(EE, mE) {
+             if (!mE.surroundingPoints) {
+               const pE = [...mE.points];
+               for (let mE = EE[0] - 1; mE <= EE[0] + 1; mE++)
+                 for (let lE = EE[1] - 1; lE <= EE[1] + 1; lE++) uE = mE, OE = lE, ((XE = EE)[0] !== uE || XE[1] !== OE) && pE.push(...this.getCell(mE, lE).points);
+               mE.surroundingPoints = pE
```

#### 623. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6975-L6981` → after: `L7165-L7189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7165-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7165-L7189) · [Before (L6975-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6975-L6981)

```diff
-           removeCavesNearWater(kk, Rk, jk) {
-             const rk = this.heightmapVals.getOrGenerate(kk, Rk, Qk.d.CavesAllowedBelowY);
-             if (rk !== wk.l)
-               for (let Yk = 0; Yk < this.numCaveTypes; Yk++) {
-                 if (jk.get(kk, Rk, Yk, Qk.c.CeilingY) <= rk) continue;
-                 jk.get(kk, Rk, Yk, Qk.c.FloorY) <= rk ? jk.set(kk, Rk, Yk, Qk.c.CeilingY, rk) : (jk.set(kk, Rk, Yk, Qk.c.FloorY, wk.m), jk.set(kk, Rk, Yk, Qk.c.CeilingY, wk.m))
-               }
+           _getClosestPointsForGeneratedCell(EE, mE, XE, OE) {
+             let pE = [0, 0],
+               lE = 1e5;
+             for (const qE of EE.surroundingPoints) {
+               const EE = (0, uE.H)(qE, mE, XE);
+               EE < lE && (pE = qE, lE = EE)
+             }
+             const UE = [{
+               pt: pE,
+               distDiffFromFirstPt: 0,
+               weight: 0
+             }];
+             let DE = OE;
+             for (let qE = 0; qE < EE.surroundingPoints.length; qE++) {
+               const CE = EE.surroundingPoints[qE];
+               if (CE[0] === pE[0] && CE[1] === pE[1]) continue;
+ ... (9 more added lines; see GitHub link above)
```

#### 624. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6983-L6990` → after: `L7191-L7215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7191-L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7191-L7215) · [Before (L6983-L6990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6983-L6990)

```diff
-         }
-         bk.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
-         const Bk = new Uk.c("cave chunk metadata", 100, 6e4);
-         class Ik {
-           constructor(kk, Rk, jk, Qk) {
-             this.seed = kk, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCach … [truncated]
-             let wk = 0;
-             const Uk = [],
+           getCellCoordFromGlobalCoord(EE, mE) {
+             return this._tempCellCoord[0] = Math.floor(EE / this.gridSize), this._tempCellCoord[1] = Math.floor(mE / this.gridSize), this._tempCellCoord
+           }
+           getCell(EE, mE) {
+             if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === EE && this.mostRecentlyAccessedCell.coord[1] === mE) return this.mostRecentlyAccessedCell;
+             const XE = this.cachedCells.get(EE, mE);
+             if (XE) return this.mostRecentlyAccessedCell = XE, XE;
+             const {
+               points: uE,
+               pointsSet: OE
+             } = this.generateRandomPointsForCell(EE, mE), pE = {
+               coord: [EE, mE],
+               points: uE,
+               pointsSet: OE,
+               surroundingPoints: null
+             };
+ ... (9 more added lines; see GitHub link above)
```

#### 625. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6992` → after: `L7217-L7221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7217-L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7217-L7221) · [Before (L6992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6992)

```diff
-             {
+               for (let EE = 0; EE + 1 < qE.length; EE += 2) OE.push([qE[EE], qE[EE + 1]])
+             } else if (null !== DE) {
+               const EE = new lE.j(DE.seed),
+                 mE = () => EE.next();
+               let UE;
```

#### 626. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6994-L7145` → after: `L7223-L7248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7223-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7223-L7248) · [Before (L6994-L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6994-L7145)

```diff
-                 spaghettiCaveMetadata: Rk,
-                 nextCaveType: jk
-               } = function(kk, Rk) {
-                 const jk = {
-                     caveEdgeNoiseParams: [{
-                       amplitude: 1,
-                       frequency: 1 / 210
-                     }],
-                     caveHeightNoiseParams: [{
-                       amplitude: 1.5,
-                       frequency: 1 / 300
-                     }, {
-                       amplitude: .5,
-                       frequency: 1 / 150
-                     }, {
-                       amplitude: .3,
- ... (136 more removed lines; see GitHub link above)
+                 shapeSize: qE,
+                 variable: CE
+               } = DE;
+               UE = null === CE ? new(pE())({
+                 shape: [qE, qE],
+                 minDistance: this.minDist,
+                 maxDistance: this.minDist,
+                 tries: 40
+               }, mE) : new(pE())({
+                 shape: [qE, qE],
+                 minDistance: CE.min,
+                 maxDistance: CE.max,
+                 tries: 10,
+                 distanceFunction: EE => CE.YD(EE[0], EE[1])
+               }, mE);
+               OE = UE.fill().map((EE => [Math.floor(XE + EE[0]), Math.floor(uE + EE[1])]))
+ ... (10 more added lines; see GitHub link above)
```

#### 627. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7417-L7427` → after: `L7251-L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7251-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7251-L7259) · [Before (L7417-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7417-L7427)

```diff
-             this.numCaveTypes = wk;
-             for (let rk = 0; rk < this.numCaveTypes; rk++) void 0 === Uk[rk] && (Uk[rk] = 0), void 0 === Ak[rk] && (Ak[rk] = 0);
-             this.caveTypeToBlockId = Uk, this.caveTypePrioritization = Ak.map(((kk, Rk) => ({
-               caveType: Rk,
-               priority: kk
-             }))).sort(((kk, Rk) => kk.priority - Rk.priority)).map((kk => {
-               let {
-                 caveType: Rk
-               } = kk;
-               return Rk
-             }))
+             let CE;
+             if (this.useIsPoint) {
+               CE = new Set;
+               for (const EE of OE) CE.add((0, UE.e)(EE[0], EE[1]))
+             }
+             return {
+               pointsSet: CE,
+               points: this.useKthClosestPoint ? OE : null
+             }
```

#### 628. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7429-L7431` → after: `L7261-L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7261-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7261-L7282) · [Before (L7429-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7429-L7431)

```diff
-           getOrCreateCaveGeneratorForChunk(kk, Rk, jk) {
-             const rk = this.getOrBuildCaveMetadataForChunk(kk, Rk);
-             return new bk(jk, rk.spaghettiCaveMetadataForChunk, rk.pitCaveMetadataForChunk, rk.ravineCaveMetadataForChunk, rk.sphereCaveMetadataForChunk, this.numCaveTypes)
+           poissonCell(EE, mE, XE, uE) {
+             const OE = `${EE}${mE}${this.seed}pts`,
+               pE = this.gridSize - (this.customCellGap || this.minDist);
+             if (null === this.variableDensitySettings) return {
+               seed: OE,
+               shapeSize: pE,
+               variable: null
+             };
+             const {
+               func: lE,
+               min: UE,
+               max: DE
+             } = this.variableDensitySettings, qE = DE - UE;
+             return {
+               seed: OE,
+               shapeSize: pE,
+ ... (6 more added lines; see GitHub link above)
```

#### 629. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7433-L7443` → after: `L7284-L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7284-L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7284-L7291) · [Before (L7433-L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7433-L7443)

```diff
-           getOrBuildCaveMetadataForChunk(kk, Rk) {
-             const jk = this.perChunkCache.get(kk, Rk);
-             if (!(0, Yk.B)(jk)) return jk;
-             const rk = [(0, Yk.q)(kk), (0, Yk.q)(Rk)],
-               Qk = {
-                 spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
-                 pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(rk),
-                 ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(rk),
-                 sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(rk)
-               };
-             return this.perChunkCache.set(kk, Rk, Qk), Qk
+           backendPoints(EE, mE, XE) {
+             let {
+               seed: uE,
+               shapeSize: OE,
+               variable: pE
+             } = EE;
+             const lE = this.backend;
+             return null === lE ? null : null === pE ? lE.poissonCell(uE, mE, XE, OE, this.minDist) : lE.poissonCellVariable(uE, mE, XE, OE, pE.min, pE.max, pE.YD)
```

#### 630. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7445-L7487` → after: `L7293-L7308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7293-L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7293-L7308) · [Before (L7445-L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7445-L7487)

```diff
-           buildPitCaveMetadataForChunk(kk) {
-             const Rk = [];
-             for (let Yk = 0; Yk < this.pitCaveMetadata.length; Yk++) {
-               const Qk = this.pitCaveMetadata[Yk],
-                 wk = Qk.pitPointGenerator.getSurroundingFeatures(kk[0], kk[1]);
-               for (const kk of wk) {
-                 var jk, rk;
-                 const wk = kk[0],
-                   ck = kk[1],
-                   yk = new Tk.l(`pit${wk}|${ck}|${Yk}${this.seed}`),
-                   Uk = Qk.pitWidthDistribution.sample(yk) >> 1,
-                   Ak = Qk.pitLengthDistribution.sample(yk) >> 1,
-                   Ck = wk - Uk,
-                   Ek = wk + Uk,
-                   Gk = ck - Ak,
-                   Lk = ck + Ak,
- ... (27 more removed lines; see GitHub link above)
+         }
+       },
+       65342: (EE, mE, XE) => {
+         XE.r(mE), XE.d(mE, {
+           WorldGenerator: () => HX
+         });
+         var uE = XE(65238),
+           OE = XE(65283),
+           pE = XE(65252),
+           lE = XE(65240),
+           UE = XE(42844),
+           DE = XE(756),
+           qE = XE(3947);
+         class CE {
+           constructor(EE, mE, XE, uE) {
+             this.hI = EE, this.pointsGenerator = mE, this.seed = uE, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * XE / this.hI) + 1
```

#### 631. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7489-L7524` → after: `L7310-L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7310-L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7310-L7311) · [Before (L7489-L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7489-L7524)

```diff
-           buildRavineCaveMetadataForChunk(kk) {
-             const Rk = [];
-             for (let jk = 0; jk < this.ravineCaveMetadata.length; jk++) {
-               const Yk = this.ravineCaveMetadata[jk],
-                 Qk = Yk.ravinePointGenerator.getSurroundingFeatures(kk[0], kk[1]);
-               for (const kk of Qk) {
-                 const Qk = kk[0],
-                   wk = kk[1],
-                   ck = new Tk.l(`rav${Qk}|${wk}|${jk}${this.seed}`),
-                   yk = Yk.ravineWidthDistribution.sample(ck),
-                   Uk = Yk.ravineLengthDistribution.sample(ck),
-                   Ak = Yk.ravineFloorYDistribution.sample(ck),
-                   Ck = Yk.ravineHeightDistribution.sample(ck),
-                   Ek = [Yk.ravineXZDirectionDistribution.sample(ck), Yk.ravineXZDirectionDistribution.sample(ck)];
-                 (0, rk.J)(Ek);
-                 const Gk = Math.SQRT2 * Yk.ravineXZPerturbNoiseGenerator.maxMagnitude(),
- ... (20 more removed lines; see GitHub link above)
+           getChunkCoordFromGlobalCoord(EE, mE) {
+             return this.tempChunkCoord[0] = Math.floor(EE / this.hI), this.tempChunkCoord[1] = Math.floor(mE / this.hI), this.tempChunkCoord
```

#### 632. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7526-L7549` → after: `L7313-L7317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7313-L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7313-L7317) · [Before (L7526-L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7526-L7549)

```diff
-           buildSphereCaveMetadataForChunk(kk) {
-             const Rk = [];
-             for (let jk = 0; jk < this.sphereCaveMetadata.length; jk++) {
-               const rk = this.sphereCaveMetadata[jk],
-                 Yk = rk.spherePointGenerator.getSurroundingFeatures(kk[0], kk[1]);
-               for (const kk of Yk) {
-                 const Yk = kk[0],
-                   Qk = kk[1],
-                   wk = new Tk.l(`sph${Yk}|${Qk}|${jk}${this.seed}`),
-                   ck = rk.sphereRadiusDistribution.sample(wk),
-                   yk = ck * ck,
-                   Uk = rk.sphereCentreYDistribution.sample(wk),
-                   Ak = ck + Math.SQRT2 * rk.sphereXZPerturbNoiseGenerator.maxMagnitude();
-                 Rk.push({
-                   caveType: rk.caveType,
-                   sphereRadiusSquared: yk,
- ... (8 more removed lines; see GitHub link above)
+           getSurroundingFeatures(EE, mE) {
+             const XE = this.getChunkCoordFromGlobalCoord(EE, mE),
+               uE = [];
+             for (let OE = XE[0] - this.chunkSearchRadius; OE <= XE[0] + this.chunkSearchRadius; OE++)
+               for (let EE = XE[1] - this.chunkSearchRadius; EE <= XE[1] + this.chunkSearchRadius; EE++) this.pointsGenerator.isPoint(OE, EE) && uE.push(this.getRandomPointInChunk(OE, EE));
```

#### 633. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7552-L7575` → after: `L7320-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7320-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7320-L7324) · [Before (L7552-L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7552-L7575)

```diff
-         }
-       },
-       55752: (kk, Rk, jk) => {
-         jk.d(Rk, {
-           b: () => Dk
-         });
-         var rk = jk(55743),
-           Yk = jk(55728),
-           Qk = jk(2241),
-           wk = jk.n(Qk),
-           Tk = jk(776),
-           ck = jk(45363),
-           yk = jk.n(ck),
-           Uk = jk(43129),
-           Ak = jk(55758),
-           Ck = jk(55763),
- ... (8 more removed lines; see GitHub link above)
+           getRandomPointInChunk(EE, mE) {
+             const XE = EE * this.hI,
+               uE = mE * this.hI,
+               OE = new qE.j(`${EE}|${mE}|${this.seed}`);
+             return [XE + Math.floor(OE.next() * this.hI), uE + Math.floor(OE.next() * this.hI)]
```

#### 634. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7583-L7634` → after: `L7327-L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7327-L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7327-L7328) · [Before (L7583-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7583-L7634)

```diff
-         const Lk = {
-           platformStone: Gk("platformStone", {
-             x: 41,
-             y: 14,
-             z: 41
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Ek.e)("EAABgQEHHAGBARcAAR8HAAEf1wcAAYEBBxwBgQEXAAGBAQIcASIDHAEiAYEBFwABHwcAAR+1BwADgQEHHAOBARMAA4EBBxwDgQETAAGIAQKBAQEcAiICHAIiA4EBEwABiAECgQEHAAOBARMAA4EBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAMdBwABHAIdFQABHQcAAh3KBQANgQEHHAiBAQQAAYgBAR0BiAEKgQEHHAiBAQQA … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Ek.e)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB … [truncated]
-           }, {
- ... (36 more removed lines; see GitHub link above)
+         var IE = XE(65331),
+           cE = XE(65249);
```

#### 635. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7636-L7666` → after: `L7330-L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7330-L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7330-L7331) · [Before (L7636-L7666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7636-L7666)

```diff
-           constructor(kk, Rk) {
-             this.zA = Rk, this.chunkToFixedPointPrefabs = void 0;
-             const jk = {},
-               rk = Rk + Bk;
-             for (const {
-                 HR: Yk,
-                 x: Qk,
-                 y: wk,
-                 z: Tk
-               }
-               of kk) {
-               const kk = Lk[Yk];
-               if (void 0 === kk) throw new Error(`Fixed-point prefab "${Yk}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
-               const {
-                 dimensions: ck
-               } = kk, yk = ck.x, Uk = ck.y, Ak = ck.z, Ck = Qk - (yk >> 1), Ek = Tk - (Ak >> 1), Gk = Ck + yk - 1, Dk = Ek + Ak - 1, bk = {
- ... (15 more removed lines; see GitHub link above)
+           constructor(EE, mE, XE, uE) {
+             this.numCaveTypes = EE, this.caveTypeToBlockIds = mE, this.caveTypePrioritization = XE, this.hI = uE
```

#### 636. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7668-L7700` → after: `L7333-L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7333-L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7333-L7336) · [Before (L7668-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7668-L7700)

```diff
-           getFixedPointPrefabInfoForChunk(kk, Rk) {
-             const jk = this.getKeyForChunk(kk, Rk),
-               Qk = this.chunkToFixedPointPrefabs[jk];
-             if (void 0 === Qk) return {
-               decodedFixedPointPrefabsForChunk: [],
-               nearestFixedPrefabInfoForChunk: null
-             };
-             const wk = [];
-             for (const rk of Qk) {
-               const {
-                 schematic: kk,
-                 bottomLeftX: Rk,
-                 bottomLeftZ: jk,
-                 floorY: Yk,
-                 ceilingY: Qk,
-                 topRightX: Tk,
- ... (17 more removed lines; see GitHub link above)
+         }
+         class ME extends LE {
+           constructor(EE, mE, XE, uE, OE) {
+             super(EE, mE, XE, uE), this.data = OE
```

#### 637. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7702-L7709` → after: `L7338-L7339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7338-L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7338-L7339) · [Before (L7702-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7702-L7709)

```diff
-           static smoothHeightmapForFixedPointPrefab(kk, Rk, jk, Yk) {
-             if (null === Yk) return null;
-             const Qk = Yk.getOrGenerate(kk, Rk, rk.g.DistanceToNearestFixedPrefab);
-             if (Qk > Bk) return null;
-             let wk = Qk / Bk;
-             wk *= wk;
-             const Tk = Yk.getOrGenerate(kk, Rk, rk.g.HeightOfNearestFixedPrefab);
-             return Math.floor(jk * wk + (1 - wk) * Tk)
+           getOrGenerate(EE, mE, XE, uE) {
+             return this.data.getOrGenerate(EE, mE, XE, uE)
```

#### 638. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7711-L7713` → after: `L7341-L7342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7341-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7341-L7342) · [Before (L7711-L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7711-L7713)

```diff
-           static isNearFixedPointPrefab(kk, Rk, jk) {
-             if (null === jk) return !1;
-             return jk.getOrGenerate(kk, Rk, rk.g.DistanceToNearestFixedPrefab) <= Bk
+           viewJustInnerChunk() {
+             return new eE(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.hI, this.data.viewJustInnerChunk())
```

#### 639. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7715-L7717` → after: `L7344-L7347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7344-L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7344-L7347) · [Before (L7715-L7717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7715-L7717)

```diff
-           static isWithinFixedPointPrefab(kk, Rk, jk) {
-             if (null === jk) return !1;
-             return 0 === jk.getOrGenerate(kk, Rk, rk.g.DistanceToNearestFixedPrefab)
+         }
+         class eE extends LE {
+           constructor(EE, mE, XE, uE, OE) {
+             super(EE, mE, XE, uE), this.data = OE
```

#### 640. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7719-L7732` → after: `L7349-L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7349-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7349-L7350) · [Before (L7719-L7732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7719-L7732)

```diff
-           static getBlockFromFixedPointPrefab(kk, Rk, jk, rk) {
-             const {
-               bottomLeftX: Yk,
-               bottomLeftZ: Qk,
-               floorY: wk,
-               ceilingY: Tk,
-               topRightX: ck,
-               topRightZ: yk
-             } = rk;
-             if (kk < Yk || ck < kk || Rk < wk || Tk < Rk || jk < Qk || yk < jk) return 0;
-             const Uk = kk - Yk,
-               Ak = Rk - wk,
-               Ck = jk - Qk;
-             return rk.decodedPrefabSchematic.get(Uk, Ak, Ck)
+           getOrGenerate(EE, mE, XE, uE) {
+             return this.data.get(EE, mE, XE, uE)
```

#### 641. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7734-L7735` → after: `L7352-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7352-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7352-L7361) · [Before (L7734-L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7734-L7735)

```diff
-           getKeyForChunk(kk, Rk) {
-             return `${kk}|${Rk}`
+         }
+ 
+         function AE(EE) {
+           const mE = EE.high - EE.low;
+           return {
+             low: EE.low,
+             high: EE.high,
+             midpoint: (EE.low + EE.high) / 2,
+             width: mE,
+             halfWidth: mE / 2
```

#### 642. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7737-L7761` → after: `L7363-L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7363-L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7363-L7394) · [Before (L7737-L7761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7737-L7761)

```diff
-           getDecodedPrefabSchematic(kk) {
-             const Rk = kk.name,
-               jk = Dk.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(Rk);
-             if (!(0, Tk.B)(jk)) return jk;
-             const {
-               dimensions: rk
-             } = kk, Yk = yk()(new Uint16Array(rk.x * rk.y * rk.z), [rk.x, rk.y, rk.z]);
-             for (let Qk = 0; Qk < rk.x; Qk += Tk.u)
-               for (let Rk = 0; Rk < rk.y; Rk += Tk.u)
-                 for (let jk = 0; jk < rk.z; jk += Tk.u) {
-                   const wk = yk()(new Uint16Array(Tk.u * Tk.u * Tk.u), [Tk.u, Tk.u, Tk.u]),
-                     ck = kk.getRLEChunk((0, Tk.H)(Qk), (0, Tk.H)(Rk), (0, Tk.H)(jk));
-                   Uk.decode(ck, wk.data);
-                   const Ak = Math.min(Tk.u, rk.x - Qk),
-                     Ck = Math.min(Tk.u, rk.y - Rk),
-                     Ek = Math.min(Tk.u, rk.z - jk);
- ... (9 more removed lines; see GitHub link above)
+         }
+         const PE = new Float64Array(2 * DE.A * DE.A);
+         class oE {
+           constructor(EE, mE, XE, uE) {
+             this.hI = mE, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new HE(EE, mE, XE, uE), this.native = mE === DE.A && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, cE.e)(EE) : null
+           }
+           get nativeCaves() {
+             return this.native
+           }
+           static isInCave(EE, mE, XE, uE) {
+             for (let OE = 0; OE < uE.numCaveTypes; OE++) {
+               const lE = uE.getOrGenerate(EE, XE, OE, pE.d.FloorY),
+                 UE = uE.getOrGenerate(EE, XE, OE, pE.d.CeilingY);
+               if (lE <= mE && mE <= UE) return !0
+             }
+             return !1
+ ... (16 more added lines; see GitHub link above)
```

#### 643. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7763` → after: `L7396-L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7396-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7396-L7427) · [Before (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7763)

```diff
-             return Dk.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(Rk, Yk), Yk
+               }
+           }
+           getCaveHeightmapVals(EE, mE, XE) {
+             const OE = null === this.native ? null : oE.nativeChunk(this.native, EE, mE, XE);
+             if (null !== OE) return this.getCaveHeightmapValsFromInner(EE, mE, XE, OE);
+             const lE = new TE(this.caveMetadataForChunkCache, XE, this.hI),
+               {
+                 numCaveTypes: UE,
+                 caveTypeToBlockId: DE,
+                 caveTypePrioritization: qE
+               } = this.caveMetadataForChunkCache,
+               CE = uE.d.create(this.hI, [EE, mE], UE, pE.d.NumFields, lE);
+             return new ME(UE, DE, qE, this.hI, CE)
+           }
+           getCaveHeightmapValsFromInner(EE, mE, XE, OE) {
+             const lE = new TE(this.caveMetadataForChunkCache, XE, this.hI),
+ ... (16 more added lines; see GitHub link above)
```

#### 644. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7772-L7773` → after: `L7431-L7432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7431-L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7431-L7432) · [Before (L7772-L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7772-L7773)

```diff
-           constructor(kk) {
-             this.fixedPointPrefabsForChunk = kk
+           constructor(EE, mE, XE) {
+             this.native = EE, this.heightmapVals = mE, this.js = XE
```

#### 645. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7776-L7787` → after: `L7435-L7440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7435-L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7435-L7440) · [Before (L7776-L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7776-L7787)

```diff
-             let Yk = Bk + 1,
-               Qk = 0;
-             for (const rk of this.fixedPointPrefabsForChunk) {
-               const {
-                 bottomLeftX: jk,
-                 bottomLeftZ: wk,
-                 topRightX: Tk,
-                 topRightZ: ck
-               } = rk, yk = Math.max(jk - kk, 0, kk - Tk) + Math.max(wk - Rk, 0, Rk - ck);
-               yk < Yk && (Yk = yk, Qk = rk.floorY)
-             }
-             jk.set(kk, Rk, rk.g.DistanceToNearestFixedPrefab, Yk), jk.set(kk, Rk, rk.g.HeightOfNearestFixedPrefab, Qk)
+             const uE = this.heightmapVals.getOrGenerate(EE, mE, pE.g.GroundHeight),
+               OE = this.heightmapVals.getOrGenerate(EE, mE, pE.g.CavesAllowedBelowY),
+               lE = this.native.column(EE, mE, uE, OE);
+             if (null !== lE)
+               for (let UE = 0; UE < 16; UE++) XE.set(EE, mE, UE, pE.d.FloorY, lE[2 * UE]), XE.set(EE, mE, UE, pE.d.CeilingY, lE[2 * UE + 1]);
+             else this.js.generateAndSet(EE, mE, XE)
```

#### 646. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7813-L7814` → after: `L7444-L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7444-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7444-L7445) · [Before (L7813-L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7813-L7814)

```diff
-           constructor(kk) {
-             this.globalHeightmap = kk
+           constructor(EE, mE, XE) {
+             if (this.caveMetadataForChunkCache = EE, this.heightmapVals = mE, this.caveGeneratorsPerChunk = [], XE !== DE.A) throw new Error(`Cave generation is not supported for chunk sizes other than ${DE.A}`)
```

#### 647. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7816-L7826` → after: `L7447-L7453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7447-L7453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7447-L7453) · [Before (L7816-L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7816-L7826)

```diff
-           getNoWaterHeightmapVal(kk, Rk, jk) {
-             const rk = kk,
-               Yk = Rk;
-             let Qk = 0;
-             for (const {
-                 biome: Tk,
-                 weight: ck
-               }
-               of jk) Qk += Tk.getHeightmapVal(rk, Yk) * ck;
-             const wk = this.globalHeightmap.getOctaves(rk, Yk);
-             return Math.floor(Qk) + Math.floor(wk)
+           generateAndSet(EE, mE, XE) {
+             const uE = (0, DE.R)(EE),
+               OE = (0, DE.R)(mE);
+             this.getOrCreateCaveGeneratorForChunk(uE, OE).generateAndSet(EE, mE, XE)
+           }
+           getOrCreateCaveGeneratorForChunk(EE, mE) {
+             return void 0 === this.caveGeneratorsPerChunk[EE] && (this.caveGeneratorsPerChunk[EE] = []), void 0 === this.caveGeneratorsPerChunk[EE][mE] && (this.caveGeneratorsPerChunk[EE][mE] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(EE, mE, this.heightmap … [truncated]
```

#### 648. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7830-L7831` → after: `L7457-L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7457-L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7457-L7458) · [Before (L7830-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7830-L7831)

```diff
-           constructor(kk, Rk, jk, rk, Yk) {
-             this.closestBiomesForChunk = kk, this.nearestFixedPrefabInfoForChunk = Rk, this.noWaterHeightmapGenerator = jk, this.heightmapPerturb = rk, this.waterBodyGenerator = Yk
+           constructor(EE, mE, XE, uE, OE, pE) {
+             this.heightmapVals = EE, this.spaghettiCaveMetadataForChunk = mE, this.pitCaveMetadataForChunk = XE, this.ravineCaveMetadataForChunk = uE, this.sphereCaveMetadataForChunk = OE, this.numCaveTypes = pE
```

#### 649. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7834-L7846` → after: `L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7461) · [Before (L7834-L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7834-L7846)

```diff
-             const rk = this.closestBiomesForChunk.getOrGenerate(kk, Rk),
-               Yk = Math.floor(this.heightmapPerturb.getOctaves(kk, Rk)),
-               wk = Math.floor(this.heightmapPerturb.getOctaves(kk + 200, Rk + 778)),
-               Tk = this.waterBodyGenerator.columnMayHaveScatteredLakes(rk, kk, Rk),
-               ck = this.getWithWaterHeightmapVal(kk + Yk, Rk + wk, rk, Tk);
-             let {
-               groundHeight: yk,
-               waterHeight: Uk,
-               cavesAllowedBelowY: Ak,
-               isLake: Ck
-             } = ck;
-             const Ek = rk[0].biome.carveGround(kk, Rk, yk);
-             null !== Ek && (yk = Ek, Uk = Qk.p, Ak = Ek - Qk.f, Ck = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(kk, Rk, Yk, wk, jk, yk, Uk, Ak, Ck)
+             this.setDefaultCaves(EE, mE, XE), this.generateAndSetSpaghettiCaves(EE, mE, XE), this.generateAndSetPitCaves(EE, mE, XE), this.generateAndSetRavineCaves(EE, mE, XE), this.generateAndSetSphereCaves(EE, mE, XE), this.removeCavesNearWater(EE, mE, XE)
```

#### 650. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7848-L7849` → after: `L7463-L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7463-L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7463-L7473) · [Before (L7848-L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7848-L7849)

```diff
-           getWithWaterHeightmapVal(kk, Rk, jk, rk) {
-             const Yk = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(kk, Rk, jk),
+           setDefaultCaves(EE, mE, XE) {
+             for (let uE = 0; uE < this.numCaveTypes; uE++) XE.set(EE, mE, uE, pE.d.FloorY, lE.p), XE.set(EE, mE, uE, pE.d.CeilingY, lE.p)
+           }
+           generateAndSetSpaghettiCaves(EE, mE, XE) {
+             for (const uE of this.spaghettiCaveMetadataForChunk) {
+               const OE = uE.caveEdgeNoiseGenerator.getOctaves(EE, mE);
+               if (OE >= yE.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
+               const UE = uE.caveHeightNoiseGenerator.getOctaves(EE, mE);
+               if (UE === lE.c) continue;
+               if (!(uE.caveHeightThreshold.low < UE && UE < uE.caveHeightThreshold.high)) continue;
+               let DE;
```

#### 651. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7851-L7876` → after: `L7475-L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7475-L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7475-L7476) · [Before (L7851-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7851-L7876)

```diff
-                 distFromWater: wk,
-                 waterRadius: Tk,
-                 waterHeight: ck,
-                 waterbedHeight: yk,
-                 isLake: Uk,
-                 needOutsideWaterDist: Ak
-               } = this.waterBodyGenerator.getInfoNeededForWaterGen(kk, Rk, rk);
-             let Ck = 0,
-               Ek = Qk.p,
-               Gk = Qk.l,
-               Lk = 0;
-             const Dk = Tk + Ak;
-             if (wk <= Dk) {
-               const kk = Tk + 4,
-                 Rk = ck + 2;
-               if (wk <= Tk) {
- ... (10 more removed lines; see GitHub link above)
+                 let EE = 1 - Math.abs(UE - uE.caveHeightThreshold.midpoint) / uE.caveHeightThreshold.halfWidth;
+                 EE = Math.min(uE.caveHeightPercentageUpperBound, EE), DE = uE.caveHeightMax * EE
```

#### 652. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7878-L7884` → after: `L7478-L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7478-L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7478-L7484) · [Before (L7878-L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7878-L7884)

```diff
-               Gk = Ck - Qk.f
-             } else Ck = Yk;
-             return {
-               groundHeight: Ck,
-               waterHeight: Ek,
-               cavesAllowedBelowY: Gk,
-               isLake: Lk
+               OE > 0 && (DE *= (yE.SPAGHETTI_CAVE_EDGE_CUTOFF - OE) / yE.SPAGHETTI_CAVE_EDGE_CUTOFF);
+               const qE = uE.caveXZPerturbNoiseGenerator.getOctaves(EE, mE),
+                 CE = uE.caveXZPerturbNoiseGenerator.getOctaves(EE + 980, mE - 370),
+                 IE = uE.caveYPerturbNoiseGenerator.getOctaves(EE + qE, mE + CE),
+                 cE = Math.floor(uE.caveCentreY + IE - DE);
+               let LE = Math.floor(uE.caveCentreY + IE + DE);
+               LE + 1 === this.heightmapVals.getOrGenerate(EE, mE, pE.g.GroundHeight) && LE++, XE.set(EE, mE, uE.caveType, pE.d.FloorY, cE), XE.set(EE, mE, uE.caveType, pE.d.CeilingY, LE)
```

#### 653. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7887-L7889` → after: `L7487-L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7487-L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7487-L7513) · [Before (L7887-L7889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7887-L7889)

```diff
-           setHeightmapValuesWithFixedPrefabSmoothing(kk, Rk, jk, rk, Tk, ck, yk, Uk, Ak) {
-             const Ck = wk.b.smoothHeightmapForFixedPointPrefab(Math.round(kk + jk / 4), Math.round(Rk + rk / 4), ck, this.nearestFixedPrefabInfoForChunk);
-             null !== Ck && yk > (ck = Ck) && (yk = Qk.p, Ak = 0), Tk.set(kk, Rk, Yk.d.GroundHeight, ck), Tk.set(kk, Rk, Yk.d.WaterHeight, yk), Tk.set(kk, Rk, Yk.d.CavesAllowedBelowY, Uk), Tk.set(kk, Rk, Yk.d.IsLake, Ak), this.shouldCurtailCave(kk, Rk, null !== Ck) && Tk.set(kk, R … [truncated]
+           generateAndSetPitCaves(EE, mE, XE) {
+             for (const uE of this.pitCaveMetadataForChunk) {
+               const OE = uE.pitMinX,
+                 lE = uE.pitMaxX,
+                 UE = uE.pitMinZ,
+                 DE = uE.pitMaxZ;
+               if (EE < uE.reachMinX || EE > uE.reachMaxX || mE < uE.reachMinZ || mE > uE.reachMaxZ) continue;
+               const qE = EE + uE.pitXZPerturbNoiseGenerator.getOctaves(EE, mE),
+                 CE = mE + uE.pitXZPerturbNoiseGenerator.getOctaves(EE + 430, mE - 330);
+               if (qE < OE || qE > lE || CE < UE || CE > DE) continue;
+               const IE = null === uE.pitHeightPerturbNoiseGenerator,
+                 cE = uE.pitFloorYPerturbNoiseGenerator.getOctaves(EE, mE),
+                 LE = IE ? 0 : uE.pitHeightPerturbNoiseGenerator.getOctaves(EE, mE);
+               let ME = uE.pitFloorY + cE,
+                 eE = uE.pitFloorY + uE.pitHeight + LE;
+               const AE = 4,
+ ... (11 more added lines; see GitHub link above)
```

#### 654. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7891-L7897` → after: `L7515-L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7515-L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7515-L7544) · [Before (L7891-L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7891-L7897)

```diff
-           shouldCurtailCave(kk, Rk, jk) {
-             if (jk) return !0;
-             const rk = Math.max(Math.abs(kk), Math.abs(Rk));
-             if (rk < 50) return !0;
-             const Yk = Math.min(Math.abs((kk - 300) % 1e3), 1e3 - Math.abs((kk - 300) % 1e3)),
-               Qk = Math.min(Math.abs((Rk - 300) % 1e3), 1e3 - Math.abs((Rk - 300) % 1e3));
-             return rk > 1e4 && Math.max(Yk, Qk) < 50
+           generateAndSetRavineCaves(EE, mE, XE) {
+             for (const OE of this.ravineCaveMetadataForChunk) {
+               const lE = OE.ravineCentre,
+                 UE = OE.ravineWidth,
+                 DE = OE.ravineLength,
+                 qE = EE - lE[0],
+                 CE = mE - lE[1];
+               if (qE * qE + CE * CE > OE.reachDistanceSquared) continue;
+               if (Math.abs(qE * OE.axisNormalX + CE * OE.axisNormalZ) > OE.reachFromAxis) continue;
+               const IE = EE + OE.ravineXZPerturbNoiseGenerator.getOctaves(EE, mE),
+                 cE = mE + OE.ravineXZPerturbNoiseGenerator.getOctaves(EE + 430, mE - 330),
+                 LE = (0, uE.H)(lE, IE, cE);
+               if (LE > DE) continue;
+               const ME = [IE, cE],
+                 eE = lE,
+                 AE = [lE[0] + OE.ravineDirection[0], lE[1] + OE.ravineDirection[1]],
+ ... (14 more added lines; see GitHub link above)
```

#### 655. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7899-L7921` → after: `L7546-L7560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7546-L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7546-L7560) · [Before (L7899-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7899-L7921)

```diff
-         }
-       },
-       55778: (kk, Rk, jk) => {
-         jk.d(Rk, {
-           b: () => yk
-         });
-         var rk = jk(55728),
-           Yk = jk(55782),
-           Qk = jk.n(Yk),
-           wk = jk(4004),
-           Tk = jk(55821);
-         const ck = new Tk.c("point cells", 500, 6e4);
-         class yk {
-           constructor(kk, Rk, jk, rk, Yk, Qk, wk) {
-             let Tk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               yk = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
- ... (7 more removed lines; see GitHub link above)
+           generateAndSetSphereCaves(EE, mE, XE) {
+             for (const uE of this.sphereCaveMetadataForChunk) {
+               const OE = EE - uE.sphereCentreX,
+                 lE = mE - uE.sphereCentreZ;
+               if (OE * OE + lE * lE > uE.reachDistanceSquared) continue;
+               const UE = EE + uE.sphereXZPerturbNoiseGenerator.getOctaves(EE, mE),
+                 DE = mE + uE.sphereXZPerturbNoiseGenerator.getOctaves(EE + 430, mE - 330),
+                 qE = uE.sphereCentreX - UE,
+                 CE = uE.sphereCentreZ - DE,
+                 IE = qE * qE + CE * CE;
+               if (IE > uE.sphereRadiusSquared) continue;
+               const cE = Math.sqrt(uE.sphereRadiusSquared - IE),
+                 LE = Math.floor(uE.sphereCentreY - cE);
+               let ME = Math.floor(uE.sphereCentreY + cE);
+               ME + 1 === this.heightmapVals.getOrGenerate(EE, mE, pE.g.GroundHeight) && ME++, XE.set(EE, mE, uE.caveType, pE.d.FloorY, LE), XE.set(EE, mE, uE.caveType, pE.d.CeilingY, ME)
```

#### 656. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7925-L7927` → after: `L7563-L7569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7563-L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7563-L7569) · [Before (L7925-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7925-L7927)

```diff
-           assertReachableFromChunkCentre(kk, Rk) {
-             const jk = kk / 2 + Rk - 1;
-             if (this.gridSize < jk) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${jk} (chunkSize=${kk}, halfBox=${Rk}). Points near chunk edges would be missed.`)
+           removeCavesNearWater(EE, mE, XE) {
+             const uE = this.heightmapVals.getOrGenerate(EE, mE, pE.g.CavesAllowedBelowY);
+             if (uE !== lE.o)
+               for (let OE = 0; OE < this.numCaveTypes; OE++) {
+                 if (XE.get(EE, mE, OE, pE.d.CeilingY) <= uE) continue;
+                 XE.get(EE, mE, OE, pE.d.FloorY) <= uE ? XE.set(EE, mE, OE, pE.d.CeilingY, uE) : (XE.set(EE, mE, OE, pE.d.FloorY, lE.p), XE.set(EE, mE, OE, pE.d.CeilingY, lE.p))
+               }
```

#### 657. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7929-L7944` → after: `L7571-L8003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7571-L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7571-L8003) · [Before (L7929-L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7929-L7944)

```diff
-           isPoint(kk, Rk) {
-             const jk = this.getCellCoordFromGlobalCoord(kk, Rk),
-               {
-                 pointsSet: rk
-               } = this.getCell(jk[0], jk[1]);
-             return !!rk.has((0, Tk.e)(kk, Rk))
-           }
-           getClosestPoint(kk, Rk) {
-             const jk = this.getCellCoordFromGlobalCoord(kk, Rk),
-               Yk = this.getCell(jk[0], jk[1]),
-               Qk = this._getPointsSurroundingCell(jk, Yk);
-             let wk = [0, 0],
-               Tk = 1e4;
-             for (const ck of Qk) {
-               const jk = (0, rk.N)(ck, kk, Rk);
-               jk < Tk && (wk = ck, Tk = jk)
+         }
+         yE.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
+         const bE = new IE.c("cave chunk metadata", 100, 6e4);
+         class HE {
+           constructor(EE, mE, XE, pE) {
+             this.seed = EE, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCach … [truncated]
+             let lE = 0;
+             const UE = [],
+               IE = [];
+             {
+               const {
+                 spaghettiCaveMetadata: mE,
+                 nextCaveType: XE
+               } = function(EE, mE) {
+                 const XE = {
+                     caveEdgeNoiseParams: [{
+ ... (417 more added lines; see GitHub link above)
```

#### 658. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7946-L7951` → after: `L8005-L8015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8005-L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8005-L8015) · [Before (L7946-L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7946-L7951)

```diff
-             return wk
-           }
-           getKClosestPointsWithWeights(kk, Rk, jk) {
-             const rk = this.getCellCoordFromGlobalCoord(kk, Rk),
-               Yk = this.getCell(rk[0], rk[1]);
-             return this._getPointsSurroundingCell(rk, Yk), this._getClosestPointsForGeneratedCell(Yk, kk, Rk, jk)
+             this.numCaveTypes = lE;
+             for (let uE = 0; uE < this.numCaveTypes; uE++) void 0 === UE[uE] && (UE[uE] = 0), void 0 === IE[uE] && (IE[uE] = 0);
+             this.caveTypeToBlockId = UE, this.caveTypePrioritization = IE.map(((EE, mE) => ({
+               caveType: mE,
+               priority: EE
+             }))).sort(((EE, mE) => EE.priority - mE.priority)).map((EE => {
+               let {
+                 caveType: mE
+               } = EE;
+               return mE
+             }))
```

#### 659. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7953-L7956` → after: `L8017-L8019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8017-L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8017-L8019) · [Before (L7953-L7956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7953-L7956)

```diff
-           getPointsAroundPoint(kk, Rk) {
-             const jk = this.getCellCoordFromGlobalCoord(kk, Rk),
-               rk = this.getCell(jk[0], jk[1]);
-             return this._getPointsSurroundingCell(jk, rk)
+           getOrCreateCaveGeneratorForChunk(EE, mE, XE) {
+             const uE = this.getOrBuildCaveMetadataForChunk(EE, mE);
+             return new yE(XE, uE.spaghettiCaveMetadataForChunk, uE.pitCaveMetadataForChunk, uE.ravineCaveMetadataForChunk, uE.sphereCaveMetadataForChunk, this.numCaveTypes)
```

#### 660. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7958-L7966` → after: `L8021-L8031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8021-L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8021-L8031) · [Before (L7958-L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7958-L7966)

```diff
-           _getPointsSurroundingCell(kk, Rk) {
-             if (!Rk.surroundingPoints) {
-               const Qk = [...Rk.points];
-               for (let Rk = kk[0] - 1; Rk <= kk[0] + 1; Rk++)
-                 for (let wk = kk[1] - 1; wk <= kk[1] + 1; wk++) rk = Rk, Yk = wk, ((jk = kk)[0] !== rk || jk[1] !== Yk) && Qk.push(...this.getCell(Rk, wk).points);
-               Rk.surroundingPoints = Qk
-             }
-             var jk, rk, Yk;
-             return Rk.surroundingPoints
+           getOrBuildCaveMetadataForChunk(EE, mE) {
+             const XE = this.perChunkCache.get(EE, mE);
+             if (!(0, DE.H)(XE)) return XE;
+             const uE = [(0, DE.w)(EE), (0, DE.w)(mE)],
+               OE = {
+                 spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
+                 pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(uE),
+                 ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(uE),
+                 sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(uE)
+               };
+             return this.perChunkCache.set(EE, mE, OE), OE
```

#### 661. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7968-L7989` → after: `L8033-L8073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8033-L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8033-L8073) · [Before (L7968-L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7968-L7989)

```diff
-           _getClosestPointsForGeneratedCell(kk, Rk, jk, Yk) {
-             let Qk = [0, 0],
-               wk = 1e5;
-             for (const yk of kk.surroundingPoints) {
-               const kk = (0, rk.N)(yk, Rk, jk);
-               kk < wk && (Qk = yk, wk = kk)
-             }
-             const Tk = [{
-               pt: Qk,
-               distDiffFromFirstPt: 0,
-               weight: 0
-             }];
-             let ck = Yk;
-             for (let yk = 0; yk < kk.surroundingPoints.length; yk++) {
-               const Uk = kk.surroundingPoints[yk];
-               if (Uk[0] === Qk[0] && Uk[1] === Qk[1]) continue;
- ... (6 more removed lines; see GitHub link above)
+           buildPitCaveMetadataForChunk(EE) {
+             const mE = [];
+             for (let OE = 0; OE < this.pitCaveMetadata.length; OE++) {
+               const pE = this.pitCaveMetadata[OE],
+                 lE = pE.pitPointGenerator.getSurroundingFeatures(EE[0], EE[1]);
+               for (const EE of lE) {
+                 var XE, uE;
+                 const lE = EE[0],
+                   UE = EE[1],
+                   DE = new qE.j(`pit${lE}|${UE}|${OE}${this.seed}`),
+                   CE = pE.pitWidthDistribution.sample(DE) >> 1,
+                   IE = pE.pitLengthDistribution.sample(DE) >> 1,
+                   cE = lE - CE,
+                   LE = lE + CE,
+                   ME = UE - IE,
+                   eE = UE + IE,
+ ... (25 more added lines; see GitHub link above)
```

#### 662. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7994-L8050` → after: `L8077-L8109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8077-L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8077-L8109) · [Before (L7994-L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7994-L8050)

```diff
-           getCellCoordFromGlobalCoord(kk, Rk) {
-             return this._tempCellCoord[0] = Math.floor(kk / this.gridSize), this._tempCellCoord[1] = Math.floor(Rk / this.gridSize), this._tempCellCoord
-           }
-           getCell(kk, Rk) {
-             if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === kk && this.mostRecentlyAccessedCell.coord[1] === Rk) return this.mostRecentlyAccessedCell;
-             const jk = this.cachedCells.get(kk, Rk);
-             if (jk) return this.mostRecentlyAccessedCell = jk, jk;
-             const {
-               points: rk,
-               pointsSet: Yk
-             } = this.generateRandomPointsForCell(kk, Rk), Qk = {
-               coord: [kk, Rk],
-               points: rk,
-               pointsSet: Yk,
-               surroundingPoints: null
-             };
- ... (41 more removed lines; see GitHub link above)
+           buildRavineCaveMetadataForChunk(EE) {
+             const mE = [];
+             for (let XE = 0; XE < this.ravineCaveMetadata.length; XE++) {
+               const OE = this.ravineCaveMetadata[XE],
+                 pE = OE.ravinePointGenerator.getSurroundingFeatures(EE[0], EE[1]);
+               for (const EE of pE) {
+                 const pE = EE[0],
+                   lE = EE[1],
+                   UE = new qE.j(`rav${pE}|${lE}|${XE}${this.seed}`),
+                   DE = OE.ravineWidthDistribution.sample(UE),
+                   CE = OE.ravineLengthDistribution.sample(UE),
+                   IE = OE.ravineFloorYDistribution.sample(UE),
+                   cE = OE.ravineHeightDistribution.sample(UE),
+                   LE = [OE.ravineXZDirectionDistribution.sample(UE), OE.ravineXZDirectionDistribution.sample(UE)];
+                 (0, uE.G)(LE);
+                 const ME = Math.SQRT2 * OE.ravineXZPerturbNoiseGenerator.maxMagnitude(),
+ ... (17 more added lines; see GitHub link above)
```

#### 663. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8058-L8060` → after: `L8112-L8136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8112-L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8112-L8136) · [Before (L8058-L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8058-L8060)

```diff
-             return {
-               pointsSet: ck,
-               points: this.useKthClosestPoint ? Yk : null
+             return mE
+           }
+           buildSphereCaveMetadataForChunk(EE) {
+             const mE = [];
+             for (let XE = 0; XE < this.sphereCaveMetadata.length; XE++) {
+               const uE = this.sphereCaveMetadata[XE],
+                 OE = uE.spherePointGenerator.getSurroundingFeatures(EE[0], EE[1]);
+               for (const EE of OE) {
+                 const OE = EE[0],
+                   pE = EE[1],
+                   lE = new qE.j(`sph${OE}|${pE}|${XE}${this.seed}`),
+                   UE = uE.sphereRadiusDistribution.sample(lE),
+                   DE = UE * UE,
+                   CE = uE.sphereCentreYDistribution.sample(lE),
+                   IE = UE + Math.SQRT2 * uE.sphereXZPerturbNoiseGenerator.maxMagnitude();
+                 mE.push({
+ ... (9 more added lines; see GitHub link above)
```

#### 664. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8064-L8078` → after: `L8141-L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8141-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8141-L8142) · [Before (L8064-L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8064-L8078)

```diff
-       },
-       55843: (kk, Rk, jk) => {
-         jk.r(Rk), jk.d(Rk, {
-           WorldGenerator: () => WR
-         });
-         var rk = jk(55728),
-           Yk = jk(55778),
-           Qk = jk(55743),
-           wk = jk(55734),
-           Tk = jk(43129),
-           ck = jk(55840),
-           yk = jk(749),
-           Uk = jk(776),
-           Ak = jk(55763),
-           Ck = jk(4004);
+         var hE = XE(731),
+           jE = XE(65270);
```

#### 665. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8089` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8153) · [Before (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8089)

```diff
-             return null !== (Rk = Gk[this.suffixMapping[kk]]) && void 0 !== Rk ? Rk : []
+             return null !== (mE = QE[this.suffixMapping[EE]]) && void 0 !== mE ? mE : []
```

#### 666. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8108` → after: `L8172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8172) · [Before (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8108)

```diff
-               Rk[jk] = (null !== (Tk = Rk[jk]) && void 0 !== Tk ? Tk : 0) + 1, Rk[jk] >= Dk && Yk.splice(Yk.indexOf(jk), 1)
+               mE[XE] = (null !== (UE = mE[XE]) && void 0 !== UE ? UE : 0) + 1, mE[XE] >= iE && OE.splice(OE.indexOf(XE), 1)
```

#### 667. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8175` → after: `L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8239) · [Before (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8175)

```diff
-             return `r${kk}|m${Number(Rk)}`
+             return `r${EE}|m${Number(mE)}`
```

#### 668. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8209` → after: `L8273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8273) · [Before (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8209)

```diff
-             const [, Ek, Gk] = null !== (Yk = dk.exec(Ak)) && void 0 !== Yk ? Yk : [];
+             const [, LE, ME] = null !== (OE = fE.exec(IE)) && void 0 !== OE ? OE : [];
```

#### 669. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8212` → after: `L8276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8276) · [Before (L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8212)

```diff
-               Ck = null !== (Lk = null === (Dk = Qk[`${Uk}|meta|${[Ik.split("").filter(((kk,Rk)=>Ek.split("").some((kk=>{const jk=Ik.indexOf(kk);return((rk?3-jk:jk)+wk)%4===Rk})))).join(""),Gk].filter(Boolean).join("|")}`]) || void 0 === Dk ? void 0 : Dk.id) && void 0 !== Lk ? Lk … [truncated]
+               cE = null !== (eE = null === (AE = pE[`${CE}|meta|${[BE.split("").filter(((EE,mE)=>LE.split("").some((EE=>{const XE=BE.indexOf(EE);return((uE?3-XE:XE)+lE)%4===mE})))).join(""),ME].filter(Boolean).join("|")}`]) || void 0 === AE ? void 0 : AE.id) && void 0 !== eE ? eE … [truncated]
```

#### 670. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8217-L8218` → after: `L8281-L8282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8281-L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8281-L8282) · [Before (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8217-L8218)

```diff
-               let Rk = Ak.replace(`rot${yk}`, `rot${kk}`);
-               rk && ck.stairsCorner && (Rk = Rk.replace(/(Left|Right)$/, (kk => "Left" === kk ? "Right" : "Left"))), rk && "Chest" === Uk && (Rk = Rk.replace(/\|(left|right)$/, ((kk, Rk) => "left" === Rk ? "|right" : "|left"))), rk && "door" === (null === (bk = Qk[Uk]) || void 0  … [truncated]
+               let mE = IE.replace(`rot${qE}`, `rot${EE}`);
+               uE && DE.stairsCorner && (mE = mE.replace(/(Left|Right)$/, (EE => "Left" === EE ? "Right" : "Left"))), uE && "Chest" === CE && (mE = mE.replace(/\|(left|right)$/, ((EE, mE) => "left" === mE ? "|right" : "|left"))), uE && "door" === (null === (PE = pE[CE]) || void 0  … [truncated]
```

#### 671. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8222` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8286) · [Before (L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8222)

```diff
-                 Rk = `${Yk[1]}|${kk.join("")}`
+                 mE = `${OE[1]}|${EE.join("")}`
```

#### 672. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8224-L8225` → after: `L8288-L8289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8288-L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8288-L8289) · [Before (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8224-L8225)

```diff
-               const wk = `${Uk}|${Rk}`;
-               if (Ck = null !== (lk = null === (Sk = Qk[wk]) || void 0 === Sk ? void 0 : Sk.id) && void 0 !== lk ? lk : null, null === Ck) {
+               const lE = `${CE}|${mE}`;
+               if (cE = null !== (oE = null === (JE = pE[lE]) || void 0 === JE ? void 0 : JE.id) && void 0 !== oE ? oE : null, null === cE) {
```

#### 673. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8233` → after: `L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8297) · [Before (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8233)

```diff
-         var qk = jk(45363),
+         var WE = XE(65206),
```

#### 674. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8249` → after: `L8313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8313) · [Before (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8249)

```diff
-         var ak = jk(55752);
+         var FE = XE(65257);
```

#### 675. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8254-L8256` → after: `L8318-L8320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8318-L8320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8318-L8320) · [Before (L8254-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8254-L8256)

```diff
-             const ck = jk.getOrGenerate(kk, Rk, Tk, Qk.c.FloorY);
-             if (ck === wk.m) continue;
-             Fk(Yk, ck, jk.getOrGenerate(kk, Rk, Tk, Qk.c.CeilingY))
+             const DE = XE.getOrGenerate(EE, mE, UE, pE.d.FloorY);
+             if (DE === lE.p) continue;
+             vE(OE, DE, XE.getOrGenerate(EE, mE, UE, pE.d.CeilingY))
```

#### 676. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8277` → after: `L8341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8341) · [Before (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8277)

```diff
-         const Hk = new Ck.i([{
+         const nE = new qE.f([{
```

#### 677. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8290` → after: `L8354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8354) · [Before (L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8290)

```diff
-           Zk = new Ck.i([{
+           VE = new qE.f([{
```

#### 678. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8300` → after: `L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8364) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8300)

```diff
-         const xk = new Ck.i(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Oth … [truncated]
+         const rE = new qE.f(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Oth … [truncated]
```

#### 679. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8309` → after: `L8373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8373) · [Before (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8309)

```diff
-             const Rk = `${xk.sample(kk)} ${this.mobType}`;
+             const mE = `${rE.sample(EE)} ${this.mobType}`;
```

#### 680. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8330` → after: `L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8394) · [Before (L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8330)

```diff
-                   rk = null !== (jk = Rk.itemAttributesDistribution) && void 0 !== jk ? jk : null;
+                   uE = null !== (XE = mE.itemAttributesDistribution) && void 0 !== XE ? XE : null;
```

#### 681. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8340` → after: `L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8404) · [Before (L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8340)

```diff
-               const Qk = new Ck.i(Yk);
+               const pE = new qE.f(OE);
```

#### 682. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8346` → after: `L8410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8410) · [Before (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8346)

```diff
-             this.itemCategoryDistributions = Rk, this.shouldEnchantDistribution = new Ck.e(kk.enchantmentProbability), this.enchantmentTier = kk.enchantmentTier
+             this.itemCategoryDistributions = mE, this.shouldEnchantDistribution = new qE.b(EE.enchantmentProbability), this.enchantmentTier = EE.enchantmentTier
```

#### 683. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8349` → after: `L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8413) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8349)

```diff
-             const jk = Array(Uk.i).fill(null);
+             const XE = Array(DE.j).fill(null);
```

#### 684. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8357-L8359` → after: `L8421-L8423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8421-L8423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8421-L8423) · [Before (L8357-L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8357-L8359)

```diff
-                   Ek = null !== (Yk = null === (Qk = Ak.amountDistribution) || void 0 === Qk ? void 0 : Qk.sample(kk)) && void 0 !== Yk ? Yk : null,
-                   Gk = null !== (wk = null === (Tk = Ak.attributesDistribution) || void 0 === Tk ? void 0 : Tk.sample(kk)) && void 0 !== wk ? wk : {},
-                   Lk = null !== (ck = this.getEnchantmentAttributesForItem(kk, Rk, Ck)) && void 0 !== ck ? ck : {};
+                   LE = null !== (OE = null === (pE = qE.amountDistribution) || void 0 === pE ? void 0 : pE.sample(EE)) && void 0 !== OE ? OE : null,
+                   ME = null !== (lE = null === (UE = qE.attributesDistribution) || void 0 === UE ? void 0 : UE.sample(EE)) && void 0 !== lE ? lE : {},
+                   eE = null !== (CE = this.getEnchantmentAttributesForItem(EE, mE, cE)) && void 0 !== CE ? CE : {};
```

#### 685. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8366` → after: `L8430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8430) · [Before (L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8366)

```diff
-                       ...null !== (yk = Gk.customAttributes) && void 0 !== yk ? yk : {},
+                       ...null !== (IE = ME.customAttributes) && void 0 !== IE ? IE : {},
```

#### 686. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8373` → after: `L8437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8437) · [Before (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8373)

```diff
-             return (0, Ck.t)(jk, kk), jk
+             return (0, qE.r)(XE, EE), XE
```

#### 687. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8660` → after: `L8724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8724) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8660)

```diff
-             name: `${kk} Pickaxe`,
+             name: `${EE} Pickaxe`,
```

#### 688. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8664` → after: `L8728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8728) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8664)

```diff
-             name: `${kk} Axe`,
+             name: `${EE} Axe`,
```

#### 689. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8668` → after: `L8732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8732) · [Before (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8668)

```diff
-             name: `${kk} Spade`,
+             name: `${EE} Spade`,
```

#### 690. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8672` → after: `L8736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8736) · [Before (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8672)

```diff
-             name: `${kk} Hoe`,
+             name: `${EE} Hoe`,
```

#### 691. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8679` → after: `L8743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8743) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8679)

```diff
-           if (Rk < 0 || Rk > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${Rk}`);
+           if (mE < 0 || mE > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${mE}`);
```

#### 692. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8703` → after: `L8767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8767) · [Before (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8703)

```diff
-             name: `${kk} Sword`,
+             name: `${EE} Sword`,
```

#### 693. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8707` → after: `L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8771) · [Before (L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8707)

```diff
-             name: `${kk} Bow`,
+             name: `${EE} Bow`,
```

#### 694. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8711` → after: `L8775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8775) · [Before (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8711)

```diff
-             name: `${kk} Crossbow`,
+             name: `${EE} Crossbow`,
```

#### 695. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8724` → after: `L8788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8788) · [Before (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8724)

```diff
-           if (kk === fk.STONE) throw new Error(`${kk} armour is not supported`);
+           if (EE === tE.STONE) throw new Error(`${EE} armour is not supported`);
```

#### 696. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8726` → after: `L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8790) · [Before (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8726)

```diff
-               name: `${kk} Helmet`,
+               name: `${EE} Helmet`,
```

#### 697. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8730` → after: `L8794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8794) · [Before (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8730)

```diff
-               name: `${kk} Chestplate`,
+               name: `${EE} Chestplate`,
```

#### 698. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8734` → after: `L8798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8798) · [Before (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8734)

```diff
-               name: `${kk} Gauntlets`,
+               name: `${EE} Gauntlets`,
```

#### 699. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8738` → after: `L8802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8802) · [Before (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8738)

```diff
-               name: `${kk} Leggings`,
+               name: `${EE} Leggings`,
```

#### 700. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8742` → after: `L8806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8806) · [Before (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8742)

```diff
-               name: `${kk} Boots`,
+               name: `${EE} Boots`,
```

#### 701. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8750` → after: `L8814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8814) · [Before (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8750)

```diff
-           [Uk.g.COMMON]: new Nk({
+           [DE.h.COMMON]: new dE({
```

#### 702. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8779` → after: `L8843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8843) · [Before (L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8779)

```diff
-           [Uk.g.UNCOMMON]: new Nk({
+           [DE.h.UNCOMMON]: new dE({
```

#### 703. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8808` → after: `L8872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8872) · [Before (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8808)

```diff
-           [Uk.g.RARE]: new Nk({
+           [DE.h.RARE]: new dE({
```

#### 704. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8837` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8901) · [Before (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8837)

```diff
-           [Uk.g.EPIC]: new Nk({
+           [DE.h.EPIC]: new dE({
```

#### 705. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8874` → after: `L8938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8938) · [Before (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8874)

```diff
-           [Uk.g.LEGENDARY]: new Nk({
+           [DE.h.LEGENDARY]: new dE({
```

#### 706. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9000` → after: `L9064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9064) · [Before (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9000)

```diff
-               Rk = new Ck.l(`${kk}|lootChestIds`),
+               mE = new qE.j(`${EE}|lootChestIds`),
```

#### 707. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9004` → after: `L9068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9068) · [Before (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9004)

```diff
-               rk = this.lootChestInventoryDistribution.sample(new Ck.l(`${kk}|lootChest`), jk);
+               uE = this.lootChestInventoryDistribution.sample(new qE.j(`${EE}|lootChest`), XE);
```

#### 708. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9008` → after: `L9072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9072) · [Before (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9008)

```diff
-                   chestStr: (0, Uk.v)(rk),
+                   chestStr: (0, DE.D)(uE),
```

#### 709. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9018` → after: `L9082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9082) · [Before (L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9018)

```diff
-             this.seed = void 0, this.zA = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
+             this.seed = void 0, this.hI = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
```

#### 710. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9021` → after: `L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9085) · [Before (L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9021)

```diff
-               zA: jk,
+               hI: XE,
```

#### 711. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9027` → after: `L9091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9091) · [Before (L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9027)

```diff
-             QR.BLOCK_ID_MAPPINGS || (QR.BLOCK_ID_MAPPINGS = new Sk(rk)), tk || (tk = new Ek(wk)), this.seed = Rk, this.zA = jk, this.invisibleSolidBlockId = rk["Invisible Solid"].id, this.emptySpawnerBlockId = rk["Empty Spawner Block"].id, this.chestToLootChestBlockId = new yk.d( … [truncated]
+             Pm.BLOCK_ID_MAPPINGS || (Pm.BLOCK_ID_MAPPINGS = new gE(uE)), YE || (YE = new zE(lE)), this.seed = mE, this.hI = XE, this.invisibleSolidBlockId = uE["Invisible Solid"].id, this.emptySpawnerBlockId = uE["Empty Spawner Block"].id, this.chestToLootChestBlockId = new hE.d( … [truncated]
```

#### 712. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9034` → after: `L9098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9098) · [Before (L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9034)

```diff
-             for (const Yk of Qk.r) Uk[Yk] = rk[`${Yk} Spawner Block`].id;
+             for (const OE of pE.p) qE[OE] = uE[`${OE} Spawner Block`].id;
```

#### 713. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9049` → after: `L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9113) · [Before (L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9049)

```diff
-                   ck = new Yk.b(`prefab|${kk}|${wk}`, Tk.minDistanceBetweenPrefabs, !1, !0, Rk, rk, jk, null, !0)
+                   DE = new OE.b(`prefab|${EE}|${lE}`, UE.minDistanceBetweenPrefabs, !1, !0, mE, uE, XE, null, !0)
```

#### 714. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9063` → after: `L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9127) · [Before (L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9063)

```diff
-             return new Ck.l(`${kk}|${Rk}|${this.seed}|prefabGenerator`)
+             return new qE.j(`${EE}|${mE}|${this.seed}|prefabGenerator`)
```

#### 715. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9092` → after: `L9156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9156) · [Before (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9092)

```diff
-               yk = this.zA >> 1,
+               qE = this.hI >> 1,
```

#### 716. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9094` → after: `L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9158) · [Before (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9094)

```diff
-               Ck = kk + this.zA + this.prefabRadius,
+               IE = EE + this.hI + this.prefabRadius,
```

#### 717. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9096` → after: `L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9160) · [Before (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9096)

```diff
-               Gk = Rk + this.zA + this.prefabRadius;
+               LE = mE + this.hI + this.prefabRadius;
```

#### 718. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9104` → after: `L9168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9168) · [Before (L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9104)

```diff
-                 if (Dk === Qk.n.SURFACE && Bk === Qk.k.VERY_HIGH && !Tk.regionMayHaveVeryHighSurfacePrefabs(Uk, Ek, Ck, Gk)) continue;
+                 if (eE === pE.o.SURFACE && PE === pE.l.VERY_HIGH && !UE.regionMayHaveVeryHighSurfacePrefabs(CE, cE, IE, LE)) continue;
```

#### 719. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9110` → after: `L9174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9174) · [Before (L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9110)

```diff
-                   const yk = rk.getOrGenerate(Rk, Tk)[0].biome,
+                   const qE = uE.biome(mE, UE),
```

#### 720. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9114` → after: `L9178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9178) · [Before (L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9114)

```diff
-                   if (Dk === Qk.n.SURFACE && !yk.canPlaceSurfacePrefab(Rk, Tk)) continue;
+                   if (eE === pE.o.SURFACE && !qE.canPlaceSurfacePrefab(mE, UE)) continue;
```

#### 721. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9133` → after: `L9197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9197) · [Before (L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9133)

```diff
-                       console.error(`Invalid prefab rotation: ${Ik}`)
+                       console.error(`Invalid prefab rotation: ${oE}`)
```

#### 722. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9150` → after: `L9214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9214) · [Before (L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9150)

```diff
-                   if (Dk === Qk.n.SURFACE && null !== yk.maxSurfacePrefabRelief) {
+                   if (eE === pE.o.SURFACE && null !== qE.maxSurfacePrefabRelief) {
```

#### 723. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9157` → after: `L9221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9221) · [Before (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9157)

```diff
-                   const zk = new Ak.d;
+                   const SE = new jE.c;
```

#### 724. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9165` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9229) · [Before (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9165)

```diff
-                   const Fk = new Ak.d;
+                   const iE = new jE.c;
```

#### 725. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9196` → after: `L9260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9260) · [Before (L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9196)

```diff
-                 const rk = Yk.getOrGenerate(kk + Uk, Rk + jk, Qk.d.GroundHeight);
+                 const uE = OE.getOrGenerate(EE + CE, mE + XE, pE.g.GroundHeight);
```

#### 726. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9217-L9218` → after: `L9281-L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9281-L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9281-L9282) · [Before (L9217-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9217-L9218)

```diff
-                 XR: kk,
-                 xR: jk
+                 mX: EE,
+                 XX: XE
```

#### 727. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9231` → after: `L9295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9295) · [Before (L9231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9231)

```diff
-                   if (jk.getOrGenerate(yk, kk, Qk.d.WaterHeight) !== wk.p) return {
+                   if (XE.getOrGenerate(DE, EE, pE.g.WaterHeight) !== lE.q) return {
```

#### 728. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9235-L9236` → after: `L9299-L9300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9299-L9300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9299-L9300) · [Before (L9235-L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9235-L9236)

```diff
-                   const Rk = jk.getOrGenerate(yk, kk, Qk.d.GroundHeight);
-                   if (ck.d.isInCave(yk, Rk, kk, rk)) return {
+                   const mE = XE.getOrGenerate(DE, EE, pE.g.GroundHeight);
+                   if (oE.isInCave(DE, mE, EE, uE)) return {
```

#### 729. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9240` → after: `L9304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9304) · [Before (L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9240)

```diff
-                   if (ak.b.isNearFixedPointPrefab(yk, kk, Yk)) return {
+                   if (FE.c.isNearFixedPointPrefab(DE, EE, OE)) return {
```

#### 730. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9287-L9288` → after: `L9351-L9352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9351-L9352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9351-L9352) · [Before (L9287-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9287-L9288)

```diff
-             if (Tk === this.emptySpawnerBlockId && (Tk = null !== (ck = rk.spawnerBlockLocationToBlockId.get(kk, Rk, jk)) && void 0 !== ck ? ck : this.defaultSpawnerBlockId), Tk < 0) return Tk;
-             if (Tk = null !== (Qk = null === (wk = rk.blockIdMapping) || void 0 === wk ? void 0 : wk[Tk]) && void 0 !== Qk ? Qk : Tk, void 0 !== this.chestToLootChestBlockId.reverseGet(Tk)) {
+             if (UE === this.emptySpawnerBlockId && (UE = null !== (DE = uE.spawnerBlockLocationToBlockId.get(EE, mE, XE)) && void 0 !== DE ? DE : this.defaultSpawnerBlockId), UE < 0) return UE;
+             if (UE = null !== (pE = null === (lE = uE.blockIdMapping) || void 0 === lE ? void 0 : lE[UE]) && void 0 !== pE ? pE : UE, void 0 !== this.chestToLootChestBlockId.reverseGet(UE)) {
```

#### 731. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9290` → after: `L9354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9354) · [Before (L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9290)

```diff
-               const Qk = null !== (yk = rk.chestLocationToQuality.get(kk, Rk, jk)) && void 0 !== yk ? yk : QR.DEFAULT_CHEST_QUALITY,
+               const pE = null !== (qE = uE.chestLocationToQuality.get(EE, mE, XE)) && void 0 !== qE ? qE : Pm.DEFAULT_CHEST_QUALITY,
```

#### 732. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9317` → after: `L9381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9381) · [Before (L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9317)

```diff
-             } = kk, Qk = nk()(new Int32Array(jk * rk * Yk), [jk, rk, Yk]), wk = new Ak.d;
+             } = EE, pE = xE()(new Int32Array(XE * uE * OE), [XE, uE, OE]), lE = new jE.c;
```

#### 733. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9319` → after: `L9383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9383) · [Before (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9319)

```diff
-             const ck = new Ak.d;
+             const qE = new jE.c;
```

#### 734. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9321-L9325` → after: `L9385-L9389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9385-L9389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9385-L9389) · [Before (L9321-L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9321-L9325)

```diff
-             for (let yk = 0; yk < jk; yk += Uk.u)
-               for (let Rk = 0; Rk < rk; Rk += Uk.u)
-                 for (let Ak = 0; Ak < Yk; Ak += Uk.u) {
-                   const Ck = nk()(new Uint16Array(Uk.u * Uk.u * Uk.u), [Uk.u, Uk.u, Uk.u]),
-                     Ek = kk.schematic.getRLEChunk((0, Uk.H)(yk), (0, Uk.H)(Rk), (0, Uk.H)(Ak));
+             for (let CE = 0; CE < XE; CE += DE.A)
+               for (let mE = 0; mE < uE; mE += DE.A)
+                 for (let IE = 0; IE < OE; IE += DE.A) {
+                   const cE = xE()(new Uint16Array(DE.A * DE.A * DE.A), [DE.A, DE.A, DE.A]),
+                     LE = EE.schematic.getRLEChunk((0, DE.R)(CE), (0, DE.R)(mE), (0, DE.R)(IE));
```

#### 735. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9327-L9329` → after: `L9391-L9393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9391-L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9391-L9393) · [Before (L9327-L9329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9327-L9329)

```diff
-                   const Gk = Math.min(Uk.u, jk - yk),
-                     Lk = Math.min(Uk.u, rk - Rk),
-                     Dk = Math.min(Uk.u, Yk - Ak);
+                   const ME = Math.min(DE.A, XE - CE),
+                     eE = Math.min(DE.A, uE - mE),
+                     AE = Math.min(DE.A, OE - IE);
```

#### 736. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9338` → after: `L9402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9402) · [Before (L9338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9338)

```diff
-                         else if (this.emptySpawnerBlockId === Tk) ck.get(Uk, Ek, Gk) || console.error(`Empty spawner block found in prefab ${kk.schematic.name} at (${Uk}, ${Ek}, ${Gk}) with no mob type specified. Defaulting to "${QR.DEFAULT_MOB_TYPE}" mob type.`);
+                         else if (this.emptySpawnerBlockId === UE) qE.get(DE, LE, ME) || console.error(`Empty spawner block found in prefab ${EE.schematic.name} at (${DE}, ${LE}, ${ME}) with no mob type specified. Defaulting to "${Pm.DEFAULT_MOB_TYPE}" mob type.`);
```

#### 737. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9341` → after: `L9405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9405) · [Before (L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9341)

```diff
-                           void 0 !== Rk && (wk.get(Uk, Ek, Gk) || console.error(`Chest found in prefab ${kk.schematic.name} at (${Uk}, ${Ek}, ${Gk}) with no quality specified. Defaulting to "${QR.DEFAULT_CHEST_QUALITY}" quality.`), Tk = Rk)
+                           void 0 !== mE && (lE.get(DE, LE, ME) || console.error(`Chest found in prefab ${EE.schematic.name} at (${DE}, ${LE}, ${ME}) with no quality specified. Defaulting to "${Pm.DEFAULT_CHEST_QUALITY}" quality.`), UE = mE)
```

#### 738. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9367-L9368` → after: `L9431-L9432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9431-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9431-L9432) · [Before (L9367-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9367-L9368)

```diff
-             XR: Rk,
-             xR: Rk + jk.dimensionY - 1,
+             mX: mE,
+             XX: mE + XE.dimensionY - 1,
```

#### 739. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9378` → after: `L9442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9442) · [Before (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9378)

```diff
-           }(kk, kk.shouldSwapXZ ? jk : Rk)
+           }(EE, EE.shouldSwapXZ ? XE : mE)
```

#### 740. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9385` → after: `L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9449) · [Before (L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9385)

```diff
-           }(kk, kk.shouldSwapXZ ? Rk : jk)
+           }(EE, EE.shouldSwapXZ ? mE : XE)
```

#### 741. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9387` → after: `L9451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9451) · [Before (L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9387)

```diff
-         QR.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, QR.BLOCK_ID_MAPPINGS = void 0, QR.DEFAULT_MOB_TYPE = "Draugr Zombie", QR.DEFAULT_CHEST_QUALITY = Uk.g.COMMON;
+         Pm.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, Pm.BLOCK_ID_MAPPINGS = void 0, Pm.DEFAULT_MOB_TYPE = "Draugr Zombie", Pm.DEFAULT_CHEST_QUALITY = DE.h.COMMON;
```

#### 742. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9408` → after: `L9472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9472) · [Before (L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9408)

```diff
-             const jk = new rk.f(2 * kk + 1, [-kk, -kk]);
+             const XE = new uE.e(2 * EE + 1, [-EE, -EE]);
```

#### 743. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9417` → after: `L9481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9481) · [Before (L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9417)

```diff
-             this.zA = jk, this.seed = rk, this.blockMetadata = Qk, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
+             this.hI = XE, this.seed = uE, this.blockMetadata = pE, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
```

#### 744. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9420` → after: `L9484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9484) · [Before (L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9420)

```diff
-                 [Uk.p.Maple]: {
+                 [DE.t.Maple]: {
```

#### 745. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9428` → after: `L9492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9492) · [Before (L9428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9428)

```diff
-                 [Uk.p.Pine]: {
+                 [DE.t.Pine]: {
```

#### 746. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9438` → after: `L9502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9502) · [Before (L9438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9438)

```diff
-                 [Uk.p.Plum]: {
+                 [DE.t.Plum]: {
```

#### 747. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9446` → after: `L9510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9510) · [Before (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9446)

```diff
-                 [Uk.p.Cedar]: {
+                 [DE.t.Cedar]: {
```

#### 748. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9454` → after: `L9518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9518) · [Before (L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9454)

```diff
-                 [Uk.p.Aspen]: {
+                 [DE.t.Aspen]: {
```

#### 749. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9464` → after: `L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9528) · [Before (L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9464)

```diff
-                 [Uk.p.Jungle]: {
+                 [DE.t.Jungle]: {
```

#### 750. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9474` → after: `L9538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9538) · [Before (L9474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9474)

```diff
-                 [Uk.p.Palm]: {
+                 [DE.t.Palm]: {
```

#### 751. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9484` → after: `L9548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9548) · [Before (L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9484)

```diff
-                 [Uk.p.AutumnMaple]: {
+                 [DE.t.AutumnMaple]: {
```

#### 752. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9492` → after: `L9556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9556) · [Before (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9492)

```diff
-                 [Uk.p.Pear]: {
+                 [DE.t.Pear]: {
```

#### 753. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9502` → after: `L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9566) · [Before (L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9502)

```diff
-                 [Uk.p.Cherry]: {
+                 [DE.t.Cherry]: {
```

#### 754. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9512` → after: `L9576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9576) · [Before (L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9512)

```diff
-                 [Uk.p.Spectral]: {
+                 [DE.t.Spectral]: {
```

#### 755. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9520` → after: `L9584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9584) · [Before (L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9520)

```diff
-                 [Uk.p.Mango]: {
+                 [DE.t.Mango]: {
```

#### 756. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9530` → after: `L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9594) · [Before (L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9530)

```diff
-                 [Uk.p.AutumnAspen]: {
+                 [DE.t.AutumnAspen]: {
```

#### 757. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9540` → after: `L9604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9604) · [Before (L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9540)

```diff
-                 [Uk.p.Dead]: {
+                 [DE.t.Dead]: {
```

#### 758. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9550` → after: `L9614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9614) · [Before (L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9550)

```diff
-                 [Uk.p.FallenLog]: {
+                 [DE.t.FallenLog]: {
```

#### 759. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9560-L9561` → after: `L9624-L9625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9624-L9625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9624-L9625) · [Before (L9560-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9560-L9561)

```diff
-               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((kk => Qk[kk].id)), this.maxTreeRadius = kk.maxTreeRadius, this.zA <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
-             if (this.zA <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
+               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((EE => pE[EE].id)), this.maxTreeRadius = EE.maxTreeRadius, this.hI <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
+             if (this.hI <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
```

#### 760. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9635` → after: `L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9699) · [Before (L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9635)

```diff
-               if (kk.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${kk.radius} for canopy type "${Yk}" is larger than tree radius ${this.maxTreeRadius}`)
+               if (EE.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${EE.radius} for canopy type "${OE}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 761. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9639` → after: `L9703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9703) · [Before (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9639)

```diff
-             for (const Yk of kk.biomeSelector.rj) Yk.biome.treeMinDist && (Tk = Math.min(Tk, Yk.biome.treeMinDist), ck = Math.max(ck, Yk.biome.treeMinDist));
+             for (const OE of EE.biomeSelector.yX) OE.biome.treeMinDist && (UE = Math.min(UE, OE.biome.treeMinDist), qE = Math.max(qE, OE.biome.treeMinDist));
```

#### 762. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9648-L9649` → after: `L9712-L9713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9712-L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9712-L9713) · [Before (L9648-L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9648-L9649)

```diff
-             for (let Ek = kk - this.maxTreeRadius; Ek < kk + this.zA + this.maxTreeRadius; Ek++)
-               for (let kk = Rk - this.maxTreeRadius; kk < Rk + this.zA + this.maxTreeRadius; kk++) {
+             for (let cE = EE - this.maxTreeRadius; cE < EE + this.hI + this.maxTreeRadius; cE++)
+               for (let EE = mE - this.maxTreeRadius; EE < mE + this.hI + this.maxTreeRadius; EE++) {
```

#### 763. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9651` → after: `L9715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9715) · [Before (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9651)

```diff
-                 const Rk = rk.getOrGenerate(Ek, kk)[0].biome;
+                 const mE = uE.biome(cE, EE);
```

#### 764. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9653-L9655` → after: `L9717-L9719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9717-L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9717-L9719) · [Before (L9653-L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9653-L9655)

```diff
-                   if (Rk.getTotalTreeChance() <= 0 && console.error("Biome", Rk, "has 0 total tree chance"), jk.getOrGenerate(Ek, kk, Qk.d.WaterHeight) !== wk.p) continue;
-                   const rk = jk.getOrGenerate(Ek, kk, Qk.d.GroundHeight);
-                   if (ck.d.isInCave(Ek, rk, kk, Yk)) continue;
+                   if (mE.getTotalTreeChance() <= 0 && console.error("Biome", mE, "has 0 total tree chance"), XE.getOrGenerate(cE, EE, pE.g.WaterHeight) !== lE.q) continue;
+                   const uE = XE.getOrGenerate(cE, EE, pE.g.GroundHeight);
+                   if (oE.isInCave(cE, uE, EE, OE)) continue;
```

#### 765. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9657-L9658` → after: `L9721-L9722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9721-L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9721-L9722) · [Before (L9657-L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9657-L9658)

```diff
-                   if (ak.b.isNearFixedPointPrefab(Ek, kk, yk)) continue;
-                   const Gk = new Ck.l(`${Ek}${kk}${this.seed}treeHeight`),
+                   if (FE.c.isNearFixedPointPrefab(cE, EE, CE)) continue;
+                   const LE = new qE.j(`${cE}${EE}${this.seed}treeHeight`),
```

#### 766. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9664` → after: `L9728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9728) · [Before (L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9664)

```diff
-                   if (Lk === Uk.p.FallenLog) {
+                   if (ME === DE.t.FallenLog) {
```

#### 767. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9667` → after: `L9731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9731) · [Before (L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9667)

```diff
-                       if (jk.getOrGenerate(0 === bk ? Ek + Rk : Ek, 0 === bk ? kk : kk + Rk, Qk.d.GroundHeight) !== rk) {
+                       if (XE.getOrGenerate(0 === AE ? cE + mE : cE, 0 === AE ? EE : EE + mE, pE.g.GroundHeight) !== uE) {
```

#### 768. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9688-L9689` → after: `L9752-L9753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9752-L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9752-L9753) · [Before (L9688-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9688-L9689)

```diff
-               Qk = null !== (jk = Yk.minHeight) && void 0 !== jk ? jk : this.minTreeHeight,
-               wk = null !== (rk = Yk.maxHeight) && void 0 !== rk ? rk : this.maxTreeHeight;
+               pE = null !== (XE = OE.minHeight) && void 0 !== XE ? XE : this.minTreeHeight,
+               lE = null !== (uE = OE.maxHeight) && void 0 !== uE ? uE : this.maxTreeHeight;
```

#### 769. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9704-L9705` → after: `L9768-L9769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9768-L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9768-L9769) · [Before (L9704-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9704-L9705)

```diff
-               const Yk = new Ck.l(`${Qk.treeX}|${Qk.treeZ}|${Qk.trunkBase}|tree`);
-               if (Qk.treeType === Uk.p.Dead || Qk.treeType === Uk.p.FallenLog) {
+               const OE = new qE.j(`${pE.treeX}|${pE.treeZ}|${pE.trunkBase}|tree`);
+               if (pE.treeType === DE.t.Dead || pE.treeType === DE.t.FallenLog) {
```

#### 770. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9722` → after: `L9786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9786) · [Before (L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9722)

```diff
-                 Yk >= Rk && Yk < Rk + this.zA && Qk >= jk && Qk < jk + this.zA && Tk >= rk && Tk < rk + this.zA && kk.set(Yk - Rk, Qk - jk, Tk - rk, wk)
+                 OE >= mE && OE < mE + this.hI && pE >= XE && pE < XE + this.hI && UE >= uE && UE < uE + this.hI && EE.set(OE - mE, pE - XE, UE - uE, lE)
```

#### 771. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9724` → after: `L9788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9788) · [Before (L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9724)

```diff
-             if (Yk.treeType === Uk.p.FallenLog) {
+             if (OE.treeType === DE.t.FallenLog) {
```

#### 772. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9726` → after: `L9790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9790) · [Before (L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9726)

```diff
-               for (let kk = -1; kk < Ak - 1; kk++) Ck(0 === Yk.vineDir ? Tk + kk : Tk, yk, 0 === Yk.vineDir ? ck : ck + kk);
+               for (let EE = -1; EE < IE - 1; EE++) cE(0 === OE.vineDir ? UE + EE : UE, CE, 0 === OE.vineDir ? qE : qE + EE);
```

#### 773. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9751` → after: `L9815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9815) · [Before (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9751)

```diff
-               Lk = Math.min(Ek, jk + this.zA - 1);
+               eE = Math.min(LE, XE + this.hI - 1);
```

#### 774. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9754` → after: `L9818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9818) · [Before (L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9754)

```diff
-               bk = Math.min(wk + Ak.radius, Rk + this.zA - 1);
+               PE = Math.min(lE + IE.radius, mE + this.hI - 1);
```

#### 775. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9757` → after: `L9821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9821) · [Before (L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9757)

```diff
-               Ik = Math.min(Tk + Ak.radius, rk + this.zA - 1);
+               JE = Math.min(UE + IE.radius, uE + this.hI - 1);
```

#### 776. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9832` → after: `L9896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9896) · [Before (L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9832)

```diff
-               if (Lk !== GR.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Lk}`);
+               if (eE !== zm.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${eE}`);
```

#### 777. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9839-L9841` → after: `L9903-L9905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9903-L9905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9903-L9905) · [Before (L9839-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9839-L9841)

```diff
-             const wk = Rk + this.zA,
-               Tk = jk + this.zA,
-               ck = rk + this.zA,
+             const lE = mE + this.hI,
+               UE = XE + this.hI,
+               DE = uE + this.hI,
```

#### 778. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9867` → after: `L9931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9931) · [Before (L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9867)

```diff
-             const Rk = this.zA >> 1,
+             const mE = this.hI >> 1,
```

#### 779. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9893` → after: `L9956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9956) · [Before (L9893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9893)

```diff
-             this.biomeSelector = kk, this.noWaterHeightmapGenerator = Rk, this.hydrology = jk, this.lakeRadiusNoiseModifier = Qk, this.seed = wk, this.needOutsideWaterDist = ck, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
+             this.biomeSelector = EE, this.noWaterHeightmapGenerator = mE, this.hydrology = XE, this.lakeRadiusNoiseModifier = pE, this.seed = lE, this.needOutsideWaterDist = DE, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 780. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9903` → after: `L9966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9966) · [Before (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9903)

```diff
-               if ((0, rk.O)(Ak, kk, Rk) > Qk) continue;
+               if ((0, uE.K)(IE, EE, mE) > pE) continue;
```

#### 781. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9907` → after: `L9970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9970) · [Before (L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9907)

```diff
-               const Yk = (0, rk.N)(jk.origin, kk, Rk),
+               const OE = (0, uE.H)(XE.origin, EE, mE),
```

#### 782. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9924` → after: `L9987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9987) · [Before (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9924)

```diff
-             if (!(0, Uk.B)(Rk)) return Rk.lake;
+             if (!(0, DE.H)(mE)) return mE.lake;
```

#### 783. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9937` → after: `L10000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10000) · [Before (L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9937)

```diff
-             } = this, Qk = new Ck.l(`${kk[0]}|${kk[1]}${this.seed}oasisLake`), wk = this.hydrology.getHydrologyWaterGenInfo(kk[0], kk[1]), Tk = Math.floor(wk.distFromWater - wk.waterRadius - Yk);
+             } = this, pE = new qE.j(`${EE[0]}|${EE[1]}${this.seed}oasisLake`), lE = this.hydrology.getHydrologyWaterGenInfo(EE[0], EE[1]), UE = Math.floor(lE.distFromWater - lE.waterRadius - OE);
```

#### 784. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9957` → after: `L10020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10020) · [Before (L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9957)

```diff
-             this.biomeSelector = kk, this.noWaterHeightmapGenerator = Rk, this.needOutsideWaterBodyDist = wk, this.NR = ck, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+             this.biomeSelector = EE, this.noWaterHeightmapGenerator = mE, this.needOutsideWaterBodyDist = lE, this.OX = DE, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
```

#### 785. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9971` → after: `L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10034) · [Before (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9971)

```diff
-             this.cellCenterMaxOffset = this.gridSize / 2 - yk, this.seed = jk, this.lakeRadiusNoiseModifier = new rk.j([{
+             this.cellCenterMaxOffset = this.gridSize / 2 - qE, this.seed = XE, this.lakeRadiusNoiseModifier = new uE.i([{
```

#### 786. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9977` → after: `L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10040) · [Before (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9977)

```diff
-             }], `${jk}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, rk.D)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new IR(kk, Rk, this, this.lakeRadiusNoiseModifier, jk, Yk, wk, Tk)
+             }], `${XE}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, uE.E)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new sm(EE, mE, this, this.lakeRadiusNoiseModifier, XE, OE, lE, UE)
```

#### 787. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9981` → after: `L10044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10044) · [Before (L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9981)

```diff
-             if (!this.NR) return nR(this.needOutsideWaterBodyDist);
+             if (!this.OX) return gm(this.needOutsideWaterBodyDist);
```

#### 788. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9985` → after: `L10048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10048) · [Before (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9985)

```diff
-             return null === Yk || qR(rk) <= qR(Yk) ? rk : Yk
+             return null === OE || Km(uE) <= Km(OE) ? uE : OE
```

#### 789. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10011` → after: `L10074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10074) · [Before (L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10011)

```diff
-                 MT: kk,
+                 YD: EE,
```

#### 790. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10014` → after: `L10077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10077) · [Before (L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10014)

```diff
-               } = (0, rk.z)(jk, Yk.origin, Yk.downhill.origin);
+               } = (0, uE.A)(XE, OE.origin, OE.downhill.origin);
```

#### 791. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10026` → after: `L10089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10089) · [Before (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10026)

```diff
-                 MT: kk,
+                 YD: EE,
```

#### 792. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10029` → after: `L10092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10092) · [Before (L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10029)

```diff
-               } = (0, rk.z)(jk, Ck.origin, Yk.origin), Gk = Math.floor(kk);
+               } = (0, uE.A)(XE, cE.origin, OE.origin), ME = Math.floor(EE);
```

#### 793. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10050` → after: `L10113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10113) · [Before (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10050)

```diff
-                 wk *= Qk.lakeRadius / this.lakeSettings.maxRadius, Ck = Qk.lakeRadius - wk, jk = (0, rk.N)(Yk.origin, kk, Rk) - Ck
+                 lE *= pE.lakeRadius / this.lakeSettings.maxRadius, cE = pE.lakeRadius - lE, XE = (0, uE.H)(OE.origin, EE, mE) - cE
```

#### 794. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10064` → after: `L10127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10127) · [Before (L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10064)

```diff
-                 const jk = (0, rk.N)(Yk.origin, kk, Rk),
+                 const XE = (0, uE.H)(OE.origin, EE, mE),
```

#### 795. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10091` → after: `L10154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10154) · [Before (L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10091)

```diff
-             if (!(0, Uk.B)(jk)) return this.lastReadInfo.cellX = kk, this.lastReadInfo.cellZ = Rk, this.lastReadInfo.info = jk, jk;
+             if (!(0, DE.H)(XE)) return this.lastReadInfo.cellX = EE, this.lastReadInfo.cellZ = mE, this.lastReadInfo.info = XE, XE;
```

#### 796. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10155` → after: `L10218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10218) · [Before (L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10155)

```diff
-             return -1 !== Yk ? rk : null
+             return -1 !== OE ? uE : null
```

#### 797. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10160` → after: `L10223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10223) · [Before (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10160)

```diff
-               Yk = new Ck.l(`${kk}${Rk}${this.seed}riverCell`);
+               OE = new qE.j(`${EE}${mE}${this.seed}riverCell`);
```

#### 798. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10200-L10203` → after: `L10263-L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10263-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10263-L10266) · [Before (L10200-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10200-L10203)

```diff
-           Aj: 40,
-           XR: -85,
-           xR: -85,
-           Cj: .5
+           iX: 40,
+           mX: -85,
+           XX: -85,
+           sX: .5
```

#### 799. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10207-L10210` → after: `L10270-L10273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10270-L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10270-L10273) · [Before (L10207-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10207-L10210)

```diff
-           Aj: 13,
-           XR: -100,
-           xR: -85,
-           Cj: .28
+           iX: 13,
+           mX: -100,
+           XX: -85,
+           sX: .28
```

#### 800. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10214-L10217` → after: `L10277-L10280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10277-L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10277-L10280) · [Before (L10214-L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10214-L10217)

```diff
-           Aj: 10,
-           XR: -100,
-           xR: -75,
-           Cj: .4
+           iX: 10,
+           mX: -100,
+           XX: -75,
+           sX: .4
```

#### 801. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10221-L10224` → after: `L10284-L10287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10284-L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10284-L10287) · [Before (L10221-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10221-L10224)

```diff
-           Aj: 5,
-           XR: -80,
-           xR: 15,
-           Cj: .5
+           iX: 5,
+           mX: -80,
+           XX: 15,
+           sX: .5
```

#### 802. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10228-L10231` → after: `L10291-L10294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10291-L10294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10291-L10294) · [Before (L10228-L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10228-L10231)

```diff
-           Aj: 4,
-           XR: -60,
-           xR: 40,
-           Cj: .5
+           iX: 4,
+           mX: -60,
+           XX: 40,
+           sX: .5
```

#### 803. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10235-L10236` → after: `L10298-L10299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10298-L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10298-L10299) · [Before (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10235-L10236)

```diff
-             this.seed = Rk, this.zA = jk, this.yj = void 0, this.yj = rk.map((rk => {
-               const Qk = new Yk.b("ore", rk.Aj, !1, !0, `${Rk}${rk.blockName}`, 20, jk, null, !0);
+             this.seed = mE, this.hI = XE, this.QX = void 0, this.QX = uE.map((uE => {
+               const pE = new OE.b("ore", uE.iX, !1, !0, `${mE}${uE.blockName}`, 20, XE, null, !0);
```

#### 804. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10238` → after: `L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10301) · [Before (L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10238)

```diff
-                 wT: (0, Uk.z)(rk.blockName, kk),
+                 TD: (0, DE.G)(uE.blockName, EE),
```

#### 805. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10240-L10243` → after: `L10303-L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10303-L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10303-L10306) · [Before (L10240-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10240-L10243)

```diff
-                 Aj: rk.Aj,
-                 XR: rk.XR,
-                 xR: rk.xR,
-                 Cj: rk.Cj,
+                 iX: uE.iX,
+                 mX: uE.mX,
+                 XX: uE.XX,
+                 sX: uE.sX,
```

#### 806. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10250-L10253` → after: `L10313-L10316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10313-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10313-L10316) · [Before (L10250-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10250-L10253)

```diff
-               Yk = new Ck.l(`${kk}${Rk}${this.seed}oreExists`);
-             for (const Qk of this.yj) {
-               const wk = Qk.pointGenerator.getPointsAroundPoint(kk + this.zA / 2, Rk + this.zA / 2),
-                 Tk = kk + this.zA + Qk.radius,
+               OE = new qE.j(`${EE}${mE}${this.seed}oreExists`);
+             for (const pE of this.QX) {
+               const lE = pE.pointGenerator.getPointsAroundPoint(EE + this.hI / 2, mE + this.hI / 2),
+                 UE = EE + this.hI + pE.radius,
```

#### 807. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10255` → after: `L10318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10318) · [Before (L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10255)

```diff
-                 yk = Rk + this.zA + Qk.radius,
+                 CE = mE + this.hI + pE.radius,
```

#### 808. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10259-L10260` → after: `L10322-L10323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10322-L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10322-L10323) · [Before (L10259-L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10259-L10260)

```diff
-                 const wk = new Ck.l(`${Ak[0]}${Ak[1]}${this.seed}ore`),
-                   Ek = Math.floor(wk.next() * (Qk.xR + 1 - Qk.XR)) + Qk.XR,
+                 const lE = new qE.j(`${cE[0]}${cE[1]}${this.seed}ore`),
+                   LE = Math.floor(lE.next() * (pE.XX + 1 - pE.mX)) + pE.mX,
```

#### 809. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10262` → after: `L10325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10325) · [Before (L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10262)

```diff
-                   Lk = Math.min(kk + this.zA - 1, Ak[0] + Qk.radius),
+                   eE = Math.min(EE + this.hI - 1, cE[0] + pE.radius),
```

#### 810. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10264` → after: `L10327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10327) · [Before (L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10264)

```diff
-                   bk = Math.min(Rk + this.zA - 1, Ak[1] + Qk.radius);
+                   PE = Math.min(mE + this.hI - 1, cE[1] + pE.radius);
```

#### 811. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10267` → after: `L10330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10330) · [Before (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10267)

```diff
-                     (0, rk.G)(Ak, kk, Rk) > Qk.radius || (Yk.next() >= Qk.Cj || jk.push(kk, Ek, Rk, Qk.wT))
+                     (0, uE.F)(cE, EE, mE) > pE.radius || (OE.next() >= pE.sX || XE.push(EE, LE, mE, pE.TD))
```

#### 812. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10274` → after: `L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10337) · [Before (L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10274)

```diff
-             const ck = jk + this.zA,
+             const DE = XE + this.hI,
```

#### 813. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10281` → after: `L10344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10344) · [Before (L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10281)

```diff
-               if (yk < wk.get(Ak, Ck, Qk.d.GroundHeight) - Yk) {
+               if (qE < lE.get(IE, cE, pE.g.GroundHeight) - OE) {
```

#### 814. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10288` → after: `L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10351) · [Before (L10288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10288)

```diff
-         var pR = jk(55829);
+         var Nm = XE(65337);
```

#### 815. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10298-L10299` → after: `L10361-L10362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10361-L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10361-L10362) · [Before (L10298-L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10298-L10299)

```diff
-             hR: jk,
-             kj: rk,
+             LX: XE,
+             oX: uE,
```

#### 816. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10309` → after: `L10372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10372) · [Before (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10309)

```diff
-           return jk.uR && rk.push({
+           return XE.CX && uE.push({
```

#### 817. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10311-L10312` → after: `L10374-L10375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10374-L10375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10374-L10375) · [Before (L10311-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10311-L10312)

```diff
-             wT: kk[Rk].id
-           }), jk.PR && rk.push({
+             TD: EE[mE].id
+           }), XE.IX && uE.push({
```

#### 818. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10314` → after: `L10377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10377) · [Before (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10314)

```diff
-             wT: kk[`${Rk}|meta|rot2|side`].id
+             TD: EE[`${mE}|meta|rot2|side`].id
```

#### 819. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10317` → after: `L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10380) · [Before (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10317)

```diff
-             wT: kk[`${Rk}|meta|rot4|side`].id
+             TD: EE[`${mE}|meta|rot4|side`].id
```

#### 820. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10320` → after: `L10383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10383) · [Before (L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10320)

```diff
-             wT: kk[`${Rk}|meta|rot1|side`].id
+             TD: EE[`${mE}|meta|rot1|side`].id
```

#### 821. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10323-L10324` → after: `L10386-L10387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10386-L10387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10386-L10387) · [Before (L10323-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10323-L10324)

```diff
-             wT: kk[`${Rk}|meta|rot3|side`].id
-           }), jk.mR && rk.push({
+             TD: EE[`${mE}|meta|rot3|side`].id
+           }), XE.cX && uE.push({
```

#### 822. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10326` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10389) · [Before (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10326)

```diff
-             wT: kk[`${Rk}|meta|rot1|top`].id
+             TD: EE[`${mE}|meta|rot1|top`].id
```

#### 823. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10335-L10337` → after: `L10398-L10400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10398-L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10398-L10400) · [Before (L10335-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10335-L10337)

```diff
-                 uR: !0,
-                 PR: !0,
-                 mR: !0
+                 CX: !0,
+                 IX: !0,
+                 cX: !0
```

#### 824. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10340-L10343` → after: `L10403-L10406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10403-L10406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10403-L10406) · [Before (L10340-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10340-L10343)

```diff
-               gR: .8,
-               eR: 0,
-               hR: .12,
-               kj: .25,
+               MX: .8,
+               eX: 0,
+               LX: .12,
+               oX: .25,
```

#### 825. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10349-L10351` → after: `L10412-L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10412-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10412-L10414) · [Before (L10349-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10349-L10351)

```diff
-                 uR: !0,
-                 PR: !0,
-                 mR: !1
+                 CX: !0,
+                 IX: !0,
+                 cX: !1
```

#### 826. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10354-L10356` → after: `L10417-L10419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10417-L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10417-L10419) · [Before (L10354-L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10354-L10356)

```diff
-               gR: .7,
-               eR: 2,
-               hR: .58
+               MX: .7,
+               eX: 2,
+               LX: .58
```

#### 827. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10359` → after: `L10422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10422) · [Before (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10359)

```diff
-             const jk = Rk.WR;
+             const XE = mE.AX;
```

#### 828. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10363-L10365` → after: `L10426-L10428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10426-L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10426-L10428) · [Before (L10363-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10363-L10365)

```diff
-                 uR: Rk.uR,
-                 PR: Rk.PR,
-                 mR: Rk.mR
+                 CX: mE.CX,
+                 IX: mE.IX,
+                 cX: mE.cX
```

#### 829. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10368-L10373` → after: `L10431-L10436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10431-L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10431-L10436) · [Before (L10368-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10368-L10373)

```diff
-               gR: Rk.gR,
-               eR: Rk.eR,
-               hR: Rk.hR,
-               kj: null === jk || void 0 === jk ? void 0 : jk.kj,
-               shallowClusterY: null === jk || void 0 === jk ? void 0 : jk.Rj,
-               deepClusterY: null === jk || void 0 === jk ? void 0 : jk.jj
+               MX: mE.MX,
+               eX: mE.eX,
+               LX: mE.LX,
+               oX: null === XE || void 0 === XE ? void 0 : XE.oX,
+               shallowClusterY: null === XE || void 0 === XE ? void 0 : XE.JX,
+               deepClusterY: null === XE || void 0 === XE ? void 0 : XE.TX
```

#### 830. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10392` → after: `L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10455) · [Before (L10392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10392)

```diff
-             const rk = this.heightmapVals.getOrGenerate(kk, Rk, Qk.d.GroundHeight) - this.surfaceMargin,
+             const uE = this.heightmapVals.getOrGenerate(EE, mE, pE.g.GroundHeight) - this.surfaceMargin,
```

#### 831. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10399` → after: `L10462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10462) · [Before (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10399)

```diff
-               kk - Qk.floorY + 1 < Yk || wk.push(kk === Qk.ceilingY ? Qk : {
+               EE - pE.floorY + 1 < OE || lE.push(EE === pE.ceilingY ? pE : {
```

#### 832. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10409` → after: `L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10472) · [Before (L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10409)

```diff
-             this.heightmapVals = kk, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new rk.n(new NR(Rk)), this.decoratableCavesCache = new rk.n(new vR(Rk, kk, jk, Yk))
+             this.heightmapVals = EE, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new uE.o(new dm(mE)), this.decoratableCavesCache = new uE.o(new am(mE, EE, XE, OE))
```

#### 833. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10415` → after: `L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10478) · [Before (L10415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10415)

```diff
-             return this.heightmapVals.getOrGenerate(kk, Rk, Qk.d.GroundHeight)
+             return this.heightmapVals.getOrGenerate(EE, mE, pE.g.GroundHeight)
```

#### 834. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10434` → after: `L10497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10497) · [Before (L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10434)

```diff
-             iR(kk + ck.offset[0], Rk + ck.offset[1], jk + ck.offset[2], Qk) && (ck.offset === zR ? wk = ck : Tk.push(ck))
+             EX(EE + DE.offset[0], mE + DE.offset[1], XE + DE.offset[2], pE) && (DE.offset === Fm ? lE = DE : UE.push(DE))
```

#### 835. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10436` → after: `L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10499) · [Before (L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10436)

```diff
-           return null !== wk ? wk : 0 === Tk.length ? null : Tk[Math.floor(Yk * Tk.length)]
+           return null !== lE ? lE : 0 === UE.length ? null : UE[Math.floor(OE * UE.length)]
```

#### 836. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10441` → after: `L10504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10504) · [Before (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10441)

```diff
-             this.zA = Rk, this.seed = jk, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
+             this.hI = mE, this.seed = XE, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
```

#### 837. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10447` → after: `L10510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10510) · [Before (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10447)

```diff
-               if (!Number.isInteger(Yk.clusterBoxSize) || Yk.clusterBoxSize < 2 || Yk.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Yk.seedPrefix}" has invalid clusterBoxSize (${Yk.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
+               if (!Number.isInteger(OE.clusterBoxSize) || OE.clusterBoxSize < 2 || OE.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${OE.seedPrefix}" has invalid clusterBoxSize (${OE.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
```

#### 838. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10449` → after: `L10512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10512) · [Before (L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10449)

```diff
-               kk > wk && (wk = kk), Tk += Math.max(Yk.hR, null !== (ck = Yk.kj) && void 0 !== ck ? ck : Yk.hR)
+               EE > lE && (lE = EE), UE += Math.max(OE.LX, null !== (DE = OE.oX) && void 0 !== DE ? DE : OE.LX)
```

#### 839. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10451` → after: `L10514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10514) · [Before (L10451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10451)

```diff
-             if (Tk > 1) throw new Error(`Cave decoration cluster chances sum to ${Tk} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
+             if (UE > 1) throw new Error(`Cave decoration cluster chances sum to ${UE} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
```

#### 840. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10456` → after: `L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10519) · [Before (L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10456)

```diff
-               Qk = this.zA,
+               pE = this.hI,
```

#### 841. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10473` → after: `L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10536) · [Before (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10473)

```diff
-             for (const Tk of Qk) Tk.y >= jk && Tk.y < wk && kk.set(Tk.x - Rk, Tk.y - jk, Tk.z - rk, Tk.wT)
+             for (const UE of pE) UE.y >= XE && UE.y < lE && EE.set(UE.x - mE, UE.y - XE, UE.z - uE, UE.TD)
```

#### 842. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10478` → after: `L10541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10541) · [Before (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10478)

```diff
-             const yk = new Ck.l(`${this.seed}|${kk}|${Rk}|cluster`),
+             const CE = new qE.j(`${this.seed}|${EE}|${mE}|cluster`),
```

#### 843. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10492` → after: `L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10555) · [Before (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10492)

```diff
-             if (this.scatterClusterCells(kk, Lk, Rk, bk, wk, yk, Bk), !(Bk.length < bk.eR))
+             if (this.scatterClusterCells(EE, eE, mE, PE, lE, CE, oE), !(oE.length < PE.eX))
```

#### 844. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10498` → after: `L10561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10561) · [Before (L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10498)

```diff
-               gR: ck,
+               MX: DE,
```

#### 845. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10518` → after: `L10581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10581) · [Before (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10518)

```diff
-                     wT: Bk.wT
+                     TD: oE.TD
```

#### 846. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10532` → after: `L10595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10595) · [Before (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10532)

```diff
-             this.prefabGenerator = rk, this.seed = void 0, this.zA = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
+             this.prefabGenerator = uE, this.seed = void 0, this.hI = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
```

#### 847. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10535` → after: `L10598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10598) · [Before (L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10535)

```diff
-             if (jk + this.zA <= wk.r.bedrockLevel) return {
+             if (XE + this.hI <= lE.t.bedrockLevel) return {
```

#### 848. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10538` → after: `L10601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10601) · [Before (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10538)

```diff
-             const Ik = new Ak.d,
+             const PE = new jE.c,
```

#### 849. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10542-L10544` → after: `L10605-L10607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10605-L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10605-L10607) · [Before (L10542-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10542-L10544)

```diff
-             if (lk >= jk && dk < jk + this.zA)
-               for (let rk = Rk; rk < Rk + this.zA; rk++)
-                 for (let ck = Yk; ck < Yk + this.zA; ck++) {
+             if (TE >= XE && JE < XE + this.hI)
+               for (let uE = mE; uE < mE + this.hI; uE++)
+                 for (let DE = OE; DE < OE + this.hI; DE++) {
```

#### 850. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10547-L10549` → after: `L10610-L10612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10610-L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10610-L10612) · [Before (L10547-L10549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10547-L10549)

```diff
-                     Ak = Tk.get(rk, ck, Qk.d.GroundHeight);
-                   if (Ak >= jk && Ak < jk + this.zA) {
-                     const yk = Tk.get(rk, ck, Qk.d.IsLake) === wk.i ? Uk.getDryBedBlock(rk, Ak, ck) : Uk.getTopsoilBlock(rk, Ak, ck);
+                     IE = UE.get(uE, DE, pE.g.GroundHeight);
+                   if (IE >= XE && IE < XE + this.hI) {
+                     const qE = UE.get(uE, DE, pE.g.IsLake) === lE.k ? CE.getDryBedBlock(uE, IE, DE) : CE.getTopsoilBlock(uE, IE, DE);
```

#### 851. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10553-L10555` → after: `L10616-L10618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10616-L10618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10616-L10618) · [Before (L10553-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10553-L10555)

```diff
-             if (lk + 1 >= jk && dk - 4 < jk + this.zA)
-               for (let rk = Rk; rk < Rk + this.zA; rk++)
-                 for (let wk = Yk; wk < Yk + this.zA; wk++) {
+             if (TE + 1 >= XE && JE - 4 < XE + this.hI)
+               for (let uE = mE; uE < mE + this.hI; uE++)
+                 for (let lE = OE; lE < OE + this.hI; lE++) {
```

#### 852. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10558-L10559` → after: `L10621-L10622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10621-L10622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10621-L10622) · [Before (L10558-L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10558-L10559)

```diff
-                     Uk = Tk.get(rk, wk, Qk.d.GroundHeight),
-                     Ak = Math.min(Uk, jk + this.zA);
+                     CE = UE.get(uE, lE, pE.g.GroundHeight),
+                     IE = Math.min(CE, XE + this.hI);
```

#### 853. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10567-L10568` → after: `L10630-L10631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10630-L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10630-L10631) · [Before (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10567-L10568)

```diff
-               for (let jk = Math.max(Yk - 4, 0); jk < Math.min(Yk, this.zA); jk++) kk.set(Rk, jk, Qk, this.dirtId);
-               Yk >= 0 && Yk < this.zA && kk.set(Rk, Yk, Qk, this.grassBlockId)
+               for (let XE = Math.max(OE - 4, 0); XE < Math.min(OE, this.hI); XE++) EE.set(mE, XE, pE, this.dirtId);
+               OE >= 0 && OE < this.hI && EE.set(mE, OE, pE, this.grassBlockId)
```

#### 854. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10572-L10573` → after: `L10635-L10636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10635-L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10635-L10636) · [Before (L10572-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10572-L10573)

```diff
-               for (let wk = Rk; wk < Rk + this.zA; wk++)
-                 for (let ck = Yk; ck < Yk + this.zA; ck++) {
+               for (let lE = mE; lE < mE + this.hI; lE++)
+                 for (let DE = OE; DE < OE + this.hI; DE++) {
```

#### 855. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10575-L10576` → after: `L10638-L10639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10638-L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10638-L10639) · [Before (L10575-L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10575-L10576)

```diff
-                     Uk = Tk.get(wk, ck, Qk.d.GroundHeight),
-                     Ak = Math.min(Uk - 4, jk + this.zA),
+                     CE = UE.get(lE, DE, pE.g.GroundHeight),
+                     IE = Math.min(CE - 4, XE + this.hI),
```

#### 856. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10581` → after: `L10644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10644) · [Before (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10581)

```diff
-                     kk.set(wk - Rk, rk - jk, ck - Yk, 0 !== Qk ? Qk : yk)
+                     EE.set(lE - mE, uE - XE, DE - OE, 0 !== pE ? pE : qE)
```

#### 857. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10585-L10587` → after: `L10648-L10650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10648-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10648-L10650) · [Before (L10585-L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10585-L10587)

```diff
-             if (lk - 4 >= jk && this.oreGenerator.addOresToChunk(kk, Rk, jk, Yk, 4, Tk, Gk), lk >= jk && (ck.d.addCavesToChunk(kk, Rk, jk, Yk, Tk, Ek), sR.addCaveDecorationsToChunk(kk, Rk, jk, Yk, this.zA, bk)), wk.r.bedrockLevel >= jk && wk.r.bedrockLevel < jk + this.zA)
-               for (let rk = Rk; rk < Rk + this.zA; rk++)
-                 for (let Qk = Yk; Qk < Yk + this.zA; Qk++) kk.set(rk - Rk, wk.r.bedrockLevel - jk, Qk - Yk, this.bedrockId);
+             if (TE - 4 >= XE && this.oreGenerator.addOresToChunk(EE, mE, XE, OE, 4, UE, cE), TE >= XE && (oE.addCavesToChunk(EE, mE, XE, OE, UE, IE), XX.addCaveDecorationsToChunk(EE, mE, XE, OE, this.hI, eE)), lE.t.bedrockLevel >= XE && lE.t.bedrockLevel < XE + this.hI)
+               for (let uE = mE; uE < mE + this.hI; uE++)
+                 for (let pE = OE; pE < OE + this.hI; pE++) EE.set(uE - mE, lE.t.bedrockLevel - XE, pE - OE, this.bedrockId);
```

#### 858. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10591-L10593` → after: `L10654-L10656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10654-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10654-L10656) · [Before (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10591-L10593)

```diff
-                 wk = Math.min(Rk + this.zA - 1, Qk.maxX),
-                 Tk = Math.min(jk + this.zA - 1, Qk.xR),
-                 ck = Math.min(Yk + this.zA - 1, Qk.maxZ);
+                 lE = Math.min(mE + this.hI - 1, pE.maxX),
+                 UE = Math.min(XE + this.hI - 1, pE.XX),
+                 DE = Math.min(OE + this.hI - 1, pE.maxZ);
```

#### 859. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10595` → after: `L10658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10658) · [Before (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10595)

```diff
-                 for (let wk = Math.max(jk, Qk.XR); wk <= Tk; wk++)
+                 for (let lE = Math.max(XE, pE.mX); lE <= UE; lE++)
```

#### 860. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10608-L10609` → after: `L10671-L10672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10671-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10671-L10672) · [Before (L10608-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10608-L10609)

```diff
-               for (let jk = Math.max(Qk, 0); jk < Math.min(wk, this.zA); jk++) kk.set(Rk, jk, Yk, this.spanWaterId);
-               if (wk >= 0 && wk < this.zA) {
+               for (let XE = Math.max(pE, 0); XE < Math.min(lE, this.hI); XE++) EE.set(mE, XE, OE, this.spanWaterId);
+               if (lE >= 0 && lE < this.hI) {
```

#### 861. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10615-L10620` → after: `L10678-L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10678-L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10678-L10683) · [Before (L10615-L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10615-L10620)

```diff
-             if (this.addSurfaceBlocks(kk, jk, Bk.lilyPads), Sk && lk >= jk && dk < jk + this.zA)
-               for (let ck = Rk; ck < Rk + this.zA; ck++)
-                 for (let yk = Yk; yk < Yk + this.zA; yk++) {
-                   const Uk = Tk.get(ck, yk, Qk.d.WaterHeight),
-                     Ak = Tk.get(ck, yk, Qk.d.GroundHeight);
-                   if (Uk !== wk.p && Ak >= jk && Ak < jk + this.zA)
+             if (this.addSurfaceBlocks(EE, XE, AE.lilyPads), yE && TE >= XE && JE < XE + this.hI)
+               for (let oE = mE; oE < mE + this.hI; oE++)
+                 for (let DE = OE; DE < OE + this.hI; DE++) {
+                   const CE = UE.get(oE, DE, pE.g.WaterHeight),
+                     IE = UE.get(oE, DE, pE.g.GroundHeight);
+                   if (CE !== lE.q && IE >= XE && IE < XE + this.hI)
```

#### 862. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10624` → after: `L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10687) · [Before (L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10624)

```diff
-                       if ((0, rk.O)(Qk, ck, yk) < 100) Kk === Qk[0] && pk === Qk[1] || (Kk = Qk[0], pk = Qk[1], zk = new Ck.l(`${this.seed}${Kk}${pk}`).next() < .3 ? this.chalkId : this.clayId), kk.set(ck - Rk, Ak - jk, yk - Yk, zk), Ak - 1 >= jk && kk.set(ck - Rk, Ak - 1 - jk, y … [truncated]
+                       if ((0, uE.K)(pE, oE, DE) < 100) hE === pE[0] && zE === pE[1] || (hE = pE[0], zE = pE[1], QE = new qE.j(`${this.seed}${hE}${zE}`).next() < .3 ? this.chalkId : this.clayId), EE.set(oE - mE, IE - XE, DE - OE, QE), IE - 1 >= XE && EE.set(oE - mE, IE - 1 - XE, D … [truncated]
```

#### 863. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10633-L10636` → after: `L10696-L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10696-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10696-L10699) · [Before (L10633-L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10633-L10636)

```diff
-               for (let Qk = Rk; Qk < Rk + this.zA; Qk++)
-                 for (let wk = jk; wk < jk + this.zA; wk++)
-                   for (let Tk = Yk; Tk < Yk + this.zA; Tk++) {
-                     const ck = ak.b.getBlockFromFixedPointPrefab(Qk, wk, Tk, rk);
+               for (let pE = mE; pE < mE + this.hI; pE++)
+                 for (let lE = XE; lE < XE + this.hI; lE++)
+                   for (let UE = OE; UE < OE + this.hI; UE++) {
+                     const DE = FE.c.getBlockFromFixedPointPrefab(pE, lE, UE, uE);
```

#### 864. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10657` → after: `L10720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10720) · [Before (L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10657)

```diff
-               Yk >= 0 && Yk < this.zA && kk.set(jk[rk], Yk, jk[rk + 2], jk[rk + 3])
+               OE >= 0 && OE < this.hI && EE.set(XE[uE], OE, XE[uE + 2], XE[uE + 3])
```

#### 865. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10671` → after: `L10734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10734) · [Before (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10671)

```diff
-             this.zA = kk, this.biomeSelector = Rk, this.seed = jk, this.random = new Ck.l(""), this.lilyPadId = void 0, this.lilyPadId = rk["Lily Pad"].id
+             this.hI = EE, this.biomeSelector = mE, this.seed = XE, this.random = new qE.j(""), this.lilyPadId = void 0, this.lilyPadId = uE["Lily Pad"].id
```

#### 866. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10681-L10682` → after: `L10744-L10745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10744-L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10744-L10745) · [Before (L10681-L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10681-L10682)

```diff
-             for (let Dk = kk; Dk < kk + this.zA; Dk++)
-               for (let bk = Rk; bk < Rk + this.zA; bk++) {
+             for (let eE = EE; eE < EE + this.hI; eE++)
+               for (let AE = mE; AE < mE + this.hI; AE++) {
```

#### 867. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10684-L10685` → after: `L10747-L10748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10747-L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10747-L10748) · [Before (L10684-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10684-L10685)

```diff
-                   Ik = jk.getOrGenerate(Dk, bk, Qk.d.GroundHeight),
-                   dk = jk.getOrGenerate(Dk, bk, Qk.d.WaterHeight);
+                   JE = XE.getOrGenerate(eE, AE, pE.g.GroundHeight),
+                   TE = XE.getOrGenerate(eE, AE, pE.g.WaterHeight);
```

#### 868. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10689-L10690` → after: `L10752-L10753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10752-L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10752-L10753) · [Before (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10689-L10690)

```diff
-                 if (dk !== wk.p) {
-                   Lk = !0, Ik < dk && yk.push(lk, Sk, Ik + 1, dk, Bk.topwaterBlockType), Bk.hasScatteredLakes && 1 === jk.getOrGenerate(Dk, bk, Qk.d.IsLake) && (this.random.reseed(`${Dk}|${bk}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(Dk, bk, jk) && Ak … [truncated]
+                 if (TE !== lE.q) {
+                   ME = !0, JE < TE && DE.push(yE, bE, JE + 1, TE, PE.topwaterBlockType), PE.hasScatteredLakes && 1 === XE.getOrGenerate(eE, AE, pE.g.IsLake) && (this.random.reseed(`${eE}|${AE}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(eE, AE, XE) && CE … [truncated]
```

#### 869. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10694-L10695` → after: `L10757-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10757-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10757-L10758) · [Before (L10694-L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10694-L10695)

```diff
-                 if (Bk.hasScatteredLakes && this.isBesideLake(Dk, bk, jk) && (this.random.reseed(`${Dk}|${bk}|${this.seed}oasisShore`), this.random.next() < .85 && (Uk.push(lk, Ik, Sk), qk = this.biomeSelector.baseBiome.floraGenerator)), !ck.d.isInCave(Dk, Ik, bk, rk) && !ak.b.is … [truncated]
-                   for (let jk = Ik + 1; jk <= Ik + Bk.maxFloraHeight; jk += this.zA) Ck.startY = jk, qk.addBiomeFloraToColumn(Ck, kk, Rk, Dk, jk, bk, Ik)
+                 if (PE.hasScatteredLakes && this.isBesideLake(eE, AE, XE) && (this.random.reseed(`${eE}|${AE}|${this.seed}oasisShore`), this.random.next() < .85 && (qE.push(yE, JE, bE), HE = this.biomeSelector.baseBiome.floraGenerator)), !oE.isInCave(eE, JE, AE, uE) && !FE.c.isWi … [truncated]
+                   for (let XE = JE + 1; XE <= JE + PE.maxFloraHeight; XE += this.hI) IE.startY = XE, HE.addBiomeFloraToColumn(IE, EE, mE, eE, XE, AE, JE)
```

#### 870. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10708` → after: `L10771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10771) · [Before (L10708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10708)

```diff
-             return jk.getOrGenerate(kk + 1, Rk, Qk.d.WaterHeight) !== wk.p && jk.getOrGenerate(kk - 1, Rk, Qk.d.WaterHeight) !== wk.p && jk.getOrGenerate(kk, Rk + 1, Qk.d.WaterHeight) !== wk.p && jk.getOrGenerate(kk, Rk - 1, Qk.d.WaterHeight) !== wk.p
+             return XE.getOrGenerate(EE + 1, mE, pE.g.WaterHeight) !== lE.q && XE.getOrGenerate(EE - 1, mE, pE.g.WaterHeight) !== lE.q && XE.getOrGenerate(EE, mE + 1, pE.g.WaterHeight) !== lE.q && XE.getOrGenerate(EE, mE - 1, pE.g.WaterHeight) !== lE.q
```

#### 871. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10714` → after: `L10777-L11072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10777-L11072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10777-L11072) · [Before (L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10714)

```diff
-             return jk.getOrGenerate(kk, Rk, Qk.d.WaterHeight) !== wk.p && 1 === jk.getOrGenerate(kk, Rk, Qk.d.IsLake)
+             return XE.getOrGenerate(EE, mE, pE.g.WaterHeight) !== lE.q && 1 === XE.getOrGenerate(EE, mE, pE.g.IsLake)
+           }
+         }
+         var UX = XE(65232);
+         class DX {
+           constructor(EE) {
+             this.closest = EE
+           }
+           biome(EE, mE) {
+             return this.closest.getOrGenerate(EE, mE)[0].biome
+           }
+           biomeId(EE, mE) {
+             return this.closest.getOrGenerate(EE, mE)[0].biomeId
+           }
+           stoneTypeId(EE, mE) {
+             return this.closest.getOrGenerate(EE, mE)[0].biomeModifiers.stoneTypeId
+ ... (280 more added lines; see GitHub link above)
```

#### 872. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10722` → after: `L11079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11079) · [Before (L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10722)

```diff
-             if (this.zA = kk, this.hashChunkContents = Ak, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             if (this.hI = EE, this.hashChunkContents = CE, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
```

#### 873. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10726-L10727` → after: `L11083-L11084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11083-L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11083-L11084) · [Before (L10726-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10726-L10727)

```diff
-             this.chunkColumnInfos = eR.partition(), this.caveGenerator = new ck.d(Yk, kk, Rk, null !== (Ek = null === yk || void 0 === yk ? void 0 : yk.vR.iR) && void 0 !== Ek ? Ek : "Lava");
-             const dk = new aR(Rk, Yk, kk, null !== (Gk = null === yk || void 0 === yk ? void 0 : yk.yj) && void 0 !== Gk ? Gk : [...KR, ...null !== (Lk = null === Uk || void 0 === Uk ? void 0 : Uk.bj) && void 0 !== Lk ? Lk : []]),
+             this.chunkColumnInfos = bX.partition(), this.caveGenerator = new oE(OE, EE, mE, null !== (ME = null === DE || void 0 === DE ? void 0 : DE.pX.UX) && void 0 !== ME ? ME : "Lava");
+             const bE = new xm(mE, OE, EE, null !== (eE = null === DE || void 0 === DE ? void 0 : DE.QX) && void 0 !== eE ? eE : [...Wm, ...null !== (AE = null === qE || void 0 === qE ? void 0 : qE.gX) && void 0 !== AE ? AE : []]),
```

#### 874. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10729` → after: `L11086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11086) · [Before (L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10729)

```diff
-                 zA: kk,
+                 hI: EE,
```

#### 875. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10737-L10740` → after: `L11094-L11097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11094-L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11094-L11097) · [Before (L10737-L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10737-L10740)

```diff
-               Sk = null !== (Dk = null === yk || void 0 === yk ? void 0 : yk.rj) && void 0 !== Dk ? Dk : null,
-               qk = null !== (bk = null === Uk || void 0 === Uk ? void 0 : Uk.buildBiomes) && void 0 !== bk ? bk : null,
-               nk = null !== Sk ? (0, pR.f)(Sk, lk) : null !== qk ? this.buildTerrainBiomes(qk, lk) : (0, pR.g)(lk);
-             this.biomeSelector = new pR.d(this, dk, Yk, kk, Rk, nk), this.treeGenerator = new LR(this, this.biomeSelector, kk, Yk, Rk), this.fixedPointPrefabTracker = new ak.b(Tk, kk), this.prefabGenerator = new QR({
+               hE = null !== (PE = null === DE || void 0 === DE ? void 0 : DE.yX) && void 0 !== PE ? PE : null,
+               jE = null !== (JE = null === qE || void 0 === qE ? void 0 : qE.buildBiomes) && void 0 !== JE ? JE : null,
+               zE = null !== hE ? (0, Nm.f)(hE, HE) : null !== jE ? this.buildTerrainBiomes(jE, HE) : (0, Nm.i)(HE);
+             this.biomeSelector = new Nm.b(this, bE, OE, EE, mE, zE), this.treeGenerator = new Qm(this, this.biomeSelector, EE, OE, mE), this.fixedPointPrefabTracker = new FE.c(UE, EE), this.prefabGenerator = new Pm({
```

#### 876. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10742` → after: `L11099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11099) · [Before (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10742)

```diff
-               zA: kk,
+               hI: EE,
```

#### 877. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10746` → after: `L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11103) · [Before (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10746)

```diff
-                 [Qk.n.SURFACE]: {
+                 [pE.o.SURFACE]: {
```

#### 878. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10748` → after: `L11105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11105) · [Before (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10748)

```diff
-                     [Qk.k.MEDIUM]: {
+                     [pE.l.MEDIUM]: {
```

#### 879. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10751` → after: `L11108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11108) · [Before (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10751)

```diff
-                     [Qk.k.HIGH]: {
+                     [pE.l.HIGH]: {
```

#### 880. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10754` → after: `L11111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11111) · [Before (L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10754)

```diff
-                     [Qk.k.VERY_HIGH]: {
+                     [pE.l.VERY_HIGH]: {
```

#### 881. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10759` → after: `L11116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11116) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10759)

```diff
-                 [Qk.n.UNDERGROUND]: {
+                 [pE.o.UNDERGROUND]: {
```

#### 882. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10761` → after: `L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11118) · [Before (L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10761)

```diff
-                     [Qk.k.MEDIUM]: {
+                     [pE.l.MEDIUM]: {
```

#### 883. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10764-L10765` → after: `L11121-L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11121-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11121-L11122) · [Before (L10764-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10764-L10765)

```diff
-                     [Qk.k.HIGH]: null,
-                     [Qk.k.VERY_HIGH]: null
+                     [pE.l.HIGH]: null,
+                     [pE.l.VERY_HIGH]: null
```

#### 884. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10770` → after: `L11127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11127) · [Before (L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10770)

```diff
-             }), this.noWaterHeightmapGenerator = new gR.h((0, gR.k)(Yk)), this.heightmapPerturb = new rk.j([{
+             }), this.noWaterHeightmapGenerator = new UX.f((0, UX.i)(OE)), this.heightmapPerturb = new uE.i([{
```

#### 885. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10779` → after: `L11136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11136) · [Before (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10779)

```diff
-             }], `${Yk}HeightmapPerturb`);
+             }], `${OE}HeightmapPerturb`);
```

#### 886. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10785` → after: `L11142-L11151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11142-L11151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11142-L11151) · [Before (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10785)

```diff
-             this.waterBodyGenerator = new SR(this.biomeSelector, this.noWaterHeightmapGenerator, Yk, kk, Kk, this.needOutsideWaterDist, wk, null === (Bk = null === yk || void 0 === yk ? void 0 : yk.NR) || void 0 === Bk || Bk), this.caveDecorationGenerator = new sR(Rk, kk, Yk, nul … [truncated]
+             this.waterBodyGenerator = new fm(this.biomeSelector, this.noWaterHeightmapGenerator, OE, EE, QE, this.needOutsideWaterDist, lE, null === (TE = null === DE || void 0 === DE ? void 0 : DE.OX) || void 0 === TE || TE), this.caveDecorationGenerator = new XX(mE, EE, OE, nul … [truncated]
+               hI: EE,
+               biomeSelector: this.biomeSelector,
+               caveGenerator: this.caveGenerator,
+               fixedPointPrefabTracker: this.fixedPointPrefabTracker,
+               closestBiomesForChunk: (EE, mE) => this.getClosestBiomesForChunk(EE, mE),
+               heightmapGenerator: (EE, mE) => new UX.b(EE, mE, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
+             };
+             const SE = (0, cE.k)((() => yX(this)), this.caveGenerator.nativeCaves);
+             this.nativeColumnTerrain = null === SE ? null : new MX(SE, this.terrainParts)
```

#### 887. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10804` → after: `L11170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11170) · [Before (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10804)

```diff
-             const jk = this.zA,
+             const XE = this.hI,
```

#### 888. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10822` → after: `L11188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11188) · [Before (L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10822)

```diff
-               if ((null !== (Yk = rk.get(Qk.key)) && void 0 !== Yk ? Yk : Qk) !== Qk) throw new Error(`A world-gen terrain built two biomes keyed "${Qk.key}"`);
+               if ((null !== (OE = uE.get(pE.key)) && void 0 !== OE ? OE : pE) !== pE) throw new Error(`A world-gen terrain built two biomes keyed "${pE.key}"`);
```

#### 889. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10832-L10833` → after: `L11198-L11199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11198-L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11198-L11199) · [Before (L10832-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10832-L10833)

```diff
-               const kk = `${Math.floor(ck.x/this.zA)}|${Math.floor(ck.z/this.zA)}`,
-                 Rk = null !== (wk = Qk.get(kk)) && void 0 !== wk ? wk : [];
+               const EE = `${Math.floor(DE.x/this.hI)}|${Math.floor(DE.z/this.hI)}`,
+                 mE = null !== (lE = pE.get(EE)) && void 0 !== lE ? lE : [];
```

#### 890. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10838-L10840` → after: `L11204-L11205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11204-L11205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11204-L11205) · [Before (L10838-L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10838-L10840)

```diff
-               const kk = Math.floor(ck[0].x / this.zA) * this.zA,
-                 Rk = Math.floor(ck[0].z / this.zA) * this.zA,
-                 jk = this.getClosestBiomesForChunk(kk, Rk),
+               const EE = Math.floor(DE[0].x / this.hI) * this.hI,
+                 mE = Math.floor(DE[0].z / this.hI) * this.hI,
```

#### 891. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10842-L10845` → after: `L11207-L11211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11207-L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11207-L11211) · [Before (L10842-L10845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10842-L10845)

```diff
-                   nearestFixedPrefabInfoForChunk: rk
-                 } = this.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(kk, Rk),
-                 Yk = this.getHeightMapVals(kk, Rk, jk, rk),
-                 Qk = this.caveGenerator.getCaveHeightmapVals(kk, Rk, Yk),
+                   mainBiomes: XE,
+                   nearestFixedPrefabInfoForChunk: uE,
+                   heightmapVals: OE,
+                   caveHeightmapVals: pE
+                 } = this.getColumnTerrain(EE, mE),
```

#### 892. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10860` → after: `L11226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11226) · [Before (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10860)

```diff
-                   HR: yk.prefab.name
+                   dm: qE.prefab.name
```

#### 893. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10884` → after: `L11250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11250) · [Before (L10884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10884)

```diff
-             const rk = this.getClosestBiomesForChunk(kk, Rk),
+             const uE = this.getColumnTerrain(EE, mE),
```

#### 894. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10887-L10890` → after: `L11254-L11257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11254-L11257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11254-L11257) · [Before (L10887-L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10887-L10890)

```diff
-                 decodedFixedPointPrefabsForChunk: Qk
-               } = this.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(kk, Rk),
-               wk = this.getHeightMapVals(kk, Rk, rk, Yk),
-               Tk = this.caveGenerator.getCaveHeightmapVals(kk, Rk, wk),
+                 decodedFixedPointPrefabsForChunk: lE,
+                 heightmapVals: UE,
+                 caveHeightmapVals: DE
+               } = uE,
```

#### 895. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10893` → after: `L11260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11260) · [Before (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10893)

```diff
-               Uk = rk.getOrGenerate(kk + Math.floor(this.zA / 2), Rk + Math.floor(this.zA / 2))[0].biome.oreGenerator.getOreBlocksForChunk(kk, Rk),
+               IE = OE.biome(EE + Math.floor(this.hI / 2), mE + Math.floor(this.hI / 2)).oreGenerator.getOreBlocksForChunk(EE, mE),
```

#### 896. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10895` → after: `L11262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11262) · [Before (L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10895)

```diff
-               Ck = this.biomeSelector.getBiomeInfoForChunkFill(kk, Rk, rk),
+               LE = uE.biomeInfos(),
```

#### 897. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10911` → after: `L11300-L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11300-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11300-L11388) · [Before (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10911)

```diff
-             return rk.u.create(this.zA, [kk, Rk], this.biomeSelector)
+             return uE.w.create(this.hI, [EE, mE], this.biomeSelector)
+           }
+         }
+       },
+       65249: (EE, mE, XE) => {
+         XE.d(mE, {
+           d: () => uE,
+           e: () => IE,
+           h: () => qE,
+           k: () => LE,
+           l: () => lE,
+           m: () => pE
+         });
+         const uE = 16;
+         let OE = null;
+ 
+ ... (73 more added lines; see GitHub link above)
```

#### 898. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10913-L10915` → after: `L11390-L11391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11390-L11391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11390-L11391) · [Before (L10913-L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10913-L10915)

```diff
-           getHeightMapVals(kk, Rk, jk, Yk) {
-             const wk = new gR.d(jk, Yk, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
-             return rk.r.create(this.zA, [kk, Rk], Qk.d.NumFields, wk)
+           chunk(EE, mE, XE) {
+             return this.backend.terrainChunk(this.registration.idNow(), EE, mE, XE)
```

#### 899. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10919` → after: `L11405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11405) · [Before (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10919)

```diff
-       55728: (kk, Rk, jk) => {
+       65238: (EE, mE, XE) => {
```

#### 900. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10921-L10923` → after: `L11407-L11409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11407-L11409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11407-L11409) · [Before (L10921-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10921-L10923)

```diff
-           b: () => ik,
-           f: () => Kk,
-           j: () => qk,
+           d: () => wE,
+           e: () => zE,
+           i: () => hE,
```

#### 901. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10925-L10927` → after: `L11411-L11412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11411-L11412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11411-L11412) · [Before (L10925-L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10925-L10927)

```diff
-           n: () => Hk,
-           r: () => Jk,
-           u: () => Fk,
+           o: () => RE,
+           s: () => WE,
```

#### 902. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10929-L10930` → after: `L11414-L11417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11414-L11417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11414-L11417) · [Before (L10929-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10929-L10930)

```diff
-           z: () => Ik,
-           D: () => Sk,
+           y: () => yE,
+           A: () => TE,
+           E: () => HE,
+           F: () => AE,
```

#### 903. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10932-L10934` → after: `L11419-L11420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11419-L11420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11419-L11420) · [Before (L10932-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10932-L10934)

```diff
-           J: () => lk,
-           N: () => Bk,
-           O: () => bk
+           H: () => JE,
+           K: () => oE
```

#### 904. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10936` → after: `L11422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11422) · [Before (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10936)

```diff
-         var rk = jk(45363),
+         var uE = XE(65206),
```

#### 905. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10949` → after: `L11435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11435) · [Before (L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10949)

```diff
-             const Rk = "function" == typeof kk ? kk : function(kk) {
+             const mE = "function" == typeof EE ? EE : function(EE) {
```

#### 906. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11158` → after: `L11644-L11645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11644-L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11644-L11645) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11158)

```diff
-         var Gk = jk(55734);
+         var ME = XE(65240),
+           eE = XE(65249);
```

#### 907. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11187` → after: `L11674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11674) · [Before (L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11187)

```diff
-             MT: Bk(kk, Qk, wk),
+             YD: JE(EE, pE, lE),
```

#### 908. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11217-L11218` → after: `L11704-L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11704-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11704-L11705) · [Before (L11217-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11217-L11218)

```diff
-             this.customOctaves = void 0, this._simplexes = [], console.assert(void 0 !== Rk, "Seed must be defined"), this.customOctaves = kk;
-             for (let jk = 0; jk < kk.length; jk++) this._simplexes.push(new Ek(`${Rk}${jk}`))
+             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== mE, "Seed must be defined"), this.customOctaves = EE, this.seed = mE, this.native = (0, eE.h)(mE, EE), null === this.native)
+               for (let XE = 0; XE < EE.length; XE++) this._simplexes.push(new LE(`${mE}${XE}`))
```

#### 909. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11242-L11244` → after: `L11730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11730) · [Before (L11242-L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11242-L11244)

```diff
-             this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, console.assert(void 0 !== jk, "Seed must be defined"), this.customOctaves = kk, this.threshold = Rk;
-             for (let Yk = 0; Yk < kk.length; Yk++) this._simplexes.push(new Ek(`${jk}${Yk}`));
-             this.remainingAmplitudes = new Array(kk.length);
+             this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== XE, "Seed must be defined"), this.customOctaves = EE, this.threshold = mE, this.remainingAmplitudes = new Arr … [truncated]
```

#### 910. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11246` → after: `L11732-L11738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11732-L11738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11732-L11738) · [Before (L11246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11246)

```diff
-             for (let Yk = this.remainingAmplitudes.length - 1; Yk >= 0; Yk--) rk += this.customOctaves[Yk].amplitude, this.remainingAmplitudes[Yk] = rk
+             for (let OE = this.remainingAmplitudes.length - 1; OE >= 0; OE--) uE += this.customOctaves[OE].amplitude, this.remainingAmplitudes[OE] = uE;
+             if (this.native = (0, eE.h)(XE, EE, {
+                 remaining: this.remainingAmplitudes,
+                 low: mE.low,
+                 high: mE.high
+               }), null === this.native)
+               for (let OE = 0; OE < EE.length; OE++) this._simplexes.push(new LE(`${XE}${OE}`))
```

#### 911. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11251` → after: `L11744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11744) · [Before (L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11251)

```diff
-               if (jk - this.remainingAmplitudes[rk] > this.threshold.high || jk + this.remainingAmplitudes[rk] < this.threshold.low) return Gk.b;
+               if (XE - this.remainingAmplitudes[uE] > this.threshold.high || XE + this.remainingAmplitudes[uE] < this.threshold.low) return ME.c;
```

#### 912. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11263-L11265` → after: `L11756-L11757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11756-L11757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11756-L11757) · [Before (L11263-L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11263-L11265)

```diff
-             this.chunkBottomLeft = Rk, this.array = void 0;
-             const jk = kk;
-             this.array = Yk()(new Int16Array(jk * jk), [jk, jk])
+             let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(EE * EE);
+             this.chunkBottomLeft = mE, this.array = void 0, this.array = OE()(XE, [EE, EE])
```

#### 913. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11276` → after: `L11768-L11770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11768-L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11768-L11770) · [Before (L11276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11276)

```diff
-             this.chunkBottomLeft = Rk, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + kk - 1, this.chunkBottomLeft[1] + kk - 1], this.array = Yk()(new Int16Array(kk * kk * jk * rk), [kk, kk, jk, rk])
+             let pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(EE * EE * XE * uE);
+             if (this.chunkBottomLeft = mE, this.chunkTopRight = void 0, this.array = void 0, pE.length !== EE * EE * XE * uE) throw new Error(`Int16FourDArray data holds ${pE.length} values, not ${EE*EE*XE*uE}`);
+             this.chunkTopRight = [this.chunkBottomLeft[0] + EE - 1, this.chunkBottomLeft[1] + EE - 1], this.array = OE()(pE, [EE, EE, XE, uE])
```

#### 914. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11296` → after: `L11790-L11791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11790-L11791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11790-L11791) · [Before (L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11296)

```diff
-             this.chunkBottomLeft = Rk, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + kk - 1, this.chunkBottomLeft[1] + kk - 1], this.array = Yk()(new Int16Array(kk * kk * jk), [kk, kk, jk])
+             let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(EE * EE * XE);
+             this.chunkBottomLeft = mE, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + EE - 1, this.chunkBottomLeft[1] + EE - 1], this.array = OE()(uE, [EE, EE, XE])
```

#### 915. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11399` → after: `L11894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11894) · [Before (L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11399)

```diff
-             if (void 0 === rk) throw new Error(`Number not found for x=${kk}, z=${Rk}, thirdIndex=${jk}`);
+             if (void 0 === uE) throw new Error(`Number not found for x=${EE}, z=${mE}, thirdIndex=${XE}`);
```

#### 916. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11448` → after: `L11946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11946) · [Before (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11448)

```diff
-             if (void 0 === Yk) throw new Error(`Number not found for x=${kk}, z=${Rk}, thirdIndex=${jk}, fourthIndex=${rk}`);
+             if (void 0 === OE) throw new Error(`Number not found for x=${EE}, z=${mE}, thirdIndex=${XE}, fourthIndex=${uE}`);
```

#### 917. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11475-L11484` → after: `L11977-L11985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11977-L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11977-L11985) · [Before (L11475-L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11475-L11484)

```diff
-           }
-         }
-       },
-       55734: (kk, Rk, jk) => {
-         jk.d(Rk, {
-           b: () => ck,
-           f: () => wk,
-           i: () => yk,
-           l: () => Qk,
-           m: () => Tk,
+           }
+         }
+       },
+       65240: (EE, mE, XE) => {
+         XE.d(mE, {
+           c: () => DE,
+           g: () => lE,
+           k: () => qE,
+           o: () => pE,
```

#### 918. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11486` → after: `L11987-L11988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11987-L11988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11987-L11988) · [Before (L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11486)

```diff
-           r: () => rk
+           q: () => OE,
+           t: () => uE
```

#### 919. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11499` → after: `L12001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12001) · [Before (L11499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11499)

```diff
-       55743: (kk, Rk, jk) => {
+       65252: (EE, mE, XE) => {
```

#### 920. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11504-L11506` → after: `L12005-L12008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12005-L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12005-L12008) · [Before (L11504-L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11504-L11506)

```diff
-           k: () => Tk,
-           n: () => wk,
-           r: () => Qk
+           j: () => DE,
+           l: () => UE,
+           o: () => lE,
+           p: () => pE
```

#### 921. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11525` → after: `L12027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12027) · [Before (L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11525)

```diff
-       4004: (kk, Rk, jk) => {
+       3947: (EE, mE, XE) => {
```

#### 922. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11527-L11529` → after: `L12029-L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12029-L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12029-L12031) · [Before (L11527-L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11527-L11529)

```diff
-           e: () => ck,
-           i: () => Qk,
-           l: () => rk,
+           b: () => DE,
+           f: () => pE,
+           j: () => uE,
```

#### 923. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11531-L11532` → after: `L12033-L12034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12033-L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12033-L12034) · [Before (L11531-L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11531-L11532)

```diff
-           q: () => wk,
-           t: () => Yk
+           n: () => lE,
+           r: () => OE
```

#### 924. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11558` → after: `L12060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12060) · [Before (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11558)

```diff
-             if (this.distribution = void 0, kk.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(kk)}`);
+             if (this.distribution = void 0, EE.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(EE)}`);
```

#### 925. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11563` → after: `L12065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12065) · [Before (L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11563)

```diff
-               if (Rk.has(rk)) throw new Error(`Values must be unique: ${JSON.stringify(kk)}`);
+               if (mE.has(uE)) throw new Error(`Values must be unique: ${JSON.stringify(EE)}`);
```

#### 926. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11566` → after: `L12068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12068) · [Before (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11566)

```diff
-               if (Qk <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(kk)}`);
+               if (pE <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(EE)}`);
```

#### 927. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11591` → after: `L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12093) · [Before (L11591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11591)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, kk > Rk) throw new Error(`Min must be less than or equal to Max, but Min=${kk} and Max=${Rk}`);
+             if (this.offset = void 0, this.multiplier = void 0, EE > mE) throw new Error(`Min must be less than or equal to Max, but Min=${EE} and Max=${mE}`);
```

#### 928. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11601` → after: `L12103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12103) · [Before (L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11601)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new wk(kk, Rk, jk), !Number.isInteger(kk) || !Number.isInteger(Rk)) throw new Error(`Min and Max must be integers, but Min=${kk} and Max=${Rk}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new lE(EE, mE, XE), !Number.isInteger(EE) || !Number.isInteger(mE)) throw new Error(`Min and Max must be integers, but Min=${EE} and Max=${mE}`)
```

#### 929. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11617` → after: `L12119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12119) · [Before (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11617)

```diff
-       776: (kk, Rk, jk) => {
+       756: (EE, mE, XE) => {
```

#### 930. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11619` → after: `L12121-L12123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12121-L12123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12121-L12123) · [Before (L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619)

```diff
-           B: () => ck,
+           A: () => qE,
+           D: () => LE,
+           G: () => ME,
```

#### 931. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11621-L11628` → after: `L12125-L12130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12125-L12130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12125-L12130) · [Before (L11621-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11621-L11628)

```diff
-           e: () => Tk,
-           g: () => wk,
-           i: () => Yk,
-           p: () => Qk,
-           q: () => Ck,
-           u: () => yk,
-           v: () => Ek,
-           z: () => Gk
+           R: () => IE,
+           d: () => UE,
+           h: () => lE,
+           j: () => OE,
+           t: () => pE,
+           w: () => cE
```

#### 932. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11630` → after: `L12132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12132) · [Before (L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11630)

```diff
-         var rk = jk(778);
+         var uE = XE(765);
```

#### 933. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11668` → after: `L12170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12170) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668)

```diff
-       778: (kk, Rk, jk) => {
+       765: (EE, mE, XE) => {
```

#### 934. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11672` → after: `L12174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12174) · [Before (L11672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11672)

```diff
-         const rk = 893
+         const uE = 894
```

#### 935. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11674` → after: `L12176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12176) · [Before (L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11674)

```diff
-       443: kk => {
+       438: EE => {
```

#### 936. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11679` → after: `L12181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12181) · [Before (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11679)

```diff
-         Rk.keys = () => [], Rk.resolve = Rk, Rk.id = 443, kk.exports = Rk
+         mE.keys = () => [], mE.resolve = mE, mE.id = 438, EE.exports = mE
```

#### 937. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11702-L11709` → after: `L12204-L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12204-L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12204-L12210) · [Before (L11702-L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702-L11709)

```diff
-   }, jk.f = {}, jk.e = kk => Promise.all(Object.keys(jk.f).reduce(((Rk, rk) => (jk.f[rk](kk, Rk), Rk)), [])), jk.u = kk => "static/js/dgk76." + (99 === kk ? "worldgenTables" : kk) + "." + {
-     99: "227ff5bf",
-     103: "eee730a8",
-     104: "484acf04",
-     105: "360e789d",
-     106: "527b1db3",
-     107: "be24ee85",
-     108: "6b2d04e4"
+   }, XE.f = {}, XE.e = EE => Promise.all(Object.keys(XE.f).reduce(((mE, uE) => (XE.f[uE](EE, mE), mE)), [])), XE.u = EE => "static/js/6mv4m." + (95 === EE ? "worldgenTables" : EE) + "." + {
+     95: "62abb0a8",
+     99: "87a7f3f7",
+     100: "90507644",
+     101: "fdd68c32",
+     102: "2ac84676",
+     103: "247df10d"
```

#### 938. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11716` → after: `L12217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12217) · [Before (L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11716)

```diff
-   }, jk.j = 100, jk.p = "/", (() => {
+   }, XE.j = 96, XE.p = "/", (() => {
```

#### 939. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11751` → after: `L12252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12252) · [Before (L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11751)

```diff
-         100: 0
+         96: 0
```

#### 940. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11786` → after: `L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12287) · [Before (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11786)

```diff
-       jk = Rk < 0 ? this.length + Rk : Rk;
+       XE = mE < 0 ? this.length + mE : mE;
```

#### 941. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11801-L11803` → after: `L12302-L12304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12302-L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12302-L12304) · [Before (L11801-L11803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11801-L11803)

```diff
-     BC: () => fk,
-     IC: () => ik,
-     SR: () => Vk,
+     lc: () => IE,
+     Mc: () => cE,
+     BE: () => LE,
```

#### 942. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11806-L11816` → after: `L12307-L12338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12307-L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12307-L12338) · [Before (L11806-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11806-L11816)

```diff
-     Or: () => sk,
-     dC: () => uk,
-     lC: () => Pk,
-     qC: () => mk,
-     nC: () => hk,
-     KC: () => gk,
-     aC: () => ek,
-     pC: () => Wk,
-     zC: () => Ok,
-     FC: () => Mk,
-     HC: () => kR
+     Nu: () => ME,
+     ec: () => eE,
+     Ac: () => AE,
+     Pc: () => PE,
+     oc: () => oE,
+     Jc: () => JE,
+     Tc: () => TE,
+     yc: () => yE,
+     bc: () => bE,
+     Hc: () => HE,
+     hc: () => hE,
+     jc: () => jE,
+     zc: () => zE,
+     Qc: () => QE,
+     Sc: () => SE,
+     sc: () => iE,
+ ... (16 more added lines; see GitHub link above)
```

#### 943. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11823` → after: `L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12345) · [Before (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11823)

```diff
-   var yk = jk(45363),
+   var qE = XE(65206),
```

#### 944. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11982` → after: `L12354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12354) · [Before (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11982)

```diff
-       IR.AR3Y(kk, 0)
+       ym.KDX0(EE, 0)
```

#### 945. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11985` → after: `L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12357) · [Before (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11985)

```diff
-       const Rk = AR(kk, IR.mXaQ, IR.lHYg),
+       const mE = cm(EE, ym.K9qW, ym.U7If),
```

#### 946. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11987` → after: `L12359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12359) · [Before (L11987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11987)

```diff
-       IR.J0PI(this.__wbg_ptr, Rk, jk)
+       ym.Khol(this.__wbg_ptr, mE, XE)
```

#### 947. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11990` → after: `L12362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12362) · [Before (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11990)

```diff
-       return IR.c0ak(this.__wbg_ptr) >>> 0
+       return ym.n5hq(this.__wbg_ptr) >>> 0
```

#### 948. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11993` → after: `L12365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12365) · [Before (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11993)

```diff
-       const kk = IR.RxTg();
+       const EE = ym.Cagi();
```

#### 949. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11997` → after: `L12369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12369) · [Before (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11997)

```diff
-       return IR.q7Fn(this.__wbg_ptr) >>> 0
+       return ym.eYnK(this.__wbg_ptr) >>> 0
```

#### 950. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12000` → after: `L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12372) · [Before (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12000)

```diff
-       return IR.Xqst(this.__wbg_ptr) >>> 0
+       return ym.Vqzr(this.__wbg_ptr) >>> 0
```

#### 951. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12003` → after: `L12375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12375) · [Before (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003)

```diff
-       return IR.UuJI(this.__wbg_ptr) >>> 0
+       return ym.RvAM(this.__wbg_ptr) >>> 0
```

#### 952. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12014` → after: `L12386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12386) · [Before (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12014)

```diff
-       IR.mgVR(kk, 0)
+       ym.q9o4(EE, 0)
```

#### 953. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017` → after: `L12389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12389) · [Before (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017)

```diff
-       return IR.kA1Y(this.__wbg_ptr, kk) >>> 0
+       return ym.xDxy(this.__wbg_ptr, EE) >>> 0
```

#### 954. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12020` → after: `L12392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12392) · [Before (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12020)

```diff
-       return IR.nspf(this.__wbg_ptr, kk) >>> 0
+       return ym.YlIZ(this.__wbg_ptr, EE) >>> 0
```

#### 955. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12023` → after: `L12395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12395) · [Before (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12023)

```diff
-       const Rk = IR.dwtD(void 0 === (jk = kk) || null === jk ? Number.MAX_SAFE_INTEGER : kk >>> 0);
+       const mE = ym.rM3B(void 0 === (XE = EE) || null === XE ? Number.MAX_SAFE_INTEGER : EE >>> 0);
```

#### 956. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12028` → after: `L12400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12400) · [Before (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12028)

```diff
-       return IR.pUID(this.__wbg_ptr) >>> 0
+       return ym.OFUn(this.__wbg_ptr) >>> 0
```

#### 957. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12031` → after: `L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12403) · [Before (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12031)

```diff
-       return IR.T05c(this.__wbg_ptr) >>> 0
+       return ym.L94w(this.__wbg_ptr) >>> 0
```

#### 958. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12034` → after: `L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12406) · [Before (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12034)

```diff
-       return IR.bpkj(this.__wbg_ptr, kk) >>> 0
+       return ym.MnFh(this.__wbg_ptr, EE) >>> 0
```

#### 959. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12039` → after: `L12411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12411) · [Before (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12039)

```diff
-     const jk = AR(kk, IR.mXaQ, IR.lHYg),
+     const XE = cm(EE, ym.K9qW, ym.U7If),
```

#### 960. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12041` → after: `L12413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12413) · [Before (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12041)

```diff
-       Yk = IR.dJXw(jk, rk, Rk);
+       OE = ym.uVol(XE, uE, mE);
```

#### 961. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12046` → after: `L12418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12418) · [Before (L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12046)

```diff
-     IR.XSRk()
+     ym.OfKU()
```

#### 962. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12050` → after: `L12422-L12426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12422-L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12422-L12426) · [Before (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12050)

```diff
-     return IR.aypk() >>> 0
+     return ym.puHd() >>> 0
+   }
+ 
+   function AE(EE) {
+     return 0 !== ym.hLoF(EE)
```

#### 963. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12054` → after: `L12430-L12460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12430-L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12430-L12460) · [Before (L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12054)

```diff
-     return 0 !== IR.rtEq(kk)
+     return 0 !== ym.WsiF(EE)
+   }
+ 
+   function oE(EE) {
+     ym.gBNM(EE)
+   }
+ 
+   function JE() {
+     return ym.xWOZ() >>> 0
+   }
+ 
+   function TE() {
+     return ym.YkAz() >>> 0
+   }
+ 
+   function yE() {
+ ... (15 more added lines; see GitHub link above)
```

#### 964. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12058` → after: `L12464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12464) · [Before (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12058)

```diff
-     return 0 !== IR.YNuH(kk)
+     ym.AqAp(dE(EE))
```

#### 965. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12062` → after: `L12468-L12563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12468-L12563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12468-L12563) · [Before (L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12062)

```diff
-     IR.CDsj(kk)
+     const mE = qm(EE, ym.K9qW),
+       XE = bm;
+     return ym.uvVl(mE, XE) >>> 0
+   }
+ 
+   function zE(EE, mE, XE) {
+     return ym.nizM(EE, mE, XE) >>> 0
+   }
+ 
+   function QE() {
+     return ym.Uz7V() >>> 0
+   }
+ 
+   function SE(EE, mE, XE, uE, OE) {
+     return ym.D6q5(EE, mE, XE, uE, OE) >>> 0
+   }
+ ... (80 more added lines; see GitHub link above)
```

#### 966. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12065-L12066` → after: `L12566-L12567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12566-L12567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12566-L12567) · [Before (L12065-L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12065-L12066)

```diff
-   function gk() {
-     return IR.a0Fe() >>> 0
+   function wE(EE, mE, XE, uE) {
+     return ym.s1CY(EE, mE, XE, uE) >>> 0
```

#### 967. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12069-L12070` → after: `L12570-L12571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12570-L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12570-L12571) · [Before (L12069-L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12069-L12070)

```diff
-   function ek() {
-     return IR.VJIa() >>> 0
+   function GE(EE, mE, XE, uE, OE, pE) {
+     return ym.weXq(EE, mE, XE, uE, OE, pE) >>> 0
```

#### 968. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12074` → after: `L12575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12575) · [Before (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12074)

```diff
-     return 0 !== IR.ehnB()
+     return ym.hgKB() >>> 0
```
