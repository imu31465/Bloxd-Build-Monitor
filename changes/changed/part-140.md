# Changed — Bundle Modifications Report (Part 140 / 145)

- **Updated at**: `2026-12-18T04:27 JST`
- **Part**: `140 / 145` (**422** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 139](part-139.md) · [Part 141 →](part-141.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (kq0h7.48001e13 → a7xjci.ad8fa6df · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1041 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 776. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9648-L9649` → after: `L9648-L9649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9648-L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9648-L9649) · [Before (L9648-L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9648-L9649)

```diff
-             for (let zO = OO - this.maxTreeRadius; zO < OO + this.UL + this.maxTreeRadius; zO++)
-               for (let OO = DO - this.maxTreeRadius; OO < DO + this.UL + this.maxTreeRadius; OO++) {
+             for (let lU = UU - this.maxTreeRadius; lU < UU + this.ou + this.maxTreeRadius; lU++)
+               for (let UU = jU - this.maxTreeRadius; UU < jU + this.ou + this.maxTreeRadius; UU++) {
```

#### 777. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9653-L9654` → after: `L9653-L9654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9653-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9653-L9654) · [Before (L9653-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9653-L9654)

```diff
-                   if (DO.getTotalTreeChance() <= 0 && console.error("Biome", DO, "has 0 total tree chance"), MO.getOrGenerate(zO, OO, HO.g.WaterHeight) !== IO.p) continue;
-                   const TO = MO.getOrGenerate(zO, OO, HO.g.GroundHeight);
+                   if (jU.getTotalTreeChance() <= 0 && console.error("Biome", jU, "has 0 total tree chance"), eU.getOrGenerate(lU, UU, OU.h.WaterHeight) !== pU.o) continue;
+                   const nU = eU.getOrGenerate(lU, UU, OU.h.GroundHeight);
```

#### 778. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9658` → after: `L9658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9658) · [Before (L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9658)

```diff
-                   const EO = new gO.i(`${zO}${OO}${this.seed}treeHeight`),
+                   const JU = new AU.g(`${lU}${UU}${this.seed}treeHeight`),
```

#### 779. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9664` → after: `L9664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9664) · [Before (L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9664)

```diff
-                   if (PO === QO.o.FallenLog) {
+                   if (WU === qU.s.FallenLog) {
```

#### 780. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9667` → after: `L9667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9667) · [Before (L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9667)

```diff
-                       if (MO.getOrGenerate(0 === XO ? zO + DO : zO, 0 === XO ? OO : OO + DO, HO.g.GroundHeight) !== TO) {
+                       if (eU.getOrGenerate(0 === zU ? lU + jU : lU, 0 === zU ? UU : UU + jU, OU.h.GroundHeight) !== nU) {
```

#### 781. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9688-L9689` → after: `L9688-L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9688-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9688-L9689) · [Before (L9688-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9688-L9689)

```diff
-               HO = null !== (MO = SO.minHeight) && void 0 !== MO ? MO : this.minTreeHeight,
-               IO = null !== (TO = SO.maxHeight) && void 0 !== TO ? TO : this.maxTreeHeight;
+               OU = null !== (eU = FU.minHeight) && void 0 !== eU ? eU : this.minTreeHeight,
+               pU = null !== (nU = FU.maxHeight) && void 0 !== nU ? nU : this.maxTreeHeight;
```

#### 782. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9704-L9705` → after: `L9704-L9705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9704-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9704-L9705) · [Before (L9704-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9704-L9705)

```diff
-               const SO = new gO.i(`${HO.treeX}|${HO.treeZ}|${HO.trunkBase}|tree`);
-               if (HO.treeType === QO.o.Dead || HO.treeType === QO.o.FallenLog) {
+               const FU = new AU.g(`${OU.treeX}|${OU.treeZ}|${OU.trunkBase}|tree`);
+               if (OU.treeType === qU.s.Dead || OU.treeType === qU.s.FallenLog) {
```

#### 783. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9722` → after: `L9722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9722) · [Before (L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9722)

```diff
-                 SO >= DO && SO < DO + this.UL && HO >= MO && HO < MO + this.UL && uO >= TO && uO < TO + this.UL && OO.set(SO - DO, HO - MO, uO - TO, IO)
+                 FU >= jU && FU < jU + this.ou && OU >= eU && OU < eU + this.ou && KU >= nU && KU < nU + this.ou && UU.set(FU - jU, OU - eU, KU - nU, pU)
```

#### 784. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9724` → after: `L9724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9724) · [Before (L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9724)

```diff
-             if (SO.treeType === QO.o.FallenLog) {
+             if (FU.treeType === qU.s.FallenLog) {
```

#### 785. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9726` → after: `L9726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9726) · [Before (L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9726)

```diff
-               for (let OO = -1; OO < LO - 1; OO++) gO(0 === SO.vineDir ? uO + OO : uO, aO, 0 === SO.vineDir ? kO : kO + OO);
+               for (let UU = -1; UU < uU - 1; UU++) AU(0 === FU.vineDir ? KU + UU : KU, wU, 0 === FU.vineDir ? TU : TU + UU);
```

#### 786. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9751` → after: `L9751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9751) · [Before (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9751)

```diff
-               PO = Math.min(zO, MO + this.UL - 1);
+               WU = Math.min(lU, eU + this.ou - 1);
```

#### 787. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9754` → after: `L9754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9754) · [Before (L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9754)

```diff
-               XO = Math.min(IO + LO.radius, DO + this.UL - 1);
+               zU = Math.min(pU + uU.radius, jU + this.ou - 1);
```

#### 788. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9757` → after: `L9757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9757) · [Before (L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9757)

```diff
-               wO = Math.min(uO + LO.radius, TO + this.UL - 1);
+               tU = Math.min(KU + uU.radius, nU + this.ou - 1);
```

#### 789. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9832` → after: `L9832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9832) · [Before (L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9832)

```diff
-               if (PO !== zD.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${PO}`);
+               if (WU !== lj.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${WU}`);
```

#### 790. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9839-L9841` → after: `L9839-L9841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9839-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9839-L9841) · [Before (L9839-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9839-L9841)

```diff
-             const IO = DO + this.UL,
-               uO = MO + this.UL,
-               kO = TO + this.UL,
+             const pU = jU + this.ou,
+               KU = eU + this.ou,
+               TU = nU + this.ou,
```

#### 791. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9867` → after: `L9867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9867) · [Before (L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9867)

```diff
-             const DO = this.UL >> 1,
+             const jU = this.ou >> 1,
```

#### 792. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9889` → after: `L9889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9889) · [Before (L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9889)

```diff
-         var xD = MO(56018);
+         var aj = eU(56258);
```

#### 793. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9893` → after: `L9893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9893) · [Before (L9893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9893)

```diff
-             this.biomeSelector = OO, this.noWaterHeightmapGenerator = DO, this.hydrology = MO, this.lakeRadiusNoiseModifier = HO, this.seed = IO, this.needOutsideWaterDist = kO, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
+             this.biomeSelector = UU, this.noWaterHeightmapGenerator = jU, this.hydrology = eU, this.lakeRadiusNoiseModifier = OU, this.seed = pU, this.needOutsideWaterDist = TU, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 794. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9903` → after: `L9903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9903) · [Before (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9903)

```diff
-               if ((0, TO.C)(LO, OO, DO) > HO) continue;
+               if ((0, nU.H)(uU, UU, jU) > OU) continue;
```

#### 795. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9907` → after: `L9907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9907) · [Before (L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9907)

```diff
-               const SO = (0, TO.B)(MO.origin, OO, DO),
+               const FU = (0, nU.F)(eU.origin, UU, jU),
```

#### 796. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9924` → after: `L9924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9924) · [Before (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9924)

```diff
-             if (!(0, QO.B)(DO)) return DO.lake;
+             if (!(0, qU.I)(jU)) return jU.lake;
```

#### 797. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9937` → after: `L9937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9937) · [Before (L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9937)

```diff
-             } = this, HO = new gO.i(`${OO[0]}|${OO[1]}${this.seed}oasisLake`), IO = this.hydrology.getHydrologyWaterGenInfo(OO[0], OO[1]), uO = Math.floor(IO.distFromWater - IO.waterRadius - SO);
+             } = this, OU = new AU.g(`${UU[0]}|${UU[1]}${this.seed}oasisLake`), pU = this.hydrology.getHydrologyWaterGenInfo(UU[0], UU[1]), KU = Math.floor(pU.distFromWater - pU.waterRadius - FU);
```

#### 798. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9957` → after: `L9957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9957) · [Before (L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9957)

```diff
-             this.biomeSelector = OO, this.noWaterHeightmapGenerator = DO, this.needOutsideWaterBodyDist = IO, this.KS = kO, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+             this.biomeSelector = UU, this.noWaterHeightmapGenerator = jU, this.needOutsideWaterBodyDist = pU, this.XF = TU, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
```

#### 799. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9969` → after: `L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9969) · [Before (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9969)

```diff
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, CD || (CD = new xD.b("water cells", uO ? 800 : 60, 6e4)), this.waterBodyInfos = CD.partition();
+             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Hj || (Hj = new aj.c("water cells", KU ? 800 : 60, 6e4)), this.waterBodyInfos = Hj.partition();
```

#### 800. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9971` → after: `L9971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9971) · [Before (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9971)

```diff
-             this.cellCenterMaxOffset = this.gridSize / 2 - aO, this.seed = MO, this.lakeRadiusNoiseModifier = new TO.j([{
+             this.cellCenterMaxOffset = this.gridSize / 2 - wU, this.seed = eU, this.lakeRadiusNoiseModifier = new nU.h([{
```

#### 801. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9977` → after: `L9977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9977) · [Before (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9977)

```diff
-             }], `${MO}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, TO.t)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new pD(OO, DO, this, this.lakeRadiusNoiseModifier, MO, SO, IO, uO)
+             }], `${eU}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, nU.y)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new fj(UU, jU, this, this.lakeRadiusNoiseModifier, eU, FU, pU, KU)
```

#### 802. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9981` → after: `L9981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9981) · [Before (L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9981)

```diff
-             if (!this.KS) return UD(this.needOutsideWaterBodyDist);
+             if (!this.XF) return Lj(this.needOutsideWaterBodyDist);
```

#### 803. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9985` → after: `L9985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9985) · [Before (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9985)

```diff
-             return null === SO || KD(TO) <= KD(SO) ? TO : SO
+             return null === FU || Rj(nU) <= Rj(FU) ? nU : FU
```

#### 804. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10011` → after: `L10011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10011) · [Before (L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10011)

```diff
-                 KQ: OO,
+                 Xq: UU,
```

#### 805. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10014` → after: `L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10014) · [Before (L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10014)

```diff
-               } = (0, TO.s)(MO, SO.origin, SO.downhill.origin);
+               } = (0, nU.w)(eU, FU.origin, FU.downhill.origin);
```

#### 806. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10026` → after: `L10026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10026) · [Before (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10026)

```diff
-                 KQ: OO,
+                 Xq: UU,
```

#### 807. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10029` → after: `L10029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10029) · [Before (L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10029)

```diff
-               } = (0, TO.s)(MO, gO.origin, SO.origin), EO = Math.floor(OO);
+               } = (0, nU.w)(eU, AU.origin, FU.origin), JU = Math.floor(UU);
```

#### 808. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10050` → after: `L10050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10050) · [Before (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10050)

```diff
-                 IO *= HO.lakeRadius / this.lakeSettings.maxRadius, gO = HO.lakeRadius - IO, MO = (0, TO.B)(SO.origin, OO, DO) - gO
+                 pU *= OU.lakeRadius / this.lakeSettings.maxRadius, AU = OU.lakeRadius - pU, eU = (0, nU.F)(FU.origin, UU, jU) - AU
```

#### 809. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10064` → after: `L10064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10064) · [Before (L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10064)

```diff
-                 const MO = (0, TO.B)(SO.origin, OO, DO),
+                 const eU = (0, nU.F)(FU.origin, UU, jU),
```

#### 810. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10091` → after: `L10091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10091) · [Before (L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10091)

```diff
-             if (!(0, QO.B)(MO)) return this.lastReadInfo.cellX = OO, this.lastReadInfo.cellZ = DO, this.lastReadInfo.info = MO, MO;
+             if (!(0, qU.I)(eU)) return this.lastReadInfo.cellX = UU, this.lastReadInfo.cellZ = jU, this.lastReadInfo.info = eU, eU;
```

#### 811. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10155` → after: `L10155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10155) · [Before (L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10155)

```diff
-             return -1 !== SO ? TO : null
+             return -1 !== FU ? nU : null
```

#### 812. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10160` → after: `L10160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10160) · [Before (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10160)

```diff
-               SO = new gO.i(`${OO}${DO}${this.seed}riverCell`);
+               FU = new AU.g(`${UU}${jU}${this.seed}riverCell`);
```

#### 813. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10200-L10203` → after: `L10200-L10203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10200-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10200-L10203) · [Before (L10200-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10200-L10203)

```diff
-           GS: 40,
-           wS: -85,
-           CS: -85,
-           nS: .5
+           UO: 40,
+           SF: -85,
+           cF: -85,
+           jO: .5
```

#### 814. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10207-L10210` → after: `L10207-L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10207-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10207-L10210) · [Before (L10207-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10207-L10210)

```diff
-           GS: 13,
-           wS: -100,
-           CS: -85,
-           nS: .28
+           UO: 13,
+           SF: -100,
+           cF: -85,
+           jO: .28
```

#### 815. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10214-L10217` → after: `L10214-L10217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10214-L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10214-L10217) · [Before (L10214-L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10214-L10217)

```diff
-           GS: 10,
-           wS: -100,
-           CS: -75,
-           nS: .4
+           UO: 10,
+           SF: -100,
+           cF: -75,
+           jO: .4
```

#### 816. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10221-L10224` → after: `L10221-L10224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10221-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10221-L10224) · [Before (L10221-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10221-L10224)

```diff
-           GS: 5,
-           wS: -80,
-           CS: 15,
-           nS: .5
+           UO: 5,
+           SF: -80,
+           cF: 15,
+           jO: .5
```

#### 817. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10228-L10231` → after: `L10228-L10231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10228-L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10228-L10231) · [Before (L10228-L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10228-L10231)

```diff
-           GS: 4,
-           wS: -60,
-           CS: 40,
-           nS: .5
+           UO: 4,
+           SF: -60,
+           cF: 40,
+           jO: .5
```

#### 818. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10235-L10236` → after: `L10235-L10236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10235-L10236) · [Before (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10235-L10236)

```diff
-             this.seed = DO, this.UL = MO, this.VS = void 0, this.VS = TO.map((TO => {
-               const HO = new SO.d("ore", TO.GS, !1, !0, `${DO}${TO.blockName}`, 20, MO, null, !0);
+             this.seed = jU, this.ou = eU, this.PF = void 0, this.PF = nU.map((nU => {
+               const OU = new FU.c("ore", nU.UO, !1, !0, `${jU}${nU.blockName}`, 20, eU, null, !0);
```

#### 819. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10238` → after: `L10238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10238) · [Before (L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10238)

```diff
-                 dQ: (0, QO.x)(TO.blockName, OO),
+                 Qq: (0, qU.H)(nU.blockName, UU),
```

#### 820. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10240-L10243` → after: `L10240-L10243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10240-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10240-L10243) · [Before (L10240-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10240-L10243)

```diff
-                 GS: TO.GS,
-                 wS: TO.wS,
-                 CS: TO.CS,
-                 nS: TO.nS,
+                 UO: nU.UO,
+                 SF: nU.SF,
+                 cF: nU.cF,
+                 jO: nU.jO,
```

#### 821. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10250-L10253` → after: `L10250-L10253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10250-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10250-L10253) · [Before (L10250-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10250-L10253)

```diff
-               SO = new gO.i(`${OO}${DO}${this.seed}oreExists`);
-             for (const HO of this.VS) {
-               const IO = HO.pointGenerator.getPointsAroundPoint(OO + this.UL / 2, DO + this.UL / 2),
-                 uO = OO + this.UL + HO.radius,
+               FU = new AU.g(`${UU}${jU}${this.seed}oreExists`);
+             for (const OU of this.PF) {
+               const pU = OU.pointGenerator.getPointsAroundPoint(UU + this.ou / 2, jU + this.ou / 2),
+                 KU = UU + this.ou + OU.radius,
```

#### 822. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10255` → after: `L10255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10255) · [Before (L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10255)

```diff
-                 aO = DO + this.UL + HO.radius,
+                 wU = jU + this.ou + OU.radius,
```

#### 823. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10259-L10260` → after: `L10259-L10260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10259-L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10259-L10260) · [Before (L10259-L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10259-L10260)

```diff
-                 const IO = new gO.i(`${LO[0]}${LO[1]}${this.seed}ore`),
-                   zO = Math.floor(IO.next() * (HO.CS + 1 - HO.wS)) + HO.wS,
+                 const pU = new AU.g(`${uU[0]}${uU[1]}${this.seed}ore`),
+                   lU = Math.floor(pU.next() * (OU.cF + 1 - OU.SF)) + OU.SF,
```

#### 824. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10262` → after: `L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10262) · [Before (L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10262)

```diff
-                   PO = Math.min(OO + this.UL - 1, LO[0] + HO.radius),
+                   WU = Math.min(UU + this.ou - 1, uU[0] + OU.radius),
```

#### 825. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10264` → after: `L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10264) · [Before (L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10264)

```diff
-                   XO = Math.min(DO + this.UL - 1, LO[1] + HO.radius);
+                   zU = Math.min(jU + this.ou - 1, uU[1] + OU.radius);
```

#### 826. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10267` → after: `L10267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10267) · [Before (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10267)

```diff
-                     (0, TO.w)(LO, OO, DO) > HO.radius || (SO.next() >= HO.nS || MO.push(OO, zO, DO, HO.dQ))
+                     (0, nU.B)(uU, UU, jU) > OU.radius || (FU.next() >= OU.jO || eU.push(UU, lU, jU, OU.Qq))
```

#### 827. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10274` → after: `L10274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10274) · [Before (L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10274)

```diff
-             const kO = MO + this.UL,
+             const TU = eU + this.ou,
```

#### 828. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10281` → after: `L10281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10281) · [Before (L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10281)

```diff
-               if (aO < IO.get(LO, gO, HO.g.GroundHeight) - SO) {
+               if (wU < pU.get(uU, AU, OU.h.GroundHeight) - FU) {
```

#### 829. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10288` → after: `L10288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10288) · [Before (L10288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10288)

```diff
-         var RD = MO(56026);
+         var Nj = eU(56265);
```

#### 830. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10298-L10299` → after: `L10298-L10299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10298-L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10298-L10299) · [Before (L10298-L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10298-L10299)

```diff
-             fS: MO,
-             hS: TO,
+             hF: eU,
+             QF: nU,
```

#### 831. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10309` → after: `L10309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10309) · [Before (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10309)

```diff
-           return MO.iS && TO.push({
+           return eU.YF && nU.push({
```

#### 832. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10311-L10312` → after: `L10311-L10312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10311-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10311-L10312) · [Before (L10311-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10311-L10312)

```diff
-             dQ: OO[DO].id
-           }), MO.YS && TO.push({
+             Qq: UU[jU].id
+           }), eU.IF && nU.push({
```

#### 833. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10314` → after: `L10314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10314) · [Before (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10314)

```diff
-             dQ: OO[`${DO}|meta|rot2|side`].id
+             Qq: UU[`${jU}|meta|rot2|side`].id
```

#### 834. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10317` → after: `L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10317) · [Before (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10317)

```diff
-             dQ: OO[`${DO}|meta|rot4|side`].id
+             Qq: UU[`${jU}|meta|rot4|side`].id
```

#### 835. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10320` → after: `L10320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10320) · [Before (L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10320)

```diff
-             dQ: OO[`${DO}|meta|rot1|side`].id
+             Qq: UU[`${jU}|meta|rot1|side`].id
```

#### 836. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10323-L10324` → after: `L10323-L10324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10323-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10323-L10324) · [Before (L10323-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10323-L10324)

```diff
-             dQ: OO[`${DO}|meta|rot3|side`].id
-           }), MO.WS && TO.push({
+             Qq: UU[`${jU}|meta|rot3|side`].id
+           }), eU.GF && nU.push({
```

#### 837. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10326` → after: `L10326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10326) · [Before (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10326)

```diff
-             dQ: OO[`${DO}|meta|rot1|top`].id
+             Qq: UU[`${jU}|meta|rot1|top`].id
```

#### 838. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10335-L10337` → after: `L10335-L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10335-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10335-L10337) · [Before (L10335-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10335-L10337)

```diff
-                 iS: !0,
-                 YS: !0,
-                 WS: !0
+                 YF: !0,
+                 IF: !0,
+                 GF: !0
```

#### 839. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10340-L10343` → after: `L10340-L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10340-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10340-L10343) · [Before (L10340-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10340-L10343)

```diff
-               NS: .8,
-               lS: 0,
-               fS: .12,
-               hS: .25,
+               VF: .8,
+               yF: 0,
+               hF: .12,
+               QF: .25,
```

#### 840. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10349-L10351` → after: `L10349-L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10349-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10349-L10351) · [Before (L10349-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10349-L10351)

```diff
-                 iS: !0,
-                 YS: !0,
-                 WS: !1
+                 YF: !0,
+                 IF: !0,
+                 GF: !1
```

#### 841. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10354-L10356` → after: `L10354-L10356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10354-L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10354-L10356) · [Before (L10354-L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10354-L10356)

```diff
-               NS: .7,
-               lS: 2,
-               fS: .58
+               VF: .7,
+               yF: 2,
+               hF: .58
```

#### 842. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10359` → after: `L10359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10359) · [Before (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10359)

```diff
-             const MO = DO.dS;
+             const eU = jU.iF;
```

#### 843. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10363-L10365` → after: `L10363-L10365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10363-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10363-L10365) · [Before (L10363-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10363-L10365)

```diff
-                 iS: DO.iS,
-                 YS: DO.YS,
-                 WS: DO.WS
+                 YF: jU.YF,
+                 IF: jU.IF,
+                 GF: jU.GF
```

#### 844. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10368-L10373` → after: `L10368-L10373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10368-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10368-L10373) · [Before (L10368-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10368-L10373)

```diff
-               NS: DO.NS,
-               lS: DO.lS,
-               fS: DO.fS,
-               hS: null === MO || void 0 === MO ? void 0 : MO.hS,
-               shallowClusterY: null === MO || void 0 === MO ? void 0 : MO.rS,
-               deepClusterY: null === MO || void 0 === MO ? void 0 : MO.cS
+               VF: jU.VF,
+               yF: jU.yF,
+               hF: jU.hF,
+               QF: null === eU || void 0 === eU ? void 0 : eU.QF,
+               shallowClusterY: null === eU || void 0 === eU ? void 0 : eU.CF,
+               deepClusterY: null === eU || void 0 === eU ? void 0 : eU.mF
```

#### 845. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10392` → after: `L10392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10392) · [Before (L10392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10392)

```diff
-             const TO = this.heightmapVals.getOrGenerate(OO, DO, HO.g.GroundHeight) - this.surfaceMargin,
+             const nU = this.heightmapVals.getOrGenerate(UU, jU, OU.h.GroundHeight) - this.surfaceMargin,
```

#### 846. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10399` → after: `L10399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10399) · [Before (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10399)

```diff
-               OO - HO.floorY + 1 < SO || IO.push(OO === HO.ceilingY ? HO : {
+               UU - OU.floorY + 1 < FU || pU.push(UU === OU.ceilingY ? OU : {
```

#### 847. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10415` → after: `L10415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10415) · [Before (L10415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10415)

```diff
-             return this.heightmapVals.getOrGenerate(OO, DO, HO.g.GroundHeight)
+             return this.heightmapVals.getOrGenerate(UU, jU, OU.h.GroundHeight)
```

#### 848. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10434` → after: `L10434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10434) · [Before (L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10434)

```diff
-             rD(OO + kO.offset[0], DO + kO.offset[1], MO + kO.offset[2], HO) && (kO.offset === jD ? IO = kO : uO.push(kO))
+             ij(UU + TU.offset[0], jU + TU.offset[1], eU + TU.offset[2], OU) && (TU.offset === Xj ? pU = TU : KU.push(TU))
```

#### 849. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10436` → after: `L10436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10436) · [Before (L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10436)

```diff
-           return null !== IO ? IO : 0 === uO.length ? null : uO[Math.floor(SO * uO.length)]
+           return null !== pU ? pU : 0 === KU.length ? null : KU[Math.floor(FU * KU.length)]
```

#### 850. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10441` → after: `L10441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10441) · [Before (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10441)

```diff
-             this.UL = DO, this.seed = MO, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
+             this.ou = jU, this.seed = eU, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
```

#### 851. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10447` → after: `L10447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10447) · [Before (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10447)

```diff
-               if (!Number.isInteger(SO.clusterBoxSize) || SO.clusterBoxSize < 2 || SO.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${SO.seedPrefix}" has invalid clusterBoxSize (${SO.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
+               if (!Number.isInteger(FU.clusterBoxSize) || FU.clusterBoxSize < 2 || FU.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${FU.seedPrefix}" has invalid clusterBoxSize (${FU.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
```

#### 852. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10449` → after: `L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10449) · [Before (L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10449)

```diff
-               OO > IO && (IO = OO), uO += Math.max(SO.fS, null !== (kO = SO.hS) && void 0 !== kO ? kO : SO.fS)
+               UU > pU && (pU = UU), KU += Math.max(FU.hF, null !== (TU = FU.QF) && void 0 !== TU ? TU : FU.hF)
```

#### 853. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10451-L10452` → after: `L10451-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10451-L10452) · [Before (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10451-L10452)

```diff
-             if (uO > 1) throw new Error(`Cave decoration cluster chances sum to ${uO} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
-             this.pointsGen = new SO.d("caveDeco", 10, !1, !0, MO, 4, DO, null, !0), this.pointsGen.assertReachableFromChunkCentre(DO, IO), this.configs = HO, this.maxHalfBox = IO
+             if (KU > 1) throw new Error(`Cave decoration cluster chances sum to ${KU} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
+             this.pointsGen = new FU.c("caveDeco", 10, !1, !0, eU, 4, jU, null, !0), this.pointsGen.assertReachableFromChunkCentre(jU, pU), this.configs = OU, this.maxHalfBox = pU
```

#### 854. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10456` → after: `L10456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10456) · [Before (L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10456)

```diff
-               HO = this.UL,
+               OU = this.ou,
```

#### 855. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10473` → after: `L10473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10473) · [Before (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10473)

```diff
-             for (const uO of HO) uO.y >= MO && uO.y < IO && OO.set(uO.x - DO, uO.y - MO, uO.z - TO, uO.dQ)
+             for (const KU of OU) KU.y >= eU && KU.y < pU && UU.set(KU.x - jU, KU.y - eU, KU.z - nU, KU.Qq)
```

#### 856. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10478` → after: `L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10478) · [Before (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10478)

```diff
-             const aO = new gO.i(`${this.seed}|${OO}|${DO}|cluster`),
+             const wU = new AU.g(`${this.seed}|${UU}|${jU}|cluster`),
```

#### 857. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10492` → after: `L10492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10492) · [Before (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10492)

```diff
-             if (this.scatterClusterCells(OO, PO, DO, XO, IO, aO, pO), !(pO.length < XO.lS))
+             if (this.scatterClusterCells(UU, WU, jU, zU, pU, wU, fU), !(fU.length < zU.yF))
```

#### 858. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10498` → after: `L10498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10498) · [Before (L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10498)

```diff
-               NS: kO,
+               VF: TU,
```

#### 859. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10518` → after: `L10518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10518) · [Before (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10518)

```diff
-                     dQ: pO.dQ
+                     Qq: fU.Qq
```

#### 860. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10532` → after: `L10532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10532) · [Before (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10532)

```diff
-             this.prefabGenerator = TO, this.seed = void 0, this.UL = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
+             this.prefabGenerator = nU, this.seed = void 0, this.ou = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
```

#### 861. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10535` → after: `L10535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10535) · [Before (L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10535)

```diff
-             if (MO + this.UL <= IO.q.bedrockLevel) return {
+             if (eU + this.ou <= pU.s.bedrockLevel) return {
```

#### 862. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10538` → after: `L10538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10538) · [Before (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10538)

```diff
-             const wO = new LO.d,
+             const tU = new uU.b,
```

#### 863. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10542-L10544` → after: `L10542-L10544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10542-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10542-L10544) · [Before (L10542-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10542-L10544)

```diff
-             if (ZO >= MO && CO < MO + this.UL)
-               for (let TO = DO; TO < DO + this.UL; TO++)
-                 for (let kO = SO; kO < SO + this.UL; kO++) {
+             if (DU >= eU && HU < eU + this.ou)
+               for (let nU = jU; nU < jU + this.ou; nU++)
+                 for (let TU = FU; TU < FU + this.ou; TU++) {
```

#### 864. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10547-L10549` → after: `L10547-L10549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10547-L10549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10547-L10549) · [Before (L10547-L10549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10547-L10549)

```diff
-                     LO = uO.get(TO, kO, HO.g.GroundHeight);
-                   if (LO >= MO && LO < MO + this.UL) {
-                     const aO = uO.get(TO, kO, HO.g.IsLake) === IO.i ? QO.getDryBedBlock(TO, LO, kO) : QO.getTopsoilBlock(TO, LO, kO);
+                     uU = KU.get(nU, TU, OU.h.GroundHeight);
+                   if (uU >= eU && uU < eU + this.ou) {
+                     const wU = KU.get(nU, TU, OU.h.IsLake) === pU.h ? qU.getDryBedBlock(nU, uU, TU) : qU.getTopsoilBlock(nU, uU, TU);
```

#### 865. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10553-L10555` → after: `L10553-L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10553-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10553-L10555) · [Before (L10553-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10553-L10555)

```diff
-             if (ZO + 1 >= MO && CO - 4 < MO + this.UL)
-               for (let TO = DO; TO < DO + this.UL; TO++)
-                 for (let IO = SO; IO < SO + this.UL; IO++) {
+             if (DU + 1 >= eU && HU - 4 < eU + this.ou)
+               for (let nU = jU; nU < jU + this.ou; nU++)
+                 for (let pU = FU; pU < FU + this.ou; pU++) {
```

#### 866. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10558-L10559` → after: `L10558-L10559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10558-L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10558-L10559) · [Before (L10558-L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10558-L10559)

```diff
-                     QO = uO.get(TO, IO, HO.g.GroundHeight),
-                     LO = Math.min(QO, MO + this.UL);
+                     qU = KU.get(nU, pU, OU.h.GroundHeight),
+                     uU = Math.min(qU, eU + this.ou);
```

#### 867. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10567-L10568` → after: `L10567-L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10567-L10568) · [Before (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10567-L10568)

```diff
-               for (let MO = Math.max(SO - 4, 0); MO < Math.min(SO, this.UL); MO++) OO.set(DO, MO, HO, this.dirtId);
-               SO >= 0 && SO < this.UL && OO.set(DO, SO, HO, this.grassBlockId)
+               for (let eU = Math.max(FU - 4, 0); eU < Math.min(FU, this.ou); eU++) UU.set(jU, eU, OU, this.dirtId);
+               FU >= 0 && FU < this.ou && UU.set(jU, FU, OU, this.grassBlockId)
```

#### 868. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10572-L10573` → after: `L10572-L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10572-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10572-L10573) · [Before (L10572-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10572-L10573)

```diff
-               for (let IO = DO; IO < DO + this.UL; IO++)
-                 for (let kO = SO; kO < SO + this.UL; kO++) {
+               for (let pU = jU; pU < jU + this.ou; pU++)
+                 for (let TU = FU; TU < FU + this.ou; TU++) {
```

#### 869. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10575-L10576` → after: `L10575-L10576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10575-L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10575-L10576) · [Before (L10575-L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10575-L10576)

```diff
-                     QO = uO.get(IO, kO, HO.g.GroundHeight),
-                     LO = Math.min(QO - 4, MO + this.UL),
+                     qU = KU.get(pU, TU, OU.h.GroundHeight),
+                     uU = Math.min(qU - 4, eU + this.ou),
```

#### 870. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10581` → after: `L10581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10581) · [Before (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10581)

```diff
-                     OO.set(IO - DO, TO - MO, kO - SO, 0 !== HO ? HO : aO)
+                     UU.set(pU - jU, nU - eU, TU - FU, 0 !== OU ? OU : wU)
```

#### 871. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10585-L10587` → after: `L10585-L10587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10585-L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10585-L10587) · [Before (L10585-L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10585-L10587)

```diff
-             if (ZO - 4 >= MO && this.oreGenerator.addOresToChunk(OO, DO, MO, SO, 4, uO, EO), ZO >= MO && (kO.b.addCavesToChunk(OO, DO, MO, SO, uO, zO), JD.addCaveDecorationsToChunk(OO, DO, MO, SO, this.UL, XO)), IO.q.bedrockLevel >= MO && IO.q.bedrockLevel < MO + this.UL)
-               for (let TO = DO; TO < DO + this.UL; TO++)
-                 for (let HO = SO; HO < SO + this.UL; HO++) OO.set(TO - DO, IO.q.bedrockLevel - MO, HO - SO, this.bedrockId);
+             if (DU - 4 >= eU && this.oreGenerator.addOresToChunk(UU, jU, eU, FU, 4, KU, JU), DU >= eU && (TU.b.addCavesToChunk(UU, jU, eU, FU, KU, lU), Qj.addCaveDecorationsToChunk(UU, jU, eU, FU, this.ou, zU)), pU.s.bedrockLevel >= eU && pU.s.bedrockLevel < eU + this.ou)
+               for (let nU = jU; nU < jU + this.ou; nU++)
+                 for (let OU = FU; OU < FU + this.ou; OU++) UU.set(nU - jU, pU.s.bedrockLevel - eU, OU - FU, this.bedrockId);
```

#### 872. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10591-L10593` → after: `L10591-L10593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10591-L10593) · [Before (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10591-L10593)

```diff
-                 IO = Math.min(DO + this.UL - 1, HO.maxX),
-                 uO = Math.min(MO + this.UL - 1, HO.CS),
-                 kO = Math.min(SO + this.UL - 1, HO.maxZ);
+                 pU = Math.min(jU + this.ou - 1, OU.maxX),
+                 KU = Math.min(eU + this.ou - 1, OU.cF),
+                 TU = Math.min(FU + this.ou - 1, OU.maxZ);
```

#### 873. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10595` → after: `L10595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10595) · [Before (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10595)

```diff
-                 for (let IO = Math.max(MO, HO.wS); IO <= uO; IO++)
+                 for (let pU = Math.max(eU, OU.SF); pU <= KU; pU++)
```

#### 874. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10608-L10609` → after: `L10608-L10609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10608-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10608-L10609) · [Before (L10608-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10608-L10609)

```diff
-               for (let MO = Math.max(HO, 0); MO < Math.min(IO, this.UL); MO++) OO.set(DO, MO, SO, this.spanWaterId);
-               if (IO >= 0 && IO < this.UL) {
+               for (let eU = Math.max(OU, 0); eU < Math.min(pU, this.ou); eU++) UU.set(jU, eU, FU, this.spanWaterId);
+               if (pU >= 0 && pU < this.ou) {
```

#### 875. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10615-L10620` → after: `L10615-L10620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10615-L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10615-L10620) · [Before (L10615-L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10615-L10620)

```diff
-             if (this.addSurfaceBlocks(OO, MO, pO.lilyPads), KO && ZO >= MO && CO < MO + this.UL)
-               for (let kO = DO; kO < DO + this.UL; kO++)
-                 for (let aO = SO; aO < SO + this.UL; aO++) {
-                   const QO = uO.get(kO, aO, HO.g.WaterHeight),
-                     LO = uO.get(kO, aO, HO.g.GroundHeight);
-                   if (QO !== IO.p && LO >= MO && LO < MO + this.UL)
+             if (this.addSurfaceBlocks(UU, eU, fU.lilyPads), RU && DU >= eU && HU < eU + this.ou)
+               for (let TU = jU; TU < jU + this.ou; TU++)
+                 for (let wU = FU; wU < FU + this.ou; wU++) {
+                   const qU = KU.get(TU, wU, OU.h.WaterHeight),
+                     uU = KU.get(TU, wU, OU.h.GroundHeight);
+                   if (qU !== pU.o && uU >= eU && uU < eU + this.ou)
```

#### 876. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10624` → after: `L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10624) · [Before (L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10624)

```diff
-                       if ((0, TO.C)(HO, kO, aO) < 100) AO === HO[0] && jO === HO[1] || (AO = HO[0], jO = HO[1], eO = new gO.i(`${this.seed}${AO}${jO}`).next() < .3 ? this.chalkId : this.clayId), OO.set(kO - DO, LO - MO, aO - SO, eO), LO - 1 >= MO && OO.set(kO - DO, LO - 1 - MO, a … [truncated]
+                       if ((0, nU.H)(OU, TU, wU) < 100) cU === OU[0] && XU === OU[1] || (cU = OU[0], XU = OU[1], oU = new AU.g(`${this.seed}${cU}${XU}`).next() < .3 ? this.chalkId : this.clayId), UU.set(TU - jU, uU - eU, wU - FU, oU), uU - 1 >= eU && UU.set(TU - jU, uU - 1 - eU, w … [truncated]
```

#### 877. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10633-L10635` → after: `L10633-L10635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10633-L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10633-L10635) · [Before (L10633-L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10633-L10635)

```diff
-               for (let HO = DO; HO < DO + this.UL; HO++)
-                 for (let IO = MO; IO < MO + this.UL; IO++)
-                   for (let uO = SO; uO < SO + this.UL; uO++) {
+               for (let OU = jU; OU < jU + this.ou; OU++)
+                 for (let pU = eU; pU < eU + this.ou; pU++)
+                   for (let KU = FU; KU < FU + this.ou; KU++) {
```

#### 878. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10657` → after: `L10657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10657) · [Before (L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10657)

```diff
-               SO >= 0 && SO < this.UL && OO.set(MO[TO], SO, MO[TO + 2], MO[TO + 3])
+               FU >= 0 && FU < this.ou && UU.set(eU[nU], FU, eU[nU + 2], eU[nU + 3])
```

#### 879. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10671` → after: `L10671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10671) · [Before (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10671)

```diff
-             this.UL = OO, this.biomeSelector = DO, this.seed = MO, this.random = new gO.i(""), this.lilyPadId = void 0, this.lilyPadId = TO["Lily Pad"].id
+             this.ou = UU, this.biomeSelector = jU, this.seed = eU, this.random = new AU.g(""), this.lilyPadId = void 0, this.lilyPadId = nU["Lily Pad"].id
```

#### 880. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10681-L10682` → after: `L10681-L10682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10681-L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10681-L10682) · [Before (L10681-L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10681-L10682)

```diff
-             for (let xO = OO; xO < OO + this.UL; xO++)
-               for (let XO = DO; XO < DO + this.UL; XO++) {
+             for (let aU = UU; aU < UU + this.ou; aU++)
+               for (let zU = jU; zU < jU + this.ou; zU++) {
```

#### 881. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10684-L10685` → after: `L10684-L10685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10684-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10684-L10685) · [Before (L10684-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10684-L10685)

```diff
-                   wO = MO.getOrGenerate(xO, XO, HO.g.GroundHeight),
-                   CO = MO.getOrGenerate(xO, XO, HO.g.WaterHeight);
+                   tU = eU.getOrGenerate(aU, zU, OU.h.GroundHeight),
+                   HU = eU.getOrGenerate(aU, zU, OU.h.WaterHeight);
```

#### 882. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10689-L10690` → after: `L10689-L10690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10689-L10690) · [Before (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10689-L10690)

```diff
-                 if (CO !== IO.p) {
-                   PO = !0, wO < CO && aO.push(ZO, KO, wO + 1, CO, pO.topwaterBlockType), pO.hasScatteredLakes && 1 === MO.getOrGenerate(xO, XO, HO.g.IsLake) && (this.random.reseed(`${xO}|${XO}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(xO, XO, MO) && LO … [truncated]
+                 if (HU !== pU.o) {
+                   WU = !0, tU < HU && wU.push(DU, RU, tU + 1, HU, fU.topwaterBlockType), fU.hasScatteredLakes && 1 === eU.getOrGenerate(aU, zU, OU.h.IsLake) && (this.random.reseed(`${aU}|${zU}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(aU, zU, eU) && uU … [truncated]
```

#### 883. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10694-L10695` → after: `L10694-L10695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10694-L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10694-L10695) · [Before (L10694-L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10694-L10695)

```diff
-                 if (pO.hasScatteredLakes && this.isBesideLake(xO, XO, MO) && (this.random.reseed(`${xO}|${XO}|${this.seed}oasisShore`), this.random.next() < .85 && (QO.push(ZO, wO, KO), UO = this.biomeSelector.baseBiome.floraGenerator)), !kO.b.isInCave(xO, wO, XO, TO) && !RO.c.is … [truncated]
-                   for (let MO = wO + 1; MO <= wO + pO.maxFloraHeight; MO += this.UL) gO.startY = MO, UO.addBiomeFloraToColumn(gO, OO, DO, xO, MO, XO, wO)
+                 if (fU.hasScatteredLakes && this.isBesideLake(aU, zU, eU) && (this.random.reseed(`${aU}|${zU}|${this.seed}oasisShore`), this.random.next() < .85 && (qU.push(DU, tU, RU), LU = this.biomeSelector.baseBiome.floraGenerator)), !TU.b.isInCave(aU, tU, zU, nU) && !NU.c.is … [truncated]
+                   for (let eU = tU + 1; eU <= tU + fU.maxFloraHeight; eU += this.ou) AU.startY = eU, LU.addBiomeFloraToColumn(AU, UU, jU, aU, eU, zU, tU)
```

#### 884. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10708` → after: `L10708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10708) · [Before (L10708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10708)

```diff
-             return MO.getOrGenerate(OO + 1, DO, HO.g.WaterHeight) !== IO.p && MO.getOrGenerate(OO - 1, DO, HO.g.WaterHeight) !== IO.p && MO.getOrGenerate(OO, DO + 1, HO.g.WaterHeight) !== IO.p && MO.getOrGenerate(OO, DO - 1, HO.g.WaterHeight) !== IO.p
+             return eU.getOrGenerate(UU + 1, jU, OU.h.WaterHeight) !== pU.o && eU.getOrGenerate(UU - 1, jU, OU.h.WaterHeight) !== pU.o && eU.getOrGenerate(UU, jU + 1, OU.h.WaterHeight) !== pU.o && eU.getOrGenerate(UU, jU - 1, OU.h.WaterHeight) !== pU.o
```

#### 885. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10714` → after: `L10714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10714) · [Before (L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10714)

```diff
-             return MO.getOrGenerate(OO, DO, HO.g.WaterHeight) !== IO.p && 1 === MO.getOrGenerate(OO, DO, HO.g.IsLake)
+             return eU.getOrGenerate(UU, jU, OU.h.WaterHeight) !== pU.o && 1 === eU.getOrGenerate(UU, jU, OU.h.IsLake)
```

#### 886. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10717` → after: `L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10717) · [Before (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10717)

```diff
-         var oD = MO(55923);
+         var bj = eU(56171);
```

#### 887. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10722` → after: `L10722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10722) · [Before (L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10722)

```diff
-             if (this.UL = OO, this.hashChunkContents = LO, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             if (this.ou = UU, this.hashChunkContents = uU, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
```

#### 888. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10724` → after: `L10724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10724) · [Before (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10724)

```diff
-               vD = new xD.b("chunk columns", OO, 4e4)
+               Mj = new aj.c("chunk columns", UU, 4e4)
```

#### 889. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10726-L10727` → after: `L10726-L10727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10726-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10726-L10727) · [Before (L10726-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10726-L10727)

```diff
-             this.chunkColumnInfos = vD.partition(), this.caveGenerator = new kO.b(SO, OO, DO, null !== (zO = null === aO || void 0 === aO ? void 0 : aO.sS.jS) && void 0 !== zO ? zO : "Lava");
-             const CO = new AD(DO, SO, OO, null !== (EO = null === aO || void 0 === aO ? void 0 : aO.VS) && void 0 !== EO ? EO : [...sD, ...null !== (PO = null === QO || void 0 === QO ? void 0 : QO.HH) && void 0 !== PO ? PO : []]),
+             this.chunkColumnInfos = Mj.partition(), this.caveGenerator = new TU.b(FU, UU, jU, null !== (lU = null === wU || void 0 === wU ? void 0 : wU.oF.BF) && void 0 !== lU ? lU : "Lava");
+             const HU = new cj(jU, FU, UU, null !== (JU = null === wU || void 0 === wU ? void 0 : wU.PF) && void 0 !== JU ? JU : [...Sj, ...null !== (WU = null === qU || void 0 === qU ? void 0 : qU.pO) && void 0 !== WU ? WU : []]),
```

#### 890. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10729` → after: `L10729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10729) · [Before (L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10729)

```diff
-                 UL: OO,
+                 ou: UU,
```

#### 891. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10737-L10739` → after: `L10737-L10739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10737-L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10737-L10739) · [Before (L10737-L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10737-L10739)

```diff
-               KO = null !== (xO = null === aO || void 0 === aO ? void 0 : aO.BS) && void 0 !== xO ? xO : null,
-               UO = null !== (XO = null === QO || void 0 === QO ? void 0 : QO.buildBiomes) && void 0 !== XO ? XO : null,
-               sO = null !== KO ? (0, RD.i)(KO, ZO) : null !== UO ? this.buildTerrainBiomes(UO, ZO) : (0, RD.j)(ZO);
+               RU = null !== (aU = null === wU || void 0 === wU ? void 0 : wU.kF) && void 0 !== aU ? aU : null,
+               LU = null !== (zU = null === qU || void 0 === qU ? void 0 : qU.buildBiomes) && void 0 !== zU ? zU : null,
+               SU = null !== RU ? (0, Nj.f)(RU, DU) : null !== LU ? this.buildTerrainBiomes(LU, DU) : (0, Nj.i)(DU);
```

#### 892. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10742` → after: `L10742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10742) · [Before (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10742)

```diff
-               UL: OO,
+               ou: UU,
```

#### 893. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10770` → after: `L10770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10770) · [Before (L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10770)

```diff
-             }), this.noWaterHeightmapGenerator = new oD.g((0, oD.j)(SO)), this.heightmapPerturb = new TO.j([{
+             }), this.noWaterHeightmapGenerator = new bj.h((0, bj.k)(FU)), this.heightmapPerturb = new nU.h([{
```

#### 894. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10779` → after: `L10779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10779) · [Before (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10779)

```diff
-             }], `${SO}HeightmapPerturb`);
+             }], `${FU}HeightmapPerturb`);
```

#### 895. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10785` → after: `L10785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10785) · [Before (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10785)

```diff
-             this.waterBodyGenerator = new ZD(this.biomeSelector, this.noWaterHeightmapGenerator, SO, OO, AO, this.needOutsideWaterDist, IO, null === (pO = null === aO || void 0 === aO ? void 0 : aO.KS) || void 0 === pO || pO), this.caveDecorationGenerator = new JD(DO, OO, SO, nul … [truncated]
+             this.waterBodyGenerator = new Dj(this.biomeSelector, this.noWaterHeightmapGenerator, FU, UU, cU, this.needOutsideWaterDist, pU, null === (fU = null === wU || void 0 === wU ? void 0 : wU.XF) || void 0 === fU || fU), this.caveDecorationGenerator = new Qj(jU, UU, FU, nul … [truncated]
```

#### 896. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10804` → after: `L10804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10804) · [Before (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10804)

```diff
-             const MO = this.UL,
+             const eU = this.ou,
```

#### 897. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10822` → after: `L10822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10822) · [Before (L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10822)

```diff
-               if ((null !== (SO = TO.get(HO.key)) && void 0 !== SO ? SO : HO) !== HO) throw new Error(`A world-gen terrain built two biomes keyed "${HO.key}"`);
+               if ((null !== (FU = nU.get(OU.key)) && void 0 !== FU ? FU : OU) !== OU) throw new Error(`A world-gen terrain built two biomes keyed "${OU.key}"`);
```

#### 898. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10832-L10833` → after: `L10832-L10833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10832-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10832-L10833) · [Before (L10832-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10832-L10833)

```diff
-               const OO = `${Math.floor(kO.x/this.UL)}|${Math.floor(kO.z/this.UL)}`,
-                 DO = null !== (IO = HO.get(OO)) && void 0 !== IO ? IO : [];
+               const UU = `${Math.floor(TU.x/this.ou)}|${Math.floor(TU.z/this.ou)}`,
+                 jU = null !== (pU = OU.get(UU)) && void 0 !== pU ? pU : [];
```

#### 899. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10838-L10839` → after: `L10838-L10839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10838-L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10838-L10839) · [Before (L10838-L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10838-L10839)

```diff
-               const OO = Math.floor(kO[0].x / this.UL) * this.UL,
-                 DO = Math.floor(kO[0].z / this.UL) * this.UL,
+               const UU = Math.floor(TU[0].x / this.ou) * this.ou,
+                 jU = Math.floor(TU[0].z / this.ou) * this.ou,
```

#### 900. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10860` → after: `L10860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10860) · [Before (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10860)

```diff
-                   zS: aO.prefab.name
+                   HF: wU.prefab.name
```

#### 901. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10893` → after: `L10893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10893) · [Before (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10893)

```diff
-               QO = TO.getOrGenerate(OO + Math.floor(this.UL / 2), DO + Math.floor(this.UL / 2))[0].biome.oreGenerator.getOreBlocksForChunk(OO, DO),
+               qU = nU.getOrGenerate(UU + Math.floor(this.ou / 2), jU + Math.floor(this.ou / 2))[0].biome.oreGenerator.getOreBlocksForChunk(UU, jU),
```

#### 902. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10911` → after: `L10911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10911) · [Before (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10911)

```diff
-             return TO.o.create(this.UL, [OO, DO], this.biomeSelector)
+             return nU.q.create(this.ou, [UU, jU], this.biomeSelector)
```

#### 903. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10915` → after: `L10915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10915) · [Before (L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10915)

```diff
-             return TO.m.create(this.UL, [OO, DO], HO.g.NumFields, IO)
+             return nU.o.create(this.ou, [UU, jU], OU.h.NumFields, pU)
```

#### 904. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10919` → after: `L10919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10919) · [Before (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10919)

```diff
-       55930: (OO, DO, MO) => {
+       56179: (UU, jU, eU) => {
```

#### 905. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10921-L10923` → after: `L10921-L10923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10921-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10921-L10923) · [Before (L10921-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10921-L10923)

```diff
-           e: () => rO,
-           i: () => AO,
-           j: () => UO,
+           c: () => iU,
+           f: () => cU,
+           h: () => LU,
```

#### 906. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10928` → after: `L10927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10927) · [Before (L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10928)

```diff
-           r: () => CO,
+           q: () => EU,
```

#### 907. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10932` → after: `L10930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10930) · [Before (L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10932)

```diff
-           z: () => ZO,
+           y: () => RU,
```

#### 908. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10934` → after: `L10932-L10934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10932-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10932-L10934) · [Before (L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10934)

```diff
-           C: () => XO
+           D: () => DU,
+           F: () => fU,
+           H: () => zU
```

#### 909. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10936` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10936) · [Before (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10936)

```diff
-         var TO = MO(45382),
+         var nU = eU(45693),
```

#### 910. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10949` → after: `L10949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10949) · [Before (L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10949)

```diff
-             const DO = "function" == typeof OO ? OO : function(OO) {
+             const jU = "function" == typeof UU ? UU : function(UU) {
```

#### 911. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11158` → after: `L11158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11158) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11158)

```diff
-         var EO = MO(55939);
+         var JU = eU(56187);
```

#### 912. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11187` → after: `L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11187) · [Before (L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11187)

```diff
-             KQ: pO(OO, HO, IO),
+             Xq: fU(UU, OU, pU),
```

#### 913. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11218` → after: `L11218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11218) · [Before (L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11218)

```diff
-             for (let MO = 0; MO < OO.length; MO++) this._simplexes.push(new zO(`${DO}${MO}`))
+             for (let eU = 0; eU < UU.length; eU++) this._simplexes.push(new lU(`${jU}${eU}`))
```

#### 914. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11243` → after: `L11243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11243) · [Before (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11243)

```diff
-             for (let SO = 0; SO < OO.length; SO++) this._simplexes.push(new zO(`${MO}${SO}`));
+             for (let FU = 0; FU < UU.length; FU++) this._simplexes.push(new lU(`${eU}${FU}`));
```

#### 915. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11251` → after: `L11251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11251) · [Before (L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11251)

```diff
-               if (MO - this.remainingAmplitudes[TO] > this.threshold.high || MO + this.remainingAmplitudes[TO] < this.threshold.low) return EO.c;
+               if (eU - this.remainingAmplitudes[nU] > this.threshold.high || eU + this.remainingAmplitudes[nU] < this.threshold.low) return JU.b;
```

#### 916. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11399` → after: `L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11399) · [Before (L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11399)

```diff
-             if (void 0 === TO) throw new Error(`Number not found for x=${OO}, z=${DO}, thirdIndex=${MO}`);
+             if (void 0 === nU) throw new Error(`Number not found for x=${UU}, z=${jU}, thirdIndex=${eU}`);
```

#### 917. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11448` → after: `L11448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11448) · [Before (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11448)

```diff
-             if (void 0 === SO) throw new Error(`Number not found for x=${OO}, z=${DO}, thirdIndex=${MO}, fourthIndex=${TO}`);
+             if (void 0 === FU) throw new Error(`Number not found for x=${UU}, z=${jU}, thirdIndex=${eU}, fourthIndex=${nU}`);
```

#### 918. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11478` → after: `L11478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11478) · [Before (L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11478)

```diff
-       55939: (OO, DO, MO) => {
+       56187: (UU, jU, eU) => {
```

#### 919. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11480` → after: `L11480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11480) · [Before (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11480)

```diff
-           c: () => kO,
+           b: () => TU,
```

#### 920. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11482-L11486` → after: `L11482-L11486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11482-L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11482-L11486) · [Before (L11482-L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11482-L11486)

```diff
-           i: () => aO,
-           l: () => HO,
-           m: () => uO,
-           p: () => SO,
-           q: () => TO
+           h: () => wU,
+           j: () => OU,
+           k: () => KU,
+           o: () => FU,
+           s: () => nU
```

#### 921. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11499` → after: `L11499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11499) · [Before (L11499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11499)

```diff
-       55941: (OO, DO, MO) => {
+       56191: (UU, jU, eU) => {
```

#### 922. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11501-L11503` → after: `L11501-L11503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11501-L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11501-L11503) · [Before (L11501-L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11501-L11503)

```diff
-           c: () => SO,
-           g: () => TO,
-           k: () => kO,
+           e: () => FU,
+           h: () => nU,
+           j: () => TU,
```

#### 923. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11506` → after: `L11506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11506) · [Before (L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11506)

```diff
-           t: () => HO
+           q: () => OU
```

#### 924. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11525` → after: `L11525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11525) · [Before (L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11525)

```diff
-       3925: (OO, DO, MO) => {
+       4023: (UU, jU, eU) => {
```

#### 925. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11528-L11532` → after: `L11529-L11532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11529-L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11529-L11532) · [Before (L11528-L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11528-L11532)

```diff
-           f: () => HO,
-           i: () => TO,
-           m: () => uO,
-           q: () => IO,
-           t: () => SO
+           g: () => nU,
+           j: () => KU,
+           k: () => pU,
+           n: () => FU
```

#### 926. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11558` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11558) · [Before (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11558)

```diff
-             if (this.distribution = void 0, OO.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(OO)}`);
+             if (this.distribution = void 0, UU.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(UU)}`);
```

#### 927. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11563` → after: `L11563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11563) · [Before (L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11563)

```diff
-               if (DO.has(TO)) throw new Error(`Values must be unique: ${JSON.stringify(OO)}`);
+               if (jU.has(nU)) throw new Error(`Values must be unique: ${JSON.stringify(UU)}`);
```

#### 928. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11566` → after: `L11566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11566) · [Before (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11566)

```diff
-               if (HO <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(OO)}`);
+               if (OU <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(UU)}`);
```

#### 929. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11591` → after: `L11591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11591) · [Before (L11591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11591)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, OO > DO) throw new Error(`Min must be less than or equal to Max, but Min=${OO} and Max=${DO}`);
+             if (this.offset = void 0, this.multiplier = void 0, UU > jU) throw new Error(`Min must be less than or equal to Max, but Min=${UU} and Max=${jU}`);
```

#### 930. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11601` → after: `L11601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11601) · [Before (L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11601)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new IO(OO, DO, MO), !Number.isInteger(OO) || !Number.isInteger(DO)) throw new Error(`Min and Max must be integers, but Min=${OO} and Max=${DO}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new pU(UU, jU, eU), !Number.isInteger(UU) || !Number.isInteger(jU)) throw new Error(`Min and Max must be integers, but Min=${UU} and Max=${jU}`)
```

#### 931. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11617` → after: `L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11617) · [Before (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11617)

```diff
-       675: (OO, DO, MO) => {
+       783: (UU, jU, eU) => {
```

#### 932. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11619` → after: `L11619-L11620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11619-L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619-L11620) · [Before (L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619)

```diff
-           B: () => kO,
+           A: () => wU,
+           E: () => lU,
```

#### 933. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11622-L11628` → after: `L11625-L11628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11625-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11625-L11628) · [Before (L11622-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11622-L11628)

```diff
-           d: () => IO,
-           e: () => SO,
-           o: () => HO,
-           r: () => gO,
-           t: () => aO,
-           u: () => zO,
-           x: () => EO
+           f: () => pU,
+           g: () => FU,
+           s: () => OU,
+           w: () => AU
```

#### 934. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11630` → after: `L11630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11630) · [Before (L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11630)

```diff
-         var TO = MO(679);
+         var nU = eU(785);
```

#### 935. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11668` → after: `L11668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668)

```diff
-       679: (OO, DO, MO) => {
+       785: (UU, jU, eU) => {
```

#### 936. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11674` → after: `L11674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11674) · [Before (L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11674)

```diff
-       370: OO => {
+       442: UU => {
```

#### 937. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11679` → after: `L11679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11679) · [Before (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11679)

```diff
-         DO.keys = () => [], DO.resolve = DO, DO.id = 370, OO.exports = DO
+         jU.keys = () => [], jU.resolve = jU, jU.id = 442, UU.exports = jU
```

#### 938. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11702-L11709` → after: `L11702-L11709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11702-L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702-L11709) · [Before (L11702-L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702-L11709)

```diff
-   }, MO.f = {}, MO.e = OO => Promise.all(Object.keys(MO.f).reduce(((DO, TO) => (MO.f[TO](OO, DO), DO)), [])), MO.u = OO => "static/js/kq0h7." + (99 === OO ? "worldgenTables" : OO) + "." + {
-     99: "5beb5be1",
-     103: "8f3a4a0f",
-     104: "8e958678",
-     105: "c53bd40d",
-     106: "8bde4572",
-     107: "2efe5858",
-     108: "1aa10118"
+   }, eU.f = {}, eU.e = UU => Promise.all(Object.keys(eU.f).reduce(((jU, nU) => (eU.f[nU](UU, jU), jU)), [])), eU.u = UU => "static/js/a7xjci." + (99 === UU ? "worldgenTables" : UU) + "." + {
+     99: "824ce49d",
+     103: "bea93acf",
+     104: "57415343",
+     105: "3a6e0b58",
+     106: "24ab410f",
+     107: "8b09945e",
+     108: "43a9810a"
```

#### 939. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11786` → after: `L11786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11786) · [Before (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11786)

```diff
-       MO = DO < 0 ? this.length + DO : DO;
+       eU = jU < 0 ? this.length + jU : jU;
```

#### 940. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11801-L11803` → after: `L11801-L11803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11801-L11803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11801-L11803) · [Before (L11801-L11803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11801-L11803)

```diff
-     Hg: () => hO,
-     Ig: () => rO,
-     ID: () => cO,
+     AA: () => yU,
+     lA: () => iU,
+     le: () => gU,
```

#### 941. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11806-L11816` → after: `L11806-L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11806-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11806-L11816) · [Before (L11806-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11806-L11816)

```diff
-     FD: () => JO,
-     ug: () => BO,
-     kg: () => mO,
-     ag: () => FO,
-     Qg: () => tO,
-     Lg: () => oO,
-     gg: () => vO,
-     zg: () => VO,
-     Eg: () => bO,
-     Pg: () => GO,
-     xg: () => nO
+     We: () => QU,
+     JA: () => CU,
+     WA: () => mU,
+     aA: () => kU,
+     zA: () => sU,
+     fA: () => bU,
+     tA: () => MU,
+     HA: () => xU,
+     DA: () => vU,
+     RA: () => PU,
+     cA: () => dU
```

#### 942. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11823` → after: `L11823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11823) · [Before (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11823)

```diff
-   var aO = MO(45382),
+   var wU = eU(45693),
```

#### 943. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11859` → after: `L11859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11859) · [Before (L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11859)

```diff
-     return null === PO ? "not failed" : `${PO}: ${(OO=xO)instanceof Error?`${OO.name}: ${OO.message}`:String(OO)}`;
+     return null === WU ? "not failed" : `${WU}: ${(UU=aU)instanceof Error?`${UU.name}: ${UU.message}`:String(UU)}`;
```

#### 944. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11864` → after: `L11864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11864) · [Before (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11864)

```diff
-     if (!RO()) throw new Error(`Bloxd wasm is not ready (${jO()}): check isBloxdWasmReady() first`);
+     if (!NU()) throw new Error(`Bloxd wasm is not ready (${XU()}): check isBloxdWasmReady() first`);
```

#### 945. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11902` → after: `L11902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11902) · [Before (L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11902)

```diff
-       Eg: SO
+       DA: FU
```

#### 946. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11923` → after: `L11923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11923) · [Before (L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11923)

```diff
-     EO = "failed", PO = DO, xO = OO, XO = !1, console.error(`Bloxd wasm failed (${DO}):`, OO);
+     JU = "failed", WU = jU, aU = UU, zU = !1, console.error(`Bloxd wasm failed (${jU}):`, UU);
```

#### 947. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11942-L11943` → after: `L11942-L11943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11942-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11942-L11943) · [Before (L11942-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11942-L11943)

```diff
-       reserveUpFront: DO => OO().ag(DO),
-       reserveAhead: DO => OO().kg(DO),
+       reserveUpFront: jU => UU().aA(jU),
+       reserveAhead: jU => UU().WA(jU),
```

#### 948. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11945` → after: `L11945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11945) · [Before (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11945)

```diff
-         OO().Qg(DO)
+         UU().zA(jU)
```

#### 949. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11947` → after: `L11947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11947) · [Before (L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11947)

```diff
-       lowWater: () => dO[OO().ug()] ?? "none",
+       lowWater: () => hU[UU().JA()] ?? "none",
```

#### 950. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11970-L11972` → after: `L11970-L11972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11970-L11972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11970-L11972) · [Before (L11970-L11972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11970-L11972)

```diff
-       }(OO().Lg()),
-       takeBallast: () => OO().gg(),
-       takePressure: () => OO().zg()
+       }(UU().fA()),
+       takeBallast: () => UU().tA(),
+       takePressure: () => UU().HA()
```

#### 951. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11982` → after: `L11982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11982) · [Before (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11982)

```diff
-       pD.PLBF(OO, 0)
+       fj.wUzc(UU, 0)
```

#### 952. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11985` → after: `L11985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11985) · [Before (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11985)

```diff
-       const DO = QD(OO, pD.EoHk, pD.CsUY),
+       const jU = qj(UU, fj.HHqu, fj.TOn5),
```

#### 953. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11987` → after: `L11987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11987) · [Before (L11987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11987)

```diff
-       pD.NdpR(this.__wbg_ptr, DO, MO)
+       fj.CyVE(this.__wbg_ptr, jU, eU)
```

#### 954. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11990` → after: `L11990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11990) · [Before (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11990)

```diff
-       return pD.g9LU(this.__wbg_ptr) >>> 0
+       return fj.JvMj(this.__wbg_ptr) >>> 0
```

#### 955. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11993` → after: `L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11993) · [Before (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11993)

```diff
-       const OO = pD.PCDY();
+       const UU = fj.PkHT();
```

#### 956. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11997` → after: `L11997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11997) · [Before (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11997)

```diff
-       return pD.mYcw(this.__wbg_ptr) >>> 0
+       return fj.zzdl(this.__wbg_ptr) >>> 0
```

#### 957. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12000` → after: `L12000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12000) · [Before (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12000)

```diff
-       return pD.RpYE(this.__wbg_ptr) >>> 0
+       return fj.LSSB(this.__wbg_ptr) >>> 0
```

#### 958. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12003` → after: `L12003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003) · [Before (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003)

```diff
-       return pD.Vwzf(this.__wbg_ptr) >>> 0
+       return fj.In49(this.__wbg_ptr) >>> 0
```

#### 959. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12014` → after: `L12014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12014) · [Before (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12014)

```diff
-       pD.NVbd(OO, 0)
+       fj.giN8(UU, 0)
```

#### 960. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017` → after: `L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017) · [Before (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017)

```diff
-       return pD.E3wl(this.__wbg_ptr, OO) >>> 0
+       return fj.HGTy(this.__wbg_ptr, UU) >>> 0
```

#### 961. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12020` → after: `L12020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12020) · [Before (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12020)

```diff
-       return pD.Ng14(this.__wbg_ptr, OO) >>> 0
+       return fj.BYYw(this.__wbg_ptr, UU) >>> 0
```

#### 962. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12023` → after: `L12023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12023) · [Before (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12023)

```diff
-       const DO = pD.WIyZ(void 0 === (MO = OO) || null === MO ? Number.MAX_SAFE_INTEGER : OO >>> 0);
+       const jU = fj.tR7H(void 0 === (eU = UU) || null === eU ? Number.MAX_SAFE_INTEGER : UU >>> 0);
```

#### 963. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12028` → after: `L12028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12028) · [Before (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12028)

```diff
-       return pD.YsNh(this.__wbg_ptr) >>> 0
+       return fj.kh6G(this.__wbg_ptr) >>> 0
```

#### 964. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12031` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12031) · [Before (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12031)

```diff
-       return pD.bD3n(this.__wbg_ptr) >>> 0
+       return fj.aeON(this.__wbg_ptr) >>> 0
```

#### 965. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12034` → after: `L12034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12034) · [Before (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12034)

```diff
-       return pD.XgKg(this.__wbg_ptr, OO) >>> 0
+       return fj.i7ff(this.__wbg_ptr, UU) >>> 0
```

#### 966. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12039` → after: `L12039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12039) · [Before (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12039)

```diff
-     const MO = QD(OO, pD.EoHk, pD.CsUY),
+     const eU = qj(UU, fj.HHqu, fj.TOn5),
```

#### 967. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12041` → after: `L12041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12041) · [Before (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12041)

```diff
-       SO = pD.BahF(MO, TO, DO);
+       FU = fj.znSA(eU, nU, jU);
```

#### 968. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12046` → after: `L12046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12046) · [Before (L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12046)

```diff
-     pD.UpBn()
+     fj.hoQk()
```

#### 969. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12050` → after: `L12050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12050) · [Before (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12050)

```diff
-     return pD.LWHP() >>> 0
+     return fj.M4RS() >>> 0
```

#### 970. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12054` → after: `L12054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12054) · [Before (L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12054)

```diff
-     return 0 !== pD.ZvaJ(OO)
+     return 0 !== fj.lp0b(UU)
```

#### 971. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12058` → after: `L12058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12058) · [Before (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12058)

```diff
-     return 0 !== pD.AxxW(OO)
+     return 0 !== fj.EOtd(UU)
```

#### 972. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12062` → after: `L12062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12062) · [Before (L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12062)

```diff
-     pD.FuVH(OO)
+     fj.Bcv1(UU)
```

#### 973. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12066` → after: `L12066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12066) · [Before (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12066)

```diff
-     return pD.gmn8() >>> 0
+     return fj.mH7O() >>> 0
```

#### 974. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12070` → after: `L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12070) · [Before (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12070)

```diff
-     return pD.easn() >>> 0
+     return fj.YOWW() >>> 0
```

#### 975. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12074` → after: `L12074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12074) · [Before (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12074)

```diff
-     return 0 !== pD.zYdG()
+     return 0 !== fj.gYpZ()
```

#### 976. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12078` → after: `L12078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12078) · [Before (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12078)

```diff
-     return pD.Lc2T() >>> 0
+     return fj.dciL() >>> 0
```

#### 977. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12084` → after: `L12084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12084) · [Before (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12084)

```diff
-       const MO = pD.sDjV();
+       const eU = fj.CrTt();
```

#### 978. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12087` → after: `L12087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12087) · [Before (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12087)

```diff
-       pD.PMOI(OO, DO, 1)
+       fj.gGb5(UU, jU, 1)
```

#### 979. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12092` → after: `L12092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12092) · [Before (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12092)

```diff
-     pD.KBkJ(TD(OO))
+     fj.XqWU(nj(UU))
```

#### 980. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12098` → after: `L12098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12098) · [Before (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12098)

```diff
-       CKY5: {
+       m6ti: {
```

#### 981. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12100` → after: `L12100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12100) · [Before (L12100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12100)

```diff
-         QGdg: function(OO, DO) {
+         mNBY: function(UU, jU) {
```

#### 982. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12103` → after: `L12103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12103) · [Before (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12103)

```diff
-         eRXO: function(OO, DO) {
+         X3Q8: function(UU, jU) {
```

#### 983. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12106` → after: `L12106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12106) · [Before (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12106)

```diff
-         oyM1: function(OO) {
+         ourQ: function(UU) {
```

#### 984. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12109` → after: `L12109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12109) · [Before (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12109)

```diff
-         Tlfp: function(OO, DO) {
+         SwM6: function(UU, jU) {
```

#### 985. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12112` → after: `L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12112) · [Before (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12112)

```diff
-         h2Bd: function(OO) {
+         lzaf: function(UU) {
```

#### 986. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12122` → after: `L12122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12122) · [Before (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12122)

```diff
-     } : new FinalizationRegistry((OO => pD.PLBF(OO, 1))),
+     } : new FinalizationRegistry((UU => fj.wUzc(UU, 1))),
```

#### 987. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12126` → after: `L12126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12126) · [Before (L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12126)

```diff
-     } : new FinalizationRegistry((OO => pD.NVbd(OO, 1)));
+     } : new FinalizationRegistry((UU => fj.giN8(UU, 1)));
```

#### 988. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12203` → after: `L12203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12203) · [Before (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12203)

```diff
-     return XD = OO, pD = OO.exports, xD = DO, HD = null, pD.oFNZ(), pD
+     return zj = UU, fj = UU.exports, aj = jU, Oj = null, fj.dtWx(), fj
```

#### 989. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12227` → after: `L12227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12227) · [Before (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12227)

```diff
-         if (!OO.ok) throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching '${OO.url}'`);
+         if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
```

#### 990. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12257-L12258` → after: `L12257-L12258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12257-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12257-L12258) · [Before (L12257-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12257-L12258)

```diff
-       if (!RO()) throw new Error(`Bloxd wasm is not ready (${jO()}): check isBloxdWasmReady() first`);
-       if (ZO !== OO) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${DO}`)
+       if (!NU()) throw new Error(`Bloxd wasm is not ready (${XU()}): check isBloxdWasmReady() first`);
+       if (DU !== UU) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${jU}`)
```

#### 991. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12261` → after: `L12261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12261) · [Before (L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12261)

```diff
-   var sD = MO(675);
+   var Sj = eU(783);
```

#### 992. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12266` → after: `L12266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12266) · [Before (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12266)

```diff
-         IH: !1
+         KO: !1
```

#### 993. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12270` → after: `L12270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12270) · [Before (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12270)

```diff
-         IH: zO
+         KO: lU
```

#### 994. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12273` → after: `L12273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12273) · [Before (L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12273)

```diff
-       } = MO(56045), PO = function(OO, DO, MO) {
+       } = eU(56277), WU = function(UU, jU, eU) {
```

#### 995. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12275` → after: `L12275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12275) · [Before (L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12275)

```diff
-         for (const uO of OO.HH) YD(uO, MO);
+         for (const KU of UU.pO) Zj(KU, eU);
```

#### 996. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12278` → after: `L12278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12278) · [Before (L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12278)

```diff
-           HH: OO.HH,
+           pO: UU.pO,
```

#### 997. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12284` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12284) · [Before (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12284)

```diff
-           throw new Error(`Custom world-gen terrain "${TO.name}" is not in this generator's catalogue (${OO.length>0?OO.join(", "):"empty"})`)
+           throw new Error(`Custom world-gen terrain "${nU.name}" is not in this generator's catalogue (${UU.length>0?UU.join(", "):"empty"})`)
```

#### 998. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12289` → after: `L12289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12289) · [Before (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12289)

```diff
-               if (null !== OO.SH) throw new Error(`Custom world-gen terrain "${OO.name}" takes no options`);
+               if (null !== UU.OO) throw new Error(`Custom world-gen terrain "${UU.name}" takes no options`);
```

#### 999. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12293-L12294` → after: `L12293-L12294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12293-L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12293-L12294) · [Before (L12293-L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12293-L12294)

```diff
-             if (null !== OO.SH) try {
-               MO = JSON.parse(OO.SH)
+             if (null !== UU.OO) try {
+               eU = JSON.parse(UU.OO)
```

#### 1000. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12296` → after: `L12296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12296) · [Before (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12296)

```diff
-               throw new Error(`Custom world-gen terrain "${OO.name}" has invalid optionsJson: ${String(TO)}`, {
+               throw new Error(`Custom world-gen terrain "${UU.name}" has invalid optionsJson: ${String(nU)}`, {
```

#### 1001. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12303` → after: `L12303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12303) · [Before (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12303)

```diff
-           HH: OO.HH,
+           pO: UU.pO,
```

#### 1002. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12306` → after: `L12306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12306) · [Before (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12306)

```diff
-       }(null !== (QO = null === uO || void 0 === uO ? void 0 : uO.OH) && void 0 !== QO ? QO : null, kO, DO);
+       }(null !== (qU = null === KU || void 0 === KU ? void 0 : KU.eO) && void 0 !== qU ? qU : null, TU, jU);
```

#### 1003. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12308` → after: `L12308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12308) · [Before (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12308)

```diff
-       const xO = null !== (LO = null === uO || void 0 === uO ? void 0 : uO.layers) && void 0 !== LO ? LO : [];
+       const aU = null !== (uU = null === KU || void 0 === KU ? void 0 : KU.layers) && void 0 !== uU ? uU : [];
```

#### 1004. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12311` → after: `L12311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12311) · [Before (L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12311)

```diff
-         const MO = [...OO].sort(((OO, DO) => OO.wS - DO.wS));
+         const eU = [...UU].sort(((UU, jU) => UU.SF - jU.SF));
```

#### 1005. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12313` → after: `L12313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12313) · [Before (L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12313)

```diff
-           if (MO[TO].wS < MO[TO - 1].CS) throw new Error(`Custom world-gen layers overlap: [${MO[TO-1].wS}, ${MO[TO-1].CS}) and [${MO[TO].wS}, ${MO[TO].CS})`)
+           if (eU[nU].SF < eU[nU - 1].cF) throw new Error(`Custom world-gen layers overlap: [${eU[nU-1].SF}, ${eU[nU-1].cF}) and [${eU[nU].SF}, ${eU[nU].cF})`)
```

#### 1006. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12325` → after: `L12325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12325) · [Before (L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12325)

```diff
-         if (MO >= SO.wS && MO < SO.CS) return HO.getChunk(OO, DO, MO - SO.ZS, TO);
+         if (eU >= FU.SF && eU < FU.cF) return OU.getChunk(UU, jU, eU - FU.NF, nU);
```

#### 1007. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12343-L12344` → after: `L12343-L12344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12343-L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12343-L12344) · [Before (L12343-L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12343-L12344)

```diff
-     if (OO.wS >= OO.CS) throw new Error(`Custom world-gen layer has minY (${OO.wS}) >= maxY (${OO.CS})`);
-     if (OO.wS % sD.t !== 0 || OO.CS % sD.t !== 0 || OO.ZS % sD.t !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${sD.t}); got minY=${OO.wS}, maxY=${OO.CS}, groundY=${OO.ZS}`);
+     if (UU.SF >= UU.cF) throw new Error(`Custom world-gen layer has minY (${UU.SF}) >= maxY (${UU.cF})`);
+     if (UU.SF % Sj.A !== 0 || UU.cF % Sj.A !== 0 || UU.NF % Sj.A !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${Sj.A}); got minY=${UU.SF}, maxY=${UU.cF}, groundY=${UU.NF}`);
```

#### 1008. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12346-L12349` → after: `L12346-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12346-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12346-L12349) · [Before (L12346-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12346-L12349)

```diff
-         if (void 0 === (0, sD.x)(OO.jS, DO)) throw new Error(`Custom world-gen caves lavaPitBlock "${OO.jS}" not found in blockMetadata`);
-         if (OO.eS)
-           for (const MO of OO.eS) jD(MO, DO)
-       }(OO.sS, DO), 0 === OO.BS.length) throw new Error("Custom world-gen layer must have at least one biome");
+         if (void 0 === (0, Sj.H)(UU.BF, jU)) throw new Error(`Custom world-gen caves lavaPitBlock "${UU.BF}" not found in blockMetadata`);
+         if (UU.ZF)
+           for (const eU of UU.ZF) Xj(eU, jU)
+       }(UU.oF, jU), 0 === UU.kF.length) throw new Error("Custom world-gen layer must have at least one biome");
```

#### 1009. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12351` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12351) · [Before (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12351)

```diff
-     for (const TO of OO.BS) iD(TO, DO), MO += TO.frequency;
+     for (const nU of UU.kF) Bj(nU, jU), eU += nU.frequency;
```

#### 1010. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12353` → after: `L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12353) · [Before (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12353)

```diff
-     for (const TO of OO.VS) YD(TO, DO)
+     for (const nU of UU.PF) Zj(nU, jU)
```

#### 1011. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12359-L12361` → after: `L12359-L12361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12359-L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12359-L12361) · [Before (L12359-L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12359-L12361)

```diff
-       iS: TO,
-       YS: SO,
-       WS: HO
+       YF: nU,
+       IF: FU,
+       GF: OU
```

#### 1012. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12363-L12364` → after: `L12363-L12364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12363-L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12363-L12364) · [Before (L12363-L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12363-L12364)

```diff
-     if (void 0 === (0, sD.x)(MO, DO)) throw new Error(`Custom world-gen cave decoration blockName "${MO}" not found in blockMetadata`);
-     if (!TO && !SO && !HO) throw new Error(`Custom world-gen cave decoration "${MO}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (void 0 === (0, Sj.H)(eU, jU)) throw new Error(`Custom world-gen cave decoration blockName "${eU}" not found in blockMetadata`);
+     if (!nU && !FU && !OU) throw new Error(`Custom world-gen cave decoration "${eU}" must allow at least one of floor/walls/ceiling anchoring`);
```

#### 1013. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12367-L12368` → after: `L12367-L12368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12367-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12367-L12368) · [Before (L12367-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12367-L12368)

```diff
-     if (HO && eD(MO, "meta|rot1|top", DO), yD(OO.fS, MO, "fS"), yD(OO.NS, MO, "NS"), !Number.isInteger(OO.lS) || OO.lS < 0) throw new Error(`Custom world-gen cave decoration "${MO}" minPlacements must be a non-negative integer, got ${OO.lS}`);
-     if (!(0, sD.B)(OO.dS) && (yD(OO.dS.hS, MO, "depthRamp.deepClusterChance"), OO.dS.rS <= OO.dS.cS)) throw new Error(`Custom world-gen cave decoration "${MO}" deepY must be strictly smaller than shallowY, but ${OO.dS.rS} <= ${OO.dS.cS} `)
+     if (OU && oj(eU, "meta|rot1|top", jU), Ej(UU.hF, eU, "hF"), Ej(UU.VF, eU, "VF"), !Number.isInteger(UU.yF) || UU.yF < 0) throw new Error(`Custom world-gen cave decoration "${eU}" minPlacements must be a non-negative integer, got ${UU.yF}`);
+     if (!(0, Sj.I)(UU.iF) && (Ej(UU.iF.QF, eU, "depthRamp.deepClusterChance"), UU.iF.CF <= UU.iF.mF)) throw new Error(`Custom world-gen cave decoration "${eU}" deepY must be strictly smaller than shallowY, but ${UU.iF.CF} <= ${UU.iF.mF} `)
```

#### 1014. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12372-L12373` → after: `L12372-L12373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12372-L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12372-L12373) · [Before (L12372-L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12372-L12373)

```diff
-     const TO = `${OO}|${DO}`;
-     if (void 0 === (0, sD.x)(TO, MO)) throw new Error(`Custom world-gen cave decoration "${OO}" is missing directional variant "${TO}" required for wall/ceiling anchoring`)
+     const nU = `${UU}|${jU}`;
+     if (void 0 === (0, Sj.H)(nU, eU)) throw new Error(`Custom world-gen cave decoration "${UU}" is missing directional variant "${nU}" required for wall/ceiling anchoring`)
```

#### 1015. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12377` → after: `L12377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12377) · [Before (L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12377)

```diff
-     if (OO < 0 || OO > 1) throw new Error(`Custom world-gen cave decoration "${DO}" ${MO} must be in [0, 1], got ${OO}`)
+     if (UU < 0 || UU > 1) throw new Error(`Custom world-gen cave decoration "${jU}" ${eU} must be in [0, 1], got ${UU}`)
```

#### 1016. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12381-L12387` → after: `L12381-L12387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12381-L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12381-L12387) · [Before (L12381-L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12381-L12387)

```diff
-     if (OO.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${OO.frequency}`);
-     if (void 0 === (0, sD.x)(OO.FS, DO)) throw new Error(`Custom world-gen biome topsoilBlock "${OO.FS}" not found in blockMetadata`);
-     if (void 0 === (0, sD.x)(OO.tS, DO)) throw new Error(`Custom world-gen biome lowsoilBlock "${OO.tS}" not found in blockMetadata`);
-     if (0 === OO.oS.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const MO of OO.oS) {
-       if (MO.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${MO.frequency}`);
-       if (void 0 === (0, sD.x)(MO.blockName, DO)) throw new Error(`Custom world-gen biome stoneType blockName "${MO.blockName}" not found in blockMetadata`)
+     if (UU.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${UU.frequency}`);
+     if (void 0 === (0, Sj.H)(UU.bF, jU)) throw new Error(`Custom world-gen biome topsoilBlock "${UU.bF}" not found in blockMetadata`);
+     if (void 0 === (0, Sj.H)(UU.MF, jU)) throw new Error(`Custom world-gen biome lowsoilBlock "${UU.MF}" not found in blockMetadata`);
+     if (0 === UU.xF.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const eU of UU.xF) {
+       if (eU.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${eU.frequency}`);
+       if (void 0 === (0, Sj.H)(eU.blockName, jU)) throw new Error(`Custom world-gen biome stoneType blockName "${eU.blockName}" not found in blockMetadata`)
```

#### 1017. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12392-L12396` → after: `L12392-L12396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12392-L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12392-L12396) · [Before (L12392-L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12392-L12396)

```diff
-     if (void 0 === (0, sD.x)(OO.blockName, DO)) throw new Error(`Custom world-gen ore blockName "${OO.blockName}" not found in blockMetadata`);
-     if (OO.radius < 0) throw new Error(`Custom world-gen ore "${OO.blockName}" radius must be >= 0, got ${OO.radius}`);
-     if (OO.GS <= 0) throw new Error(`Custom world-gen ore "${OO.blockName}" minDistBetweenDeposits must be > 0, got ${OO.GS}`);
-     if (OO.wS > OO.CS) throw new Error(`Custom world-gen ore "${OO.blockName}" minY (${OO.wS}) must be <= maxY (${OO.CS})`);
-     if (OO.nS < 0 || OO.nS > 1) throw new Error(`Custom world-gen ore "${OO.blockName}" spawnChance must be in [0, 1], got ${OO.nS}`)
+     if (void 0 === (0, Sj.H)(UU.blockName, jU)) throw new Error(`Custom world-gen ore blockName "${UU.blockName}" not found in blockMetadata`);
+     if (UU.radius < 0) throw new Error(`Custom world-gen ore "${UU.blockName}" radius must be >= 0, got ${UU.radius}`);
+     if (UU.UO <= 0) throw new Error(`Custom world-gen ore "${UU.blockName}" minDistBetweenDeposits must be > 0, got ${UU.UO}`);
+     if (UU.SF > UU.cF) throw new Error(`Custom world-gen ore "${UU.blockName}" minY (${UU.SF}) must be <= maxY (${UU.cF})`);
+     if (UU.jO < 0 || UU.jO > 1) throw new Error(`Custom world-gen ore "${UU.blockName}" spawnChance must be in [0, 1], got ${UU.jO}`)
```

#### 1018. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12402-L12405` → after: `L12402-L12405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12402-L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12402-L12405) · [Before (L12402-L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12402-L12405)

```diff
-       GS: 10,
-       wS: -98,
-       CS: -78,
-       nS: .4
+       UO: 10,
+       SF: -98,
+       cF: -78,
+       jO: .4
```

#### 1019. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12410-L12413` → after: `L12410-L12413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12410-L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12410-L12413) · [Before (L12410-L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12410-L12413)

```diff
-       GS: 6,
-       wS: -40,
-       CS: 20,
-       nS: .6
+       UO: 6,
+       SF: -40,
+       cF: 20,
+       jO: .6
```

#### 1020. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12417-L12420` → after: `L12417-L12420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12417-L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12417-L12420) · [Before (L12417-L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12417-L12420)

```diff
-       GS: 10,
-       wS: -75,
-       CS: -55,
-       nS: .4
+       UO: 10,
+       SF: -75,
+       cF: -55,
+       jO: .4
```

#### 1021. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12424` → after: `L12424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12424) · [Before (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12424)

```diff
-       SH: null
+       OO: null
```

#### 1022. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12427` → after: `L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12427) · [Before (L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12427)

```diff
-     [WD]: () => MO(55915).b
+     [rj]: () => eU(56164).e
```

#### 1023. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12451` → after: `L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12451) · [Before (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12451)

```diff
-       if (!tD.includes(DO)) throw new Error(`Invalid port offset "${OO}". Must be one of: ${tD.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!sj.includes(jU)) throw new Error(`Invalid port offset "${UU}". Must be one of: ${sj.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 1024. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12529` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12529) · [Before (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12529)

```diff
-     const DO = BD() ? bD : GD;
+     const jU = Cj() ? vj : Pj;
```

#### 1025. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12951` → after: `L12951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12951) · [Before (L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12951)

```diff
-     if (SM.has(OO)) throw new Error(`Duplicate leave code: ${OO}`);
+     if (Fe.has(UU)) throw new Error(`Duplicate leave code: ${UU}`);
```

#### 1026. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12975` → after: `L12975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12975) · [Before (L12975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12975)

```diff
-     return OO === DO ? HO + TO * TO <= OO * OO : OO > DO ? Math.abs(TO) <= DO && HO + TO * TO <= OO * OO : HO <= OO * OO && HO + TO * TO <= DO * DO
+     return UU === jU ? OU + nU * nU <= UU * UU : UU > jU ? Math.abs(nU) <= jU && OU + nU * nU <= UU * UU : OU <= UU * UU && OU + nU * nU <= jU * jU
```

#### 1027. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12993` → after: `L12993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12993) · [Before (L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12993)

```diff
-     const OO = Promise.all([MO.e(104), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(99)]).then((() => MO(56032))).then((OO => {
+     const UU = Promise.all([eU.e(104), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(99)]).then((() => eU(56268))).then((UU => {
```

#### 1028. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13036` → after: `L13036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13036) · [Before (L13036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13036)

```diff
-               reason: `its memory stats trapped (${String(DO)})`
+               reason: `its memory stats trapped (${String(jU)})`
```

#### 1029. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13042` → after: `L13042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13042) · [Before (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13042)

```diff
-               const MO = kO.Cg();
+               const eU = TU.rA();
```

#### 1030. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13045` → after: `L13045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13045) · [Before (L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13045)

```diff
-                 return String.fromCharCode(...new Uint8Array(iO().buffer, OO.Zg(), 32))
+                 return String.fromCharCode(...new Uint8Array(BU().buffer, UU.YA(), 32))
```

#### 1031. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13058` → after: `L13058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13058) · [Before (L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13058)

```diff
-               IO = xO.UL, LO = new Uint16Array(IO * IO * IO),
+               pU = aU.ou, uU = new Uint16Array(pU * pU * pU),
```

#### 1032. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13067` → after: `L13067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13067) · [Before (L13067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13067)

```diff
-                           reason: `the memory ceiling was not set (${String(TO)})`
+                           reason: `the memory ceiling was not set (${String(nU)})`
```

#### 1033. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13071` → after: `L13071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13071) · [Before (L13071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13071)

```diff
-                         kO = new(UD().Hg)
+                         TU = new(Lj().AA)
```

#### 1034. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13075` → after: `L13075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13075) · [Before (L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13075)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(TO)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(nU)})`
```

#### 1035. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13085` → after: `L13085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13085) · [Before (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13085)

```diff
-                           reason: `${QM} (${String(DO)})`
+                           reason: `${qe} (${String(jU)})`
```

#### 1036. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13090` → after: `L13090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13090) · [Before (L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13090)

```diff
-                       reason: `wasm did not start (${eO()})`
+                       reason: `wasm did not start (${oU()})`
```

#### 1037. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13094` → after: `L13094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13094) · [Before (L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13094)

```diff
-                     reason: `chunk size ${IO} is not the encoder's 32`
+                     reason: `chunk size ${pU} is not the encoder's 32`
```

#### 1038. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13105-L13106` → after: `L13105-L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13105-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13105-L13106) · [Before (L13105-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13105-L13106)

```diff
-                 aO = new AD(IO, uO.blockMetadata, uO.itemMetadata, OO.LS, !1, OO.gS, OO.xS, TO, PO, {
-                   IH: OO.IH
+                 wU = new cj(pU, KU.blockMetadata, KU.itemMetadata, UU.fF, !1, UU.tF, UU.DF, nU, WU, {
+                   KO: UU.KO
```

#### 1039. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13132` → after: `L13132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13132) · [Before (L13132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13132)

```diff
-                     const MO = OO.Kg(),
+                     const eU = UU.IA(),
```

#### 1040. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13134` → after: `L13134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13134) · [Before (L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13134)

```diff
-                       SO = DO.byteLength >= TO ? DO : new ArrayBuffer(TO),
+                       FU = jU.byteLength >= nU ? jU : new ArrayBuffer(nU),
```

#### 1041. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13137` → after: `L13137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13137) · [Before (L13137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13137)

```diff
-                     return IO.set(new Uint8Array(HO, OO.Zg(), cD)), IO.set(new Uint8Array(HO, OO.Ug(), MO), cD), {
+                     return pU.set(new Uint8Array(OU, UU.YA(), gj)), pU.set(new Uint8Array(OU, UU.hA(), eU), gj), {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   56572: (OO, DO, MO) => {
+   56794: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6-L7)

```diff
-       d: () => HO,
-       g: () => SO
+       c: () => OU,
+       d: () => FU
```

#### 3. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L24)

```diff
-   41217: (OO, DO, MO) => {
+   41657: (UU, jU, eU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L26)

```diff
-       b: () => SO
+       c: () => FU
```

#### 5. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L64)

```diff
-           if (DO > 0 && MO.searchParams.set("cache-bust", `${Date.now()}-${DO}`), await this.fetchWhole(MO, OO)) return this.scriptUrl = MO, !0;
+           if (jU > 0 && eU.searchParams.set("cache-bust", `${Date.now()}-${jU}`), await this.fetchWhole(eU, UU)) return this.scriptUrl = eU, !0;
```

#### 6. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L106)

```diff
-   56564: (OO, DO, MO) => {
+   56788: (UU, jU, eU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L114-L115` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L114-L115) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L114-L115)

```diff
-     var TO = MO(56572);
-     const SO = new(MO(41217).b)(new URL(MO.p + MO.u(100), MO.b), {
+     var nU = eU(56794);
+     const FU = new(eU(41657).c)(new URL(eU.p + eU.u(100), eU.b), {
```

#### 8. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L139)

```diff
-       return (0, TO.d)(SO.start())
+       return (0, nU.c)(FU.start())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/yesNoDebug.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/yesNoDebug.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446)

#### 1. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L4)

```diff
-   7608: (OO, DO, MO) => {
+   7841: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L8-L10)

```diff
-     var TO = MO(18),
-       SO = MO(7615),
-       HO = MO(1687);
+     var nU = eU(22),
+       FU = eU(7849),
+       OU = eU(1731);
```

#### 3. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L22)

```diff
-       return 0 === OO.count ? "reqs=0" : `reqs=${OO.count} top=${OO.topBusy?"busy":"ready"}`
+       return 0 === UU.count ? "reqs=0" : `reqs=${UU.count} top=${UU.topBusy?"busy":"ready"}`
```

#### 4. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L29)

```diff
-       return MO ? `${DO}.${MO}` : DO
+       return eU ? `${jU}.${eU}` : jU
```

#### 5. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L45)

```diff
-         textEntry: (0, SO.h)(OO.target) || PO(OO.target),
+         textEntry: (0, FU.f)(UU.target) || WU(UU.target),
```

#### 6. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L64)

```diff
-               DO < kO && (DO += 1, OO.log(DO === kO ? `${MO} (last line this page)` : MO))
+               jU < TU && (jU += 1, UU.log(jU === TU ? `${eU} (last line this page)` : eU))
```

#### 7. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L68)

```diff
-               return DO.count !== MO && (gO(`requests ${MO}->${DO.count}`), DO.count > MO && (SO = !1), 0 === DO.count && (TO = OO.now()), MO = DO.count), DO
+               return jU.count !== eU && (AU(`requests ${eU}->${jU.count}`), jU.count > eU && (FU = !1), 0 === jU.count && (nU = UU.now()), eU = jU.count), jU
```

#### 8. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L75)

```diff
-               return DO > 0 && OO.push(`+${DO} in a text field`), OO.length > 0 ? OO.join(",") : "none"
+               return jU > 0 && UU.push(`+${jU} in a text field`), UU.length > 0 ? UU.join(",") : "none"
```

#### 9. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L97)

```diff
-                 pO = DO.textEntry ? `${DO.code} in a text field` : `${DO.code} key=${DO.key}`,
+                 fU = jU.textEntry ? `${jU.code} in a text field` : `${jU.code} key=${jU.key}`,
```

#### 10. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L100)

```diff
-                 gO(`down ${pO}${DO.textEntry?"":` mods=${QO(DO)}`} held=${wO}${DO.repeat?" repeat":""} trusted=${DO.trusted?1:0} target=${DO.target} active=${XO} locked=${kO?1:0} focused=${xO?1:0} ${LO(IO)} window=${TO.reachedWindow?1:0} prevented=${TO.prevented?1:0}`)
+                 AU(`down ${fU}${jU.textEntry?"":` mods=${qU(jU)}`} held=${tU}${jU.repeat?" repeat":""} trusted=${jU.trusted?1:0} target=${jU.target} active=${zU} locked=${TU?1:0} focused=${aU?1:0} ${uU(pU)} window=${nU.reachedWindow?1:0} prevented=${nU.prevented?1:0}`)
```

#### 11. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L103)

```diff
-                 gO(`after ${DO.code} reqs ${IO.count}->${OO.count}${OO.count>0?" top="+(OO.topBusy?"busy":"ready"):""}`)
+                 AU(`after ${jU.code} reqs ${pU.count}->${UU.count}${UU.count>0?" top="+(UU.topBusy?"busy":"ready"):""}`)
```

#### 12. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L110-L111)

```diff
-                 SO = MO ? ` after=${Math.round(OO.now()-MO.at)}ms repeats=${MO.repeats}` : " (down unheard)";
-               gO(`up ${TO}${SO} mods=${QO(DO)} held=${PO()}`)
+                 FU = eU ? ` after=${Math.round(UU.now()-eU.at)}ms repeats=${eU.repeats}` : " (down unheard)";
+               AU(`up ${nU}${FU} mods=${qU(jU)} held=${WU()}`)
```

#### 13. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L114)

```diff
-               EO() && gO(`publish ${DO} held=${PO()} ${LO(OO.requests())}`)
+               JU() && AU(`publish ${jU} held=${WU()} ${uU(UU.requests())}`)
```

#### 14. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L117)

```diff
-               gO(`press on request held=${PO()} ${LO(zO())}`)
+               AU(`press on request held=${WU()} ${uU(lU())}`)
```

#### 15. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L120-L122` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L120-L122) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L120-L122)

```diff
-               HO.size > 0 && EO() && gO(`blur held=${PO()}`), HO.clear()
-             },
-             fL: () => {
+               OU.size > 0 && JU() && AU(`blur held=${WU()}`), OU.clear()
+             },
+             yu: () => {
```

#### 16. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L128)

```diff
-             (0, HO.f)("yesno", OO)
+             (0, OU.h)("yesno", UU)
```

#### 17. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L177)

```diff
-       for (const HO of ["XKeyPressed", "YKeyPressed"]) TO.k.subscribe(HO, (() => {
+       for (const OU of ["XKeyPressed", "YKeyPressed"]) nU.m.subscribe(OU, (() => {
```

#### 18. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L181)

```diff
-         MO.fL()
+         eU.yu()
```

#### 19. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L185)

```diff
-   7615: (OO, DO, MO) => {
+   7849: (UU, jU, eU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L187-L189` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L187-L189) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L187-L189)

```diff
-       d: () => uO,
-       h: () => IO,
-       k: () => aO
+       c: () => KU,
+       f: () => pU,
+       g: () => wU
```

#### 21. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L191-L192` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L191-L192) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L191-L192)

```diff
-     var TO = MO(4205),
-       SO = MO(4209);
+     var nU = eU(4301),
+       FU = eU(4307);
```

#### 22. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L203)

```diff
-           SO !== DO && (DO = SO, OO(TO.i.UiCapture, TO.w.Keyboard, 0, 0, SO ? TO.w.Keyboard : 0))
+           FU !== jU && (jU = FU, UU(nU.j.UiCapture, nU.x.Keyboard, 0, 0, FU ? nU.x.Keyboard : 0))
```

#### 23. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L227)

```diff
-       kO.set(TO, (null !== (MO = kO.get(TO)) && void 0 !== MO ? MO : 0) & ~OO | DO & OO);
+       TU.set(nU, (null !== (eU = TU.get(nU)) && void 0 !== eU ? eU : 0) & ~UU | jU & UU);
```

#### 24. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/yesNoDebug.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/yesNoDebug.js#L230)

```diff
-       return (0, SO.w)(OO, HO & OO)
+       return (0, FU.s)(UU, OU & UU)
```

## `bloxd.io` · `bundles/bloxd.io/main.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/main.js` (2269 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1. `bundles/bloxd.io/main.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1)

```diff
- /*! For license information please see kq0h7.main.48001e13.js.LICENSE.txt */
+ /*! For license information please see a7xjci.main.ad8fa6df.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/main.js` (Changed code · before: `L3` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L3) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L3)

```diff
-     var OO = [, , , , , , (OO, DO, MO) => {
+     var UU = [, , , , , , , , (UU, jU, eU) => {
```

#### 3. `bundles/bloxd.io/main.js` (Changed code · before: `L5` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L5-L6) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L5)

```diff
-             A: () => SO,
+             $: () => wU,
+             B: () => uU,
```

#### 4. `bundles/bloxd.io/main.js` (Changed code · before: `L10-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L11-L15) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L10-L15)

```diff
-             I: () => cO,
-             K: () => KO,
-             O: () => gO,
-             S: () => ZO,
-             T: () => WO,
-             X: () => QO,
+             J: () => AU,
+             M: () => DU,
+             N: () => rU,
+             R: () => qU,
+             U: () => GU,
```

#### 5. `bundles/bloxd.io/main.js` (Changed code · before: `L18-L21` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L19-L21) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L18-L21)

```diff
-             b: () => EO,
-             eb: () => CO,
-             f: () => xO,
-             ib: () => aO,
+             bb: () => nU,
+             e: () => JU,
+             i: () => aU,
```

#### 6. `bundles/bloxd.io/main.js` (Changed code · before: `L25` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L24) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L25)

```diff
-             kb: () => TO,
+             n: () => KU,
```

#### 7. `bundles/bloxd.io/main.js` (Changed code · before: `L29` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L27-L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L29)

```diff
-             w: () => JO
+             u: () => QU,
+             w: () => FU,
+             z: () => lU
```

#### 8. `bundles/bloxd.io/main.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L141)

```diff
-         }, , (OO, DO, MO) => {
+         }, , , , (UU, jU, eU) => {
```

#### 9. `bundles/bloxd.io/main.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L143)

```diff
-             e: () => kO
+             d: () => TU
```

#### 10. `bundles/bloxd.io/main.js` (Changed code · before: `L145-L147` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L145-L147) · [Before (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L145-L147)

```diff
-           var TO = MO(13),
-             SO = MO(1131),
-             HO = MO(1137);
+           var nU = eU(15),
+             FU = eU(1196),
+             OU = eU(1202);
```

#### 11. `bundles/bloxd.io/main.js` (Changed code · before: `L172-L173` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L172-L173) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L172-L173)

```diff
-           })), "VConsole" in window && (0, SO.d)(), (0, HO.e)()
-         }, , , , , (OO, DO, MO) => {
+           })), "VConsole" in window && (0, FU.b)(), (0, OU.e)()
+         }, , , (UU, jU, eU) => {
```

#### 12. `bundles/bloxd.io/main.js` (Changed code · before: `L176-L179` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L176-L179) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L176-L179)

```diff
-             g: () => ND,
-             i: () => fD,
-             l: () => WD,
-             n: () => lD
+             h: () => Ij,
+             j: () => Yj,
+             m: () => rj,
+             p: () => Gj
```

#### 13. `bundles/bloxd.io/main.js` (Changed code · before: `L181-L186` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L181-L186) · [Before (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L181-L186)

```diff
-           var TO = MO(18),
-             SO = MO(383),
-             HO = MO(390),
-             IO = MO(27),
-             uO = MO(54),
-             kO = MO(25),
+           var nU = eU(22),
+             FU = eU(460),
+             OU = eU(474),
+             pU = eU(32),
+             KU = eU(68),
+             TU = eU(29),
```

#### 14. `bundles/bloxd.io/main.js` (Changed code · before: `L188-L200` → after: `L188-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L188-L196) · [Before (L188-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L188-L200)

```diff
-             QO = MO(63),
-             LO = MO(80),
-             gO = MO(96),
-             zO = MO(890),
-             EO = MO(945),
-             PO = MO(957),
-             xO = MO(960),
-             XO = MO(964),
-             pO = MO(983),
-             wO = MO(994),
-             CO = MO(720),
-             ZO = MO(741),
-             KO = MO(1e3),
+             qU = eU(70),
+             uU = eU(91),
+             AU = eU(113),
+             lU = eU(969),
+             JU = eU(1019),
+             WU = eU(1028),
+             aU = eU(1030),
+             zU = eU(1032),
+             fU = eU(1054),
```

#### 15. `bundles/bloxd.io/main.js` (Changed code · before: `L202-L205` → after: `L198-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L198-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L198-L205) · [Before (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L202-L205)

```diff
-             sO = MO(1064),
-             AO = MO(750),
-             RO = MO(1071);
-           const jO = new RO.d({
+             HU = eU(823),
+             DU = eU(839),
+             RU = eU(1070),
+             LU = eU(1140),
+             SU = eU(1143),
+             cU = eU(847),
+             NU = eU(1152);
+           const XU = new NU.c({
```

#### 16. `bundles/bloxd.io/main.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L213)

```diff
-                 return OO >= 0 && OO < 1 ? (0, AO.e)({
+                 return UU >= 0 && UU < 1 ? (0, cU.d)({
```

#### 17. `bundles/bloxd.io/main.js` (Changed code · before: `L223-L224` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L223-L224) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L223-L224)

```diff
-           var eO = MO(1105),
-             yO = MO(1121);
+           var oU = eU(1171),
+             EU = eU(1187);
```

#### 18. `bundles/bloxd.io/main.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L233)

```diff
-               cameraFOVPortrait: (0, yO.s)(),
+               cameraFOVPortrait: (0, EU.p)(),
```

#### 19. `bundles/bloxd.io/main.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L243)

```diff
-           var fO, NO, lO, dO, qO, hO, rO, cO, JO, BO, mO, FO, tO, oO, vO, VO, bO, GO, nO, OD, DD, MD, TD, SD, HD, ID, uD, kD, aD, QD, LD, gD, zD, ED, PD, xD, XD, pD, wD, CD = MO(1123);
+           var YU, IU, GU, hU, VU, yU, iU, gU, QU, CU, mU, kU, sU, bU, MU, xU, vU, PU, dU, Uj, jj, ej, nj, Fj, Oj, pj, Kj, Tj, wj, qj, uj, Aj, lj, Jj, Wj, aj, zj, fj, tj, Hj = eU(1194);
```

#### 20. `bundles/bloxd.io/main.js` (Changed code · before: `L247-L248` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L247-L248) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L247-L248)

```diff
-             if (KO.g) return "webgl_holdback";
-             if (KO.q && !(0, XO.F)() && !(0, PO.b)() && !(0, EO.c)()) return "win_old_chromium";
+             if (RU.e) return "webgl_holdback";
+             if (RU.p && !(0, zU.J)() && !(0, WU.d)() && !(0, JU.d)()) return "win_old_chromium";
```

#### 21. `bundles/bloxd.io/main.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L250)

```diff
-             return null !== OO ? OO : KO.i && !0 === IO.g.getItem(CO.F) ? "intel_gen9" : (0, KO.d)(IO.g.getItem(CO.E)) ? "gpu_class_webgl" : !0 === IO.g.getItem(CO.L) ? "gpu_wasm_arm" : (0, XO.F)() ? "off_after_loss" : (0, PO.b)() ? "few_wasm_memories" : (0, EO.c)() ? "firefox_14 … [truncated]
+             return null !== UU ? UU : RU.h && !0 === pU.g.getItem(HU.T) ? "intel_gen9" : (0, RU.b)(pU.g.getItem(HU.R)) ? "gpu_class_webgl" : !0 === pU.g.getItem(HU.X) ? "gpu_wasm_arm" : (0, zU.J)() ? "off_after_loss" : (0, WU.d)() ? "few_wasm_memories" : (0, JU.d)() ? "firefox_14 … [truncated]
```

#### 22. `bundles/bloxd.io/main.js` (Changed code · before: `L254-L256` → after: `L254-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L254-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L254-L256) · [Before (L254-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L254-L256)

```diff
-             const OO = (0, ZO.f)(),
-               DO = IO.g.getItem(CO.H);
-             return !0 === DO || "failed" === OO && (0, ZO.n)() && !1 !== DO ? (0, ZO.j)(OO) : null
+             const UU = (0, DU.h)(),
+               jU = pU.g.getItem(HU.V);
+             return !0 === jU || "failed" === UU && (0, DU.w)() && !1 !== jU ? (0, DU.s)(UU) : null
```

#### 23. `bundles/bloxd.io/main.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L259-L260) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L259-L260)

```diff
-           const AD = KO.m && null === sD;
-           let RD = null === IO.g.getItem(SO.Bc);
+           const cj = RU.l && null === Sj;
+           let Nj = null === pU.g.getItem(FU.wc);
```

#### 24. `bundles/bloxd.io/main.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L274)

```diff
-             musicVolume: null !== (fO = IO.g.getItem("musicVol")) && void 0 !== fO ? fO : .5,
+             musicVolume: null !== (YU = pU.g.getItem("musicVol")) && void 0 !== YU ? YU : .5,
```

#### 25. `bundles/bloxd.io/main.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L293)

```diff
-               return "boolean" === typeof OO ? OO : null
+               return "boolean" === typeof UU ? UU : null
```

#### 26. `bundles/bloxd.io/main.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L307) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L307)

```diff
-             purchaseProtectionPrompt: (0, CD.d)(),
+             purchaseProtectionPrompt: (0, Hj.b)(),
```

#### 27. `bundles/bloxd.io/main.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L309)

```diff
-             enabledDebugFeatures: null !== (lO = IO.g.getItem("enabledDebugFeatures")) && void 0 !== lO ? lO : {},
+             enabledDebugFeatures: null !== (GU = pU.g.getItem("enabledDebugFeatures")) && void 0 !== GU ? GU : {},
```

#### 28. `bundles/bloxd.io/main.js` (Changed code · before: `L327` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L327) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L327)

```diff
-                 return null !== (OO = UO.b.find((OO => OO === DO))) && void 0 !== OO ? OO : "toastAndTray"
+                 return null !== (UU = LU.e.find((UU => UU === jU))) && void 0 !== UU ? UU : "toastAndTray"
```

#### 29. `bundles/bloxd.io/main.js` (Changed code · before: `L329-L330` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L329-L330) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L329-L330)

```diff
-               touchscreenSensitivity: null !== (cO = IO.g.getItem("touchscreenSensitivity")) && void 0 !== cO ? cO : 150,
-               mouseSensitivity: null !== (JO = IO.g.getItem("mouseSensitivity")) && void 0 !== JO ? JO : 15,
+               touchscreenSensitivity: null !== (gU = pU.g.getItem("touchscreenSensitivity")) && void 0 !== gU ? gU : 150,
+               mouseSensitivity: null !== (QU = pU.g.getItem("mouseSensitivity")) && void 0 !== QU ? QU : 15,
```

#### 30. `bundles/bloxd.io/main.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L344)

```diff
-               fogChunkDistance: null !== (TD = IO.g.getItem("fogChunkDistance")) && void 0 !== TD ? TD : 2,
+               fogChunkDistance: null !== (nj = pU.g.getItem("fogChunkDistance")) && void 0 !== nj ? nj : 2,
```

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L347)

```diff
-               ambientLightIntensity: null !== (ID = IO.g.getItem("ambientLightIntensity")) && void 0 !== ID ? ID : .5,
+               ambientLightIntensity: null !== (pj = pU.g.getItem("ambientLightIntensity")) && void 0 !== pj ? pj : .5,
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L351-L352` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L351-L352) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L351-L352)

```diff
-               useWebGpu: null !== (uD = IO.g.getItem(SO.Bc)) && void 0 !== uD ? uD : AD,
-               pixelScale: null !== (kD = IO.g.getItem("pixelScale")) && void 0 !== kD ? kD : (0, gO.getDeviceDefaultPixelScale)(),
+               useWebGpu: null !== (Kj = pU.g.getItem(FU.wc)) && void 0 !== Kj ? Kj : cj,
+               pixelScale: null !== (Tj = pU.g.getItem("pixelScale")) && void 0 !== Tj ? Tj : (0, AU.getDeviceDefaultPixelScale)(),
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L354)

```diff
-               uiSize: null !== (QD = IO.g.getItem("uiSize")) && void 0 !== QD ? QD : 1,
+               uiSize: null !== (qj = pU.g.getItem("uiSize")) && void 0 !== qj ? qj : 1,
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L360)

```diff
-               clipDurationSeconds: null !== (xD = IO.g.getItem("clipDurationSeconds")) && void 0 !== xD ? xD : sO.f,
+               clipDurationSeconds: null !== (aj = pU.g.getItem("clipDurationSeconds")) && void 0 !== aj ? aj : SU.e,
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L376) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L376)

```diff
-                     return [MO, null !== (DO = IO.g.getItem(MO)) && void 0 !== DO ? DO : TO]
+                     return [eU, null !== (jU = pU.g.getItem(eU)) && void 0 !== jU ? jU : nU]
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L378)

```diff
-                 return DO.cameraFOVPortrait = (0, yO.p)(), SO.Vb.includes(DO.joystickMode) || (console.warn("Dropping stored joystick mode", DO.joystickMode), IO.g.removeItem("joystickMode"), DO.joystickMode = OO.joystickMode), DO
+                 return jU.cameraFOVPortrait = (0, EU.n)(), FU.Hb.includes(jU.joystickMode) || (console.warn("Dropping stored joystick mode", jU.joystickMode), pU.g.removeItem("joystickMode"), jU.joystickMode = UU.joystickMode), jU
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L386)

```diff
-             const MO = null !== (DO = IO.g.getItem(xO.d)) && void 0 !== DO ? DO : (0, zO.j)();
+             const eU = null !== (jU = pU.g.getItem(aU.e)) && void 0 !== jU ? jU : (0, lU.g)();
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L396)

```diff
-             return null !== IO.g.getItem(xO.d)
+             return null !== pU.g.getItem(aU.e)
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L402)

```diff
-               for (const DO in OO) TO.k.kL(`appManagerUpdated|${DO}`, OO[DO])
+               for (const jU in UU) nU.m.Au(`appManagerUpdated|${jU}`, UU[jU])
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L416)

```diff
-               for (const SO in OO)(0, HO.Ad)(jD[SO], OO[SO]) || (DO[SO] = OO[SO], MO = !0);
+               for (const FU in UU)(0, OU.od)(Xj[FU], UU[FU]) || (jU[FU] = UU[FU], eU = !0);
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L423)

```diff
-                 IO.g.setItem("UseProfanityFilter", OO.useProfanityFilter), IO.g.setItem("showChat", OO.showChat), IO.g.setItem("showNewItemIndicator", OO.showNewItemIndicator), IO.g.setItem("showFriendOnlineToasts", OO.showFriendOnlineToasts), IO.g.setItem("friendRequestNotificat … [truncated]
+                 pU.g.setItem("UseProfanityFilter", UU.useProfanityFilter), pU.g.setItem("showChat", UU.showChat), pU.g.setItem("showNewItemIndicator", UU.showNewItemIndicator), pU.g.setItem("showFriendOnlineToasts", UU.showFriendOnlineToasts), pU.g.setItem("friendRequestNotificat … [truncated]
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L427)

```diff
-                       SO = (0, yO.u)();
+                       FU = (0, EU.t)();
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L429)

```diff
-                     (0, yO.y)(OO, DO, TO, SO)
+                     (0, EU.x)(UU, jU, nU, FU)
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L455) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L455)

```diff
-               return yD() ? jD.clientEscMenuOptions.antiAliasing : null !== (DO = (0, zO.e)(OO)) && void 0 !== DO ? DO : (0, zO.j)()
+               return Ej() ? Xj.clientEscMenuOptions.antiAliasing : null !== (jU = (0, lU.d)(UU)) && void 0 !== jU ? jU : (0, lU.g)()
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L458)

```diff
-               (0, zO.g)(OO);
+               (0, lU.f)(UU);
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L460)

```diff
-               if (yD() || (MO = null !== DO && void 0 !== DO ? DO : (0, zO.j)()), MO !== jD.clientEscMenuOptions.antiAliasing) {
+               if (Ej() || (eU = null !== jU && void 0 !== jU ? jU : (0, lU.g)()), eU !== Xj.clientEscMenuOptions.antiAliasing) {
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L493-L494` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L493-L494) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L493-L494)

```diff
-               const TO = (0, XO.y)(OO, DO, MO);
-               return (0, XO.F)() && !0 === IO.g.getItem(SO.Bc) && (IO.g.removeItem(SO.Bc), (0, wO.e)()), TO
+               const nU = (0, zU.B)(UU, jU, eU);
+               return (0, zU.J)() && !0 === pU.g.getItem(FU.wc) && (pU.g.removeItem(FU.wc), (0, tU.e)()), nU
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L497)

```diff
-               (0, pO.d)(OO) && (0, XO.F)() && RD && jD.clientEscMenuOptions.useWebGpu && (sD = KD(), this.setEscMenuOptionsUnstored({
+               (0, fU.d)(UU) && (0, zU.J)() && Nj && Xj.clientEscMenuOptions.useWebGpu && (Sj = Rj(), this.setEscMenuOptionsUnstored({
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L502)

```diff
-               return (0, XO.K)() || null !== UD() || (0, PO.b)() || (0, EO.c)()
+               return (0, zU.P)() || null !== Lj() || (0, WU.d)() || (0, JU.d)()
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L505)

```diff
-               return (0, XO.F)()
+               return (0, zU.J)()
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L508)

```diff
-               return RD ? sD : null
+               return Nj ? Sj : null
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L511)

```diff
-               !0 === IO.g.getItem(CO.H) && (0, gO.hasUsableWebGpuAdapter)()
+               !0 === pU.g.getItem(HU.V) && (0, AU.hasUsableWebGpuAdapter)()
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L555)

```diff
-         }, , , , , (OO, DO, MO) => {
+         }, , , , , , , (UU, jU, eU) => {
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L557-L559` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L557-L558) · [Before (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L557-L559)

```diff
-             c: () => uO,
-             d: () => HO,
-             h: () => QO,
+             e: () => KU,
+             g: () => OU,
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L561` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L560-L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L561)

```diff
-             o: () => LO
+             m: () => wU,
+             q: () => uU
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L563)

```diff
-           var TO = MO(25),
+           var nU = eU(29),
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L573)

```diff
-               super(...arguments), this.Ix = !1, this.Cx = [], this.Kx = {}
+               super(...arguments), this.Cz = !1, this.UH = [], this.jH = {}
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L577)

```diff
-               this.Ix || !MO ? this.emit(OO, DO) : this.Cx.push({
+               this.Cz || !eU ? this.emit(UU, jU) : this.UH.push({
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L584-L585` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L584-L585) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L584-L585)

```diff
-               const TO = this.Nx(OO, DO);
-               return this.on(OO, TO), this.Kx[OO] = (null !== (MO = this.Kx[OO]) && void 0 !== MO ? MO : 0) + 1, {
+               const nU = this.nH(UU, jU);
+               return this.on(UU, nU), this.jH[UU] = (null !== (eU = this.jH[UU]) && void 0 !== eU ? eU : 0) + 1, {
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L594)

```diff
-               const MO = this.Nx(OO, DO);
+               const eU = this.nH(UU, jU);
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L603-L604` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L603-L604) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L603-L604)

```diff
-                 MO = this.Kx[DO];
-               MO > 1 ? this.Kx[DO] = MO - 1 : 1 === MO && delete this.Kx[DO]
+                 eU = this.jH[jU];
+               eU > 1 ? this.jH[jU] = eU - 1 : 1 === eU && delete this.jH[jU]
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L611)

```diff
-                   console.error(`Error in PubSub listener for event ${OO}:`, TO)
+                   console.error(`Error in PubSub listener for event ${UU}:`, nU)
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L616)

```diff
-               this.Ix = OO, OO && (this.Cx.forEach((OO => {
+               this.Cz = UU, UU && (this.UH.forEach((UU => {
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L621-L622` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L621-L622) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L621-L622)

```diff
-                 this.kL(DO, MO)
-               })), this.Cx = [])
+                 this.Au(jU, eU)
+               })), this.UH = [])
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L625)

```diff
-               this.Cx = []
+               this.UH = []
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L631)

```diff
-             aO.vx(!0)
+             wU.uH(!0)
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L647)

```diff
-             this.PL = OO, this.context = DO, this.once = MO || !1
+             this.tu = UU, this.context = jU, this.once = eU || !1
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L653-L654` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L653-L654) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L653-L654)

```diff
-               kO = MO ? MO + DO : DO;
-             return OO._events[kO] ? OO._events[kO].PL ? OO._events[kO] = [OO._events[kO], uO] : OO._events[kO].push(uO) : (OO._events[kO] = uO, OO._eventsCount++), OO
+               TU = eU ? eU + jU : jU;
+             return UU._events[TU] ? UU._events[TU].tu ? UU._events[TU] = [UU._events[TU], KU] : UU._events[TU].push(KU) : (UU._events[TU] = KU, UU._eventsCount++), UU
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L658)

```diff
-             0 === --OO._eventsCount ? OO._events = new TO : delete OO._events[DO]
+             0 === --UU._eventsCount ? UU._events = new nU : delete UU._events[jU]
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L670)

```diff
-             var DO = MO ? MO + OO : OO,
+             var jU = eU ? eU + UU : UU,
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L673-L674` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L673-L674) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L673-L674)

```diff
-             if (TO.PL) return [TO.PL];
-             for (var SO = 0, HO = TO.length, IO = new Array(HO); SO < HO; SO++) IO[SO] = TO[SO].PL;
+             if (nU.tu) return [nU.tu];
+             for (var FU = 0, OU = nU.length, pU = new Array(OU); FU < OU; FU++) pU[FU] = nU[FU].tu;
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L677)

```diff
-             var DO = MO ? MO + OO : OO,
+             var jU = eU ? eU + UU : UU,
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L679) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L679)

```diff
-             return TO ? TO.PL ? 1 : TO.length : 0
+             return nU ? nU.tu ? 1 : nU.length : 0
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L681` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L681) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L681)

```diff
-             var uO = MO ? MO + OO : OO;
+             var KU = eU ? eU + UU : UU;
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L685-L686` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L685-L686) · [Before (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L685-L686)

```diff
-             if (QO.PL) {
-               switch (QO.once && this.removeListener(OO, QO.PL, void 0, !0), LO) {
+             if (qU.tu) {
+               switch (qU.once && this.removeListener(UU, qU.tu, void 0, !0), uU) {
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L688)

```diff
-                   return QO.PL.call(QO.context), !0;
+                   return qU.tu.call(qU.context), !0;
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L690)

```diff
-                   return QO.PL.call(QO.context, DO), !0;
+                   return qU.tu.call(qU.context, jU), !0;
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L692)

```diff
-                   return QO.PL.call(QO.context, DO, TO), !0;
+                   return qU.tu.call(qU.context, jU, nU), !0;
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L694)

```diff
-                   return QO.PL.call(QO.context, DO, TO, SO), !0;
+                   return qU.tu.call(qU.context, jU, nU, FU), !0;
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L696)

```diff
-                   return QO.PL.call(QO.context, DO, TO, SO, HO), !0;
+                   return qU.tu.call(qU.context, jU, nU, FU, OU), !0;
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L698)

```diff
-                   return QO.PL.call(QO.context, DO, TO, SO, HO, IO), !0
+                   return qU.tu.call(qU.context, jU, nU, FU, OU, pU), !0
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L701) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L701)

```diff
-               QO.PL.apply(QO.context, kO)
+               qU.tu.apply(qU.context, TU)
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L704)

```diff
-               for (aO = 0; aO < zO; aO++) switch (QO[aO].once && this.removeListener(OO, QO[aO].PL, void 0, !0), LO) {
+               for (wU = 0; wU < lU; wU++) switch (qU[wU].once && this.removeListener(UU, qU[wU].tu, void 0, !0), uU) {
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L706) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L706)

```diff
-                   QO[aO].PL.call(QO[aO].context);
+                   qU[wU].tu.call(qU[wU].context);
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L709) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L709)

```diff
-                   QO[aO].PL.call(QO[aO].context, DO);
+                   qU[wU].tu.call(qU[wU].context, jU);
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L712)

```diff
-                   QO[aO].PL.call(QO[aO].context, DO, TO);
+                   qU[wU].tu.call(qU[wU].context, jU, nU);
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L715)

```diff
-                   QO[aO].PL.call(QO[aO].context, DO, TO, SO);
+                   qU[wU].tu.call(qU[wU].context, jU, nU, FU);
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L720)

```diff
-                   QO[aO].PL.apply(QO[aO].context, kO)
+                   qU[wU].tu.apply(qU[wU].context, TU)
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L729)

```diff
-             var HO = MO ? MO + OO : OO;
+             var OU = eU ? eU + UU : UU;
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L733)

```diff
-             if (uO.PL) uO.PL !== DO || SO && !uO.once || TO && uO.context !== TO || IO(this, HO);
+             if (KU.tu) KU.tu !== jU || FU && !KU.once || nU && KU.context !== nU || pU(this, OU);
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L735-L736` → after: `L735-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L735-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L735-L736) · [Before (L735-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L735-L736)

```diff
-               for (var kO = 0, aO = [], QO = uO.length; kO < QO; kO++)(uO[kO].PL !== DO || SO && !uO[kO].once || TO && uO[kO].context !== TO) && aO.push(uO[kO]);
-               aO.length ? this._events[HO] = 1 === aO.length ? aO[0] : aO : IO(this, HO)
+               for (var TU = 0, wU = [], qU = KU.length; TU < qU; TU++)(KU[TU].tu !== jU || FU && !KU[TU].once || nU && KU[TU].context !== nU) && wU.push(KU[TU]);
+               wU.length ? this._events[OU] = 1 === wU.length ? wU[0] : wU : pU(this, OU)
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L739) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L739)

```diff
-           }, uO.prototype.Og = function(OO) {
+           }, KU.prototype.KA = function(UU) {
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L741` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L741) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L741)

```diff
-             return OO ? (DO = MO ? MO + OO : OO, this._events[DO] && IO(this, DO)) : (this._events = new TO, this._eventsCount = 0), this
+             return UU ? (jU = eU ? eU + UU : UU, this._events[jU] && pU(this, jU)) : (this._events = new nU, this._eventsCount = 0), this
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L743) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L743)

```diff
-         }, , (OO, DO, MO) => {
+         }, , , (UU, jU, eU) => {
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L745-L746` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L745-L746) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L745-L746)

```diff
-             e: () => wO,
-             f: () => UO,
+             b: () => tU,
+             d: () => LU,
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L748-L751` → after: `L748-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L748-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L748-L751) · [Before (L748-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L748-L751)

```diff
-             i: () => KO,
-             q: () => sO,
-             m: () => AO,
-             u: () => pO
+             h: () => RU,
+             n: () => SU,
+             j: () => cU,
+             p: () => fU
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L753) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L753)

```diff
-           var TO = MO(31),
+           var nU = eU(39),
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L755)

```diff
-             HO = MO(33),
+             OU = eU(48),
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L757-L758` → after: `L757-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L757-L758) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L757-L758)

```diff
-             uO = MO(42),
-             kO = MO(50);
+             KU = eU(57),
+             TU = eU(65);
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L786)

```diff
-               return OO.startsWith(kO.c) ? OO.slice(kO.c.length) : null
+               return UU.startsWith(TU.d) ? UU.slice(TU.d.length) : null
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L809)

```diff
-                   DO.push(`${MO}:${TO.join("/")}`)
+                   jU.push(`${eU}:${nU.join("/")}`)
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L813` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L813) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L813)

```diff
-               null === DO || DO.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === DO ? "a key name the bindings cookie can't hold" : `${DO.length} characters, over 3000`)) : "" === DO ? this.cookies.removeItem(aO, {
+               null === jU || jU.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === jU ? "a key name the bindings cookie can't hold" : `${jU.length} characters, over 3000`)) : "" === jU ? this.cookies.removeItem(wU, {
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L823)

```diff
-               return `bloxd-${OO}`
+               return `bloxd-${UU}`
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L851` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L851) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L851)

```diff
-                   ...MO ? XO : xO,
+                   ...eU ? zU : aU,
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L863)

```diff
-                 return console.error("Caught error", MO, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (DO = this._cachedVals[OO]) && void 0 !== DO ? DO : null
+                 return console.error("Caught error", eU, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (jU = this._cachedVals[UU]) && void 0 !== jU ? jU : null
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L872)

```diff
-                 IO().remove(OO, DO ? XO : xO)
+                 pU().remove(UU, jU ? zU : aU)
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L905)

```diff
-                 return console.error("Caught error", SO, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", FU, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L937` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L937) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L937)

```diff
-                 return console.error("Caught error", MO, "when attempting to read from sessionStorage."), null !== (DO = this._cachedVals[OO]) && void 0 !== DO ? DO : null
+                 return console.error("Caught error", eU, "when attempting to read from sessionStorage."), null !== (jU = this._cachedVals[UU]) && void 0 !== jU ? jU : null
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L964)

```diff
-                 return null !== (TO = this._cachedVals[OO]) && void 0 !== TO ? TO : null
+                 return null !== (nU = this._cachedVals[UU]) && void 0 !== nU ? nU : null
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L986` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L986) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L986)

```diff
-                   for (let TO, SO, HO = 0, IO = 0; SO = OO.charAt(IO++); ~SO && (TO = HO % 4 ? 64 * TO + SO : SO, HO++ % 4) ? DO += String.fromCharCode(255 & TO >> (-2 * HO & 6)) : 0) SO = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(SO);
+                   for (let nU, FU, OU = 0, pU = 0; FU = UU.charAt(pU++); ~FU && (nU = OU % 4 ? 64 * nU + FU : FU, OU++ % 4) ? jU += String.fromCharCode(255 & nU >> (-2 * OU & 6)) : 0) FU = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(FU);
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L993)

```diff
-               return IO ? SO = IO : (SO = RO.FZAkcO(SO), OO[HO] = SO), SO
+               return pU ? FU = pU : (FU = NU.FZAkcO(FU), UU[OU] = FU), FU
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1040)

```diff
-         }, , , , (OO, DO, MO) => {
+         }, , , , , , , (UU, jU, eU) => {
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L1172` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1172) · [Before (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1172)

```diff
-                 return OO instanceof this ? OO : HO.resolve(new this(SO), OO)
+                 return UU instanceof this ? UU : OU.resolve(new this(FU), UU)
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1221)

```diff
-                 return this.state !== kO ? LO(MO, this.state === uO ? OO : DO, this.outcome) : this.queue.push(new QO(MO, OO, DO)), MO
+                 return this.state !== TU ? uU(eU, this.state === KU ? UU : jU, this.outcome) : this.queue.push(new qU(eU, UU, jU)), eU
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L1594` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1594) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1594)

```diff
-                       return OO ? DO : iO(DO)
+                       return UU ? jU : BU(jU)
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L1870` → after: `L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1870) · [Before (L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1870)

```diff
-                   OO instanceof ArrayBuffer ? (TO = OO, SO += MD) : (TO = OO.buffer, "[object Int8Array]" === MO ? SO += SD : "[object Uint8Array]" === MO ? SO += HD : "[object Uint8ClampedArray]" === MO ? SO += ID : "[object Int16Array]" === MO ? SO += uD : "[object Uint16Array] … [truncated]
+                   UU instanceof ArrayBuffer ? (nU = UU, FU += ej) : (nU = UU.buffer, "[object Int8Array]" === eU ? FU += Fj : "[object Uint8Array]" === eU ? FU += Oj : "[object Uint8ClampedArray]" === eU ? FU += pj : "[object Int16Array]" === eU ? FU += Kj : "[object Uint16Array] … [truncated]
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L1894` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1894) · [Before (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1894)

```diff
-                   case MD:
+                   case ej:
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L1896` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1896) · [Before (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1896)

```diff
-                   case TD:
+                   case nj:
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L1900` → after: `L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1900) · [Before (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1900)

```diff
-                   case SD:
+                   case Fj:
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L1902` → after: `L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1902) · [Before (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1902)

```diff
-                   case HD:
+                   case Oj:
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L1904` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1904) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1904)

```diff
-                   case ID:
+                   case pj:
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L1906` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1906) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1906)

```diff
-                   case uD:
+                   case Kj:
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L1908` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1908) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1908)

```diff
-                   case aD:
+                   case wj:
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L1910` → after: `L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/main.js#L1910) · [Before (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/main.js#L1910)

```diff
-                   case kD:
+                   case Tj:
```
