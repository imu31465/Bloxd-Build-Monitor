# Changed — Bundle Modifications Report (Part 064 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `64 / 83` (**432** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 063](part-063.md) · [Part 065 →](part-065.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (1855 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1)

#### 1249. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13427-L13428` → after: `L13435-L13436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13435-L13436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13435-L13436) · [Before (L13427-L13428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13427-L13428)

```diff
-     if (UD && pF(FD, "meta|rot1|top", JD), zF(DD.FJ, FD, "FJ"), zF(DD.kJ, FD, "kJ"), !Number.isInteger(DD.sJ) || DD.sJ < 0) throw new Error(`Custom world-gen cave decoration "${FD}" minPlacements must be a non-negative integer, got ${DD.sJ}`);
-     if (!(0, UF.B)(DD.UJ) && (zF(DD.UJ.dJ, FD, "depthRamp.deepClusterChance"), DD.UJ.uJ <= DD.UJ.pJ)) throw new Error(`Custom world-gen cave decoration "${FD}" deepY must be strictly smaller than shallowY, but ${DD.UJ.uJ} <= ${DD.UJ.pJ} `)
+     if (mI && ui(iI, "meta|rot1|top", JI), xi(II.Jm, iI, "Jm"), xi(II.im, iI, "im"), !Number.isInteger(II.pm) || II.pm < 0) throw new Error(`Custom world-gen cave decoration "${iI}" minPlacements must be a non-negative integer, got ${II.pm}`);
+     if (!(0, Ei.G)(II.rm) && (xi(II.rm.gm, iI, "depthRamp.deepClusterChance"), II.rm.wm <= II.rm.Mm)) throw new Error(`Custom world-gen cave decoration "${iI}" deepY must be strictly smaller than shallowY, but ${II.rm.wm} <= ${II.rm.Mm} `)
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13432-L13433` → after: `L13440-L13441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13440-L13441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13440-L13441) · [Before (L13432-L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13432-L13433)

```diff
-     const kD = `${DD}|${JD}`;
-     if (void 0 === (0, UF.A)(kD, FD)) throw new Error(`Custom world-gen cave decoration "${DD}" is missing directional variant "${kD}" required for wall/ceiling anchoring`)
+     const pI = `${II}|${JI}`;
+     if (void 0 === (0, Ei.F)(pI, iI)) throw new Error(`Custom world-gen cave decoration "${II}" is missing directional variant "${pI}" required for wall/ceiling anchoring`)
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13437` → after: `L13445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13445) · [Before (L13437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13437)

```diff
-     if (DD < 0 || DD > 1) throw new Error(`Custom world-gen cave decoration "${JD}" ${FD} must be in [0, 1], got ${DD}`)
+     if (II < 0 || II > 1) throw new Error(`Custom world-gen cave decoration "${JI}" ${iI} must be in [0, 1], got ${II}`)
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13441-L13447` → after: `L13449-L13455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13449-L13455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13449-L13455) · [Before (L13441-L13447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13441-L13447)

```diff
-     if (DD.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${DD.frequency}`);
-     if (void 0 === (0, UF.A)(DD.tJ, JD)) throw new Error(`Custom world-gen biome topsoilBlock "${DD.tJ}" not found in blockMetadata`);
-     if (void 0 === (0, UF.A)(DD.eJ, JD)) throw new Error(`Custom world-gen biome lowsoilBlock "${DD.eJ}" not found in blockMetadata`);
-     if (0 === DD.yJ.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const FD of DD.yJ) {
-       if (FD.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${FD.frequency}`);
-       if (void 0 === (0, UF.A)(FD.blockName, JD)) throw new Error(`Custom world-gen biome stoneType blockName "${FD.blockName}" not found in blockMetadata`)
+     if (II.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${II.frequency}`);
+     if (void 0 === (0, Ei.F)(II.km, JI)) throw new Error(`Custom world-gen biome topsoilBlock "${II.km}" not found in blockMetadata`);
+     if (void 0 === (0, Ei.F)(II.Pm, JI)) throw new Error(`Custom world-gen biome lowsoilBlock "${II.Pm}" not found in blockMetadata`);
+     if (0 === II.Dm.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const iI of II.Dm) {
+       if (iI.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${iI.frequency}`);
+       if (void 0 === (0, Ei.F)(iI.blockName, JI)) throw new Error(`Custom world-gen biome stoneType blockName "${iI.blockName}" not found in blockMetadata`)
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13452-L13456` → after: `L13460-L13464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13460-L13464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13460-L13464) · [Before (L13452-L13456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13452-L13456)

```diff
-     if (void 0 === (0, UF.A)(DD.blockName, JD)) throw new Error(`Custom world-gen ore blockName "${DD.blockName}" not found in blockMetadata`);
-     if (DD.radius < 0) throw new Error(`Custom world-gen ore "${DD.blockName}" radius must be >= 0, got ${DD.radius}`);
-     if (DD.BJ <= 0) throw new Error(`Custom world-gen ore "${DD.blockName}" minDistBetweenDeposits must be > 0, got ${DD.BJ}`);
-     if (DD.gD > DD.vD) throw new Error(`Custom world-gen ore "${DD.blockName}" minY (${DD.gD}) must be <= maxY (${DD.vD})`);
-     if (DD.LJ < 0 || DD.LJ > 1) throw new Error(`Custom world-gen ore "${DD.blockName}" spawnChance must be in [0, 1], got ${DD.LJ}`)
+     if (void 0 === (0, Ei.F)(II.blockName, JI)) throw new Error(`Custom world-gen ore blockName "${II.blockName}" not found in blockMetadata`);
+     if (II.radius < 0) throw new Error(`Custom world-gen ore "${II.blockName}" radius must be >= 0, got ${II.radius}`);
+     if (II.qm <= 0) throw new Error(`Custom world-gen ore "${II.blockName}" minDistBetweenDeposits must be > 0, got ${II.qm}`);
+     if (II.Tr > II.dr) throw new Error(`Custom world-gen ore "${II.blockName}" minY (${II.Tr}) must be <= maxY (${II.dr})`);
+     if (II.hm < 0 || II.hm > 1) throw new Error(`Custom world-gen ore "${II.blockName}" spawnChance must be in [0, 1], got ${II.hm}`)
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13458` → after: `L13466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13466) · [Before (L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13458)

```diff
-   FD(55917);
+   iI(56614);
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13463-L13466` → after: `L13471-L13474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13471-L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13471-L13474) · [Before (L13463-L13466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13463-L13466)

```diff
-       BJ: 10,
-       gD: -98,
-       vD: -78,
-       LJ: .4
+       qm: 10,
+       Tr: -98,
+       dr: -78,
+       hm: .4
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13471-L13474` → after: `L13479-L13482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13479-L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13479-L13482) · [Before (L13471-L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13471-L13474)

```diff
-       BJ: 6,
-       gD: -40,
-       vD: 20,
-       LJ: .6
+       qm: 6,
+       Tr: -40,
+       dr: 20,
+       hm: .6
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13478-L13481` → after: `L13486-L13489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13486-L13489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13486-L13489) · [Before (L13478-L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13478-L13481)

```diff
-       BJ: 10,
-       gD: -75,
-       vD: -55,
-       LJ: .4
+       qm: 10,
+       Tr: -75,
+       dr: -55,
+       hm: .4
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13485` → after: `L13493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13493) · [Before (L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13485)

```diff
-       qJ: null
+       nm: null
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13488` → after: `L13496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13496) · [Before (L13488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13488)

```diff
-     [eF]: () => FD(55846).e
+     [Pi]: () => iI(56547).b
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13490` → after: `L13498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13498) · [Before (L13490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13490)

```diff
-   var BF = FD(12691);
+   var qi = iI(12998);
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13523` → after: `L13531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13531) · [Before (L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13523)

```diff
-       this.rootName = DD, this.rootId = JD, this.metaStr = FD, this.rot = kD, this.open = sD, this.halfblockPlacement = UD, this.pD = xD, this.treeBase = dD, this.treeCanopy = uD, this.books = pD, this.freshlyGrown = zD, this.roots = jD, this.lava = tD, this.top = eD, this.grassR … [truncated]
+       this.rootName = II, this.rootId = JI, this.metaStr = iI, this.rot = pI, this.open = rI, this.halfblockPlacement = mI, this.OJ = EI, this.treeBase = gI, this.treeCanopy = wI, this.books = MI, this.freshlyGrown = uI, this.roots = xI, this.lava = kI, this.top = eI, this.grassR … [truncated]
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13530` → after: `L13538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13538) · [Before (L13530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13530)

```diff
-       const sD = null !== kD && void 0 !== kD ? kD : DD;
+       const rI = null !== pI && void 0 !== pI ? pI : II;
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13551` → after: `L13559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13559) · [Before (L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13551)

```diff
-           LD = null !== (UD = qF.find((DD => JD.endsWith(`|${DD}`)))) && void 0 !== UD ? UD : null,
+           qI = null !== (mI = ni.find((II => JI.endsWith(`|${II}`)))) && void 0 !== mI ? mI : null,
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13624` → after: `L13632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13632) · [Before (L13624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13624)

```diff
-     return "" === kD ? 1 === JD ? DD : `${DD}|meta|rot${JD}` : `${DD}|meta|rot${JD}|${kD}`
+     return "" === pI ? 1 === JI ? II : `${II}|meta|rot${JI}` : `${II}|meta|rot${JI}|${pI}`
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13637` → after: `L13645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13645) · [Before (L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13637)

```diff
-     return (0, BF.c)(DD.map((DD => {
+     return (0, qi.b)(II.map((II => {
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13755-L13756` → after: `L13763-L13764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13763-L13764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13763-L13764) · [Before (L13755-L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13755-L13756)

```diff
-     const FD = [nk(JD), JD & Sk ? fk : ""].filter(Boolean);
-     return FD.length ? `${DD}|meta|${FD.join("|")}` : DD
+     const iI = [np(JI), JI & yp ? cp : ""].filter(Boolean);
+     return iI.length ? `${II}|meta|${iI.join("|")}` : II
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13760` → after: `L13768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13768) · [Before (L13760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13760)

```diff
-     return Lk.map((JD => (0, BF.c)(function(DD, JD) {
+     return Kp.map((JI => (0, qi.b)(function(II, JI) {
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13793` → after: `L13801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13801) · [Before (L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13793)

```diff
-     const kD = `${DD}|${JD}|${FD}`;
+     const pI = `${II}|${JI}|${iI}`;
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13811` → after: `L13819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13819) · [Before (L13811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13811)

```diff
-     return 1 !== JD || FD ? `${DD}|meta|rot${JD}|${FD?"open":"closed"}` : DD
+     return 1 !== JI || iI ? `${II}|meta|rot${JI}|${iI?"open":"closed"}` : II
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13817` → after: `L13825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13825) · [Before (L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13817)

```diff
-     return `${DD}|meta|rot${JD}|${FD}`
+     return `${II}|meta|rot${JI}|${iI}`
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13819` → after: `L13827-L13828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13827-L13828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13827-L13828) · [Before (L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13819)

```diff
-   const Yk = "right";
+   const tp = "right",
+     Sp = " Hinge Right";
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13822` → after: `L13831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13831) · [Before (L13822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13822)

```diff
-     return `${DD}|meta|rot${JD}|${FD?"open":"closed"}|${Yk}`
+     return `${II}|meta|rot${JI}|${iI?"open":"closed"}|${tp}`
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13826` → after: `L13835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13835) · [Before (L13826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13826)

```diff
-     return DD.endsWith(`|${Yk}`)
+     return II.endsWith(`|${tp}`)
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13830` → after: `L13839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13839) · [Before (L13830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13830)

```diff
-     Hk = (Rk.map((DD => `${DD} Boomerang`)), ["Cursemetal", "Kingly Amethite", "Kingly Diamond"]),
+     Yp = (Op.map((II => `${II} Boomerang`)), ["Cursemetal", "Kingly Amethite", "Kingly Diamond"]),
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13832-L13833` → after: `L13841-L13842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13841-L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13841-L13842) · [Before (L13832-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13832-L13833)

```diff
-   FD(439);
-   var vk = FD(699);
+   iI(485);
+   var Qp = iI(751);
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13858-L13859` → after: `L13867-L13868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13867-L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13867-L13868) · [Before (L13858-L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13858-L13859)

```diff
-   Ak.map((DD => `${DD} Torch`));
-   const Ds = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...Rk.map((DD => `${DD} Spade`))],
+   ir.map((II => `${II} Torch`));
+   const pr = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...Op.map((II => `${II} Spade`))],
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13874` → after: `L13883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13883) · [Before (L13874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13874)

```diff
-     return `${DD} Spawn Orb`
+     return `${II} Spawn Orb`
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13878` → after: `L13887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13887) · [Before (L13878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13878)

```diff
-     return `${DD} Spawner Block`
+     return `${II} Spawner Block`
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13882` → after: `L13891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13891) · [Before (L13882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13882)

```diff
-     return `Caught Mob ${DD.replaceAll(" ","_")} ${Xk(JD)}`
+     return `Caught Mob ${II.replaceAll(" ","_")} ${Bp(JI)}`
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13896` → after: `L13905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13905) · [Before (L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13896)

```diff
-     return us[DD] ? us[DD] : `${DD} Painting`
+     return ur[II] ? ur[II] : `${II} Painting`
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13912` → after: `L13921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13921) · [Before (L13912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13912)

```diff
-       return DD > 0 && DD < JD ? DD : (DD % JD + JD) % JD
+       return II > 0 && II < JI ? II : (II % JI + JI) % JI
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L13924` → after: `L13933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R13933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L13933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13933) · [Before (L13924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L13924)

```diff
-       kD.min = DD, kD.max = "excludeMax" === FD ? JD : JD + 1;
+       pI.min = II, pI.max = "excludeMax" === iI ? JI : JI + 1;
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14066` → after: `L14075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14075) · [Before (L14066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14066)

```diff
-     return null !== (FD = null === DD || void 0 === DD || null === (kD = DD.attributes) || void 0 === kD || null === (sD = kD.customAttributes) || void 0 === sD || null === (UD = sD.enchantments) || void 0 === UD ? void 0 : UD[JD]) && void 0 !== FD ? FD : null
+     return null !== (iI = null === II || void 0 === II || null === (pI = II.attributes) || void 0 === pI || null === (rI = pI.customAttributes) || void 0 === rI || null === (mI = rI.enchantments) || void 0 === mI ? void 0 : mI[JI]) && void 0 !== iI ? iI : null
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14095` → after: `L14104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14104) · [Before (L14095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14095)

```diff
-       return FD <= JD ? DD + FD : kD
+       return iI <= JI ? II + iI : pI
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14196` → after: `L14205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14205) · [Before (L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14196)

```diff
-     if (0 === JD.size) throw new Error(`No visible variations for mob type: ${DD}.`);
+     if (0 === JI.size) throw new Error(`No visible variations for mob type: ${II}.`);
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14208` → after: `L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14217) · [Before (L14208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14208)

```diff
-         [`${DD}_stage${dD+1}`]: Object.assign({
+         [`${II}_stage${gI+1}`]: Object.assign({
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14212` → after: `L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14221) · [Before (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14212)

```diff
-         }, null !== (xD = null === kD || void 0 === kD ? void 0 : kD[dD + 1]) && void 0 !== xD ? xD : {})
+         }, null !== (EI = null === pI || void 0 === pI ? void 0 : pI[gI + 1]) && void 0 !== EI ? EI : {})
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14232` → after: `L14241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14241) · [Before (L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14232)

```diff
-             colour: `$t(colour:${Wk(dD)})`
+             colour: `$t(colour:${Jr(gI)})`
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14238` → after: `L14247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14247) · [Before (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14238)

```diff
-             colour: `$t(colour:${Wk(dD)})`
+             colour: `$t(colour:${Jr(gI)})`
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14244` → after: `L14253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14253) · [Before (L14244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14244)

```diff
-         rootMetaDesc: `${uD}|meta|rot1|bot`,
+         rootMetaDesc: `${wI}|meta|rot1|bot`,
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14251` → after: `L14260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14260) · [Before (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14251)

```diff
-       bot: (0, BF.c)([
+       bot: (0, qi.b)([
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14257` → after: `L14266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14266) · [Before (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14257)

```diff
-       top: (0, BF.c)([
+       top: (0, qi.b)([
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14263` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14272) · [Before (L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14263)

```diff
-       side1: (0, BF.c)([
+       side1: (0, qi.b)([
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14269` → after: `L14278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14278) · [Before (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14269)

```diff
-       side2: (0, BF.c)([
+       side2: (0, qi.b)([
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14275` → after: `L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14284) · [Before (L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14275)

```diff
-       side3: (0, BF.c)([
+       side3: (0, qi.b)([
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14281` → after: `L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14290) · [Before (L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14281)

```diff
-       side4: (0, BF.c)([
+       side4: (0, qi.b)([
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14288` → after: `L14297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14297) · [Before (L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14288)

```diff
-     Ts = [(0, BF.c)([
+     br = [(0, qi.b)([
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14293` → after: `L14302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14302) · [Before (L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14293)

```diff
-     ]), (0, BF.c)([
+     ]), (0, qi.b)([
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14298` → after: `L14307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14307) · [Before (L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14298)

```diff
-     ]), (0, BF.c)([
+     ]), (0, qi.b)([
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14303` → after: `L14312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14312) · [Before (L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14303)

```diff
-     ]), (0, BF.c)([
+     ]), (0, qi.b)([
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14309` → after: `L14318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14318) · [Before (L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14309)

```diff
-   const is = (0, BF.c)([
+   const Wr = (0, qi.b)([
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14324` → after: `L14333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14333) · [Before (L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14324)

```diff
-         Cr: bs.bot
+         gL: Vr.bot
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14326` → after: `L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14335) · [Before (L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14326)

```diff
-       [`${DD}|meta|rot1|top`]: {
+       [`${II}|meta|rot1|top`]: {
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14328` → after: `L14337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14337) · [Before (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14328)

```diff
-         Cr: bs.top
+         gL: Vr.top
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14330` → after: `L14339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14339) · [Before (L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14330)

```diff
-       [`${DD}|meta|rot1|side`]: {
+       [`${II}|meta|rot1|side`]: {
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14332` → after: `L14341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14341) · [Before (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14332)

```diff
-         Cr: bs.side1
+         gL: Vr.side1
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14334` → after: `L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14343) · [Before (L14334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14334)

```diff
-       [`${DD}|meta|rot2|side`]: {
+       [`${II}|meta|rot2|side`]: {
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14336` → after: `L14345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14345) · [Before (L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14336)

```diff
-         Cr: bs.side2
+         gL: Vr.side2
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14338` → after: `L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14347) · [Before (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14338)

```diff
-       [`${DD}|meta|rot3|side`]: {
+       [`${II}|meta|rot3|side`]: {
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14340` → after: `L14349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14349) · [Before (L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14340)

```diff
-         Cr: bs.side3
+         gL: Vr.side3
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14342` → after: `L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14351) · [Before (L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14342)

```diff
-       [`${DD}|meta|rot4|side`]: {
+       [`${II}|meta|rot4|side`]: {
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14344` → after: `L14353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14353) · [Before (L14344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14344)

```diff
-         Cr: bs.side4
+         gL: Vr.side4
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14360-L14362` → after: `L14369-L14371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14369-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14369-L14371) · [Before (L14360-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14360-L14362)

```diff
-           rootMetaDesc: `${DD}|meta|rot1|bot`,
-           Cr: UD
-         } : kD[`${DD}|meta|rot${JD}|${sD}`] = {
+           rootMetaDesc: `${II}|meta|rot1|bot`,
+           gL: mI
+         } : pI[`${II}|meta|rot${JI}|${rI}`] = {
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14364` → after: `L14373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14373) · [Before (L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14364)

```diff
-           Cr: UD
+           gL: mI
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14378` → after: `L14387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14387) · [Before (L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14378)

```diff
-     return Ak.map((FD => Es(`${FD} ${DD} Stairs`, JD(FD))))
+     return ir.map((iI => or(`${iI} ${II} Stairs`, JI(iI))))
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14382` → after: `L14391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14391) · [Before (L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14382)

```diff
-     const FD = `_${DD} Top`,
+     const iI = `_${II} Top`,
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14388` → after: `L14397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14397) · [Before (L14388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14388)

```diff
-         Cr: ck[UD],
+         gL: Np[mI],
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14394` → after: `L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14403) · [Before (L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14394)

```diff
-       Cr: Ck[sD],
+       gL: Ap[rI],
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14409` → after: `L14418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14418) · [Before (L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14409)

```diff
-         blockModel: `_${DD} Hanging`
+         blockModel: `_${II} Hanging`
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14411` → after: `L14420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14420) · [Before (L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14411)

```diff
-       sD = `_${DD} Flag`,
+       rI = `_${II} Flag`,
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14415-L14416` → after: `L14424-L14425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14424-L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14424-L14425) · [Before (L14415-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14415-L14416)

```diff
-         rootMetaDesc: `${sD}|meta|rot1|top`,
-         blockModel: `${sD} Hanging`
+         rootMetaDesc: `${rI}|meta|rot1|top`,
+         blockModel: `${rI} Hanging`
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14428` → after: `L14437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14437) · [Before (L14428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14428)

```diff
-       [`${DD}|meta|rot2|bot`]: {
+       [`${II}|meta|rot2|bot`]: {
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14431` → after: `L14440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14440) · [Before (L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14431)

```diff
-       [`${DD}|meta|rot3|bot`]: {
+       [`${II}|meta|rot3|bot`]: {
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14434` → after: `L14443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14443) · [Before (L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14434)

```diff
-       [`${DD}|meta|rot4|bot`]: {
+       [`${II}|meta|rot4|bot`]: {
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14438` → after: `L14447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14447) · [Before (L14438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14438)

```diff
-       [`${sD}|meta|rot2|top`]: {
+       [`${rI}|meta|rot2|top`]: {
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14441` → after: `L14450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14450) · [Before (L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14441)

```diff
-       [`${sD}|meta|rot3|top`]: {
+       [`${rI}|meta|rot3|top`]: {
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14444` → after: `L14453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14453) · [Before (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14444)

```diff
-       [`${sD}|meta|rot4|top`]: {
+       [`${rI}|meta|rot4|top`]: {
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14447` → after: `L14456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14456) · [Before (L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14447)

```diff
-       [`${sD}|meta|rot1|side`]: {
+       [`${rI}|meta|rot1|side`]: {
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14450` → after: `L14459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14459) · [Before (L14450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14450)

```diff
-       [`${sD}|meta|rot2|side`]: {
+       [`${rI}|meta|rot2|side`]: {
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14453` → after: `L14462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14462) · [Before (L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14453)

```diff
-       [`${sD}|meta|rot3|side`]: {
+       [`${rI}|meta|rot3|side`]: {
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14456` → after: `L14465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14465) · [Before (L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14456)

```diff
-       [`${sD}|meta|rot4|side`]: {
+       [`${rI}|meta|rot4|side`]: {
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14459` → after: `L14468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14468) · [Before (L14459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14459)

```diff
-       [`${sD}|meta|rot1|bot`]: {
+       [`${rI}|meta|rot1|bot`]: {
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14462` → after: `L14471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14471) · [Before (L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14462)

```diff
-       [`${sD}|meta|rot2|bot`]: {
+       [`${rI}|meta|rot2|bot`]: {
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14465` → after: `L14474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14474) · [Before (L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14465)

```diff
-       [`${sD}|meta|rot3|bot`]: {
+       [`${rI}|meta|rot3|bot`]: {
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14468` → after: `L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14477) · [Before (L14468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14468)

```diff
-       [`${sD}|meta|rot4|bot`]: {
+       [`${rI}|meta|rot4|bot`]: {
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14471` → after: `L14480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14480) · [Before (L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14471)

```diff
-       [`${DD}|meta|rot1|top`]: {
+       [`${II}|meta|rot1|top`]: {
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14474` → after: `L14483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14483) · [Before (L14474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14474)

```diff
-       [`${DD}|meta|rot2|top`]: {
+       [`${II}|meta|rot2|top`]: {
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14477` → after: `L14486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14486) · [Before (L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14477)

```diff
-       [`${DD}|meta|rot3|top`]: {
+       [`${II}|meta|rot3|top`]: {
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14480` → after: `L14489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14489) · [Before (L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14480)

```diff
-       [`${DD}|meta|rot4|top`]: {
+       [`${II}|meta|rot4|top`]: {
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14483` → after: `L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14492) · [Before (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14483)

```diff
-       [`${DD}|meta|rot1|side`]: {
+       [`${II}|meta|rot1|side`]: {
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14486` → after: `L14495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14495) · [Before (L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14486)

```diff
-       [`${DD}|meta|rot2|side`]: {
+       [`${II}|meta|rot2|side`]: {
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14489` → after: `L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14498) · [Before (L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14489)

```diff
-       [`${DD}|meta|rot3|side`]: {
+       [`${II}|meta|rot3|side`]: {
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14492` → after: `L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14501) · [Before (L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14492)

```diff
-       [`${DD}|meta|rot4|side`]: {
+       [`${II}|meta|rot4|side`]: {
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14497` → after: `L14506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14506) · [Before (L14497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14497)

```diff
-   const as = ["nx", "ny", "nz", "px", "py", "pz"];
+   const Sr = ["nx", "ny", "nz", "px", "py", "pz"];
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14501` → after: `L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14510) · [Before (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14501)

```diff
-     return `${FD}_${kD}`
+     return `${iI}_${pI}`
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14509` → after: `L14518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14518) · [Before (L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14509)

```diff
-     return Hs(JD) === Hs(FD) ? `${DD}_straight_${Hs(JD)}` : `${DD}_elbow_${Rs(JD,FD)}`
+     return dr(JI) === dr(iI) ? `${II}_straight_${dr(JI)}` : `${II}_elbow_${Tr(JI,iI)}`
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14513-L14515` → after: `L14522-L14524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14522-L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14522-L14524) · [Before (L14513-L14515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14513-L14515)

```diff
-     const UD = `meta|${kD}|none`;
-     if (sD.rootMetaDesc.split("|").slice(1).join("|") !== UD) throw new Error(`${DD} root hub pipe .rootMetaDesc must be |${UD}, got "${sD.rootMetaDesc}"`);
-     if (void 0 !== sD.blockModel) throw new Error(`${DD} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
+     const mI = `meta|${pI}|none`;
+     if (rI.rootMetaDesc.split("|").slice(1).join("|") !== mI) throw new Error(`${II} root hub pipe .rootMetaDesc must be |${mI}, got "${rI.rootMetaDesc}"`);
+     if (void 0 !== rI.blockModel) throw new Error(`${II} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14526` → after: `L14535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14535) · [Before (L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14526)

```diff
-           blockModel: `${JD}_${kD}_${FD}`
+           blockModel: `${JI}_${pI}_${iI}`
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14529` → after: `L14538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14538) · [Before (L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14529)

```diff
-     for (const uD of as) uD !== FD && (dD[`${DD}|meta|${kD}|${uD}`] = xD(`${JD}_${kD}_${uD}`));
+     for (const wI of Sr) wI !== iI && (gI[`${II}|meta|${pI}|${wI}`] = EI(`${JI}_${pI}_${wI}`));
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14534` → after: `L14543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14543) · [Before (L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14534)

```diff
-     console.assert("meta|conn|none" === FD.rootMetaDesc.split("|").slice(1).join("|"), `${DD} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === FD.blockModel, `${DD} root pipe data must NOT set blockModel - the builder fills it per-variant`);
+     console.assert("meta|conn|none" === iI.rootMetaDesc.split("|").slice(1).join("|"), `${II} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === iI.blockModel, `${II} root pipe data must NOT set blockModel - the builder fills it per-variant`);
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14545` → after: `L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14554) · [Before (L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14545)

```diff
-           blockModel: `${JD}_isolated`
+           blockModel: `${JI}_isolated`
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14548-L14552` → after: `L14557-L14561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14557-L14561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14557-L14561) · [Before (L14548-L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14548-L14552)

```diff
-     for (const UD of as) sD[`${DD}|meta|conn|${UD}`] = kD(`${JD}_end_${UD}`);
-     for (let UD = 0; UD < as.length; UD++)
-       for (let FD = UD + 1; FD < as.length; FD++) {
-         const [xD, dD] = [as[UD], as[FD]];
-         sD[`${DD}|meta|conn|${Rs(xD,dD)}`] = kD(os(JD, xD, dD))
+     for (const mI of Sr) rI[`${II}|meta|conn|${mI}`] = pI(`${JI}_end_${mI}`);
+     for (let mI = 0; mI < Sr.length; mI++)
+       for (let iI = mI + 1; iI < Sr.length; iI++) {
+         const [EI, gI] = [Sr[mI], Sr[iI]];
+         rI[`${II}|meta|conn|${Tr(EI,gI)}`] = pI(ar(JI, EI, gI))
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14558` → after: `L14567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14567) · [Before (L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14558)

```diff
-     console.assert("meta|rot1" === JD.rootMetaDesc.split("|").slice(1).join("|"), `${DD} root block .rootMetaDesc must be |meta|rot1`);
+     console.assert("meta|rot1" === JI.rootMetaDesc.split("|").slice(1).join("|"), `${II} root block .rootMetaDesc must be |meta|rot1`);
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14564` → after: `L14573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14573) · [Before (L14564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14564)

```diff
-       [`${DD}|meta|rot2`]: {
+       [`${II}|meta|rot2`]: {
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14567` → after: `L14576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14576) · [Before (L14567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14567)

```diff
-       [`${DD}|meta|rot3`]: {
+       [`${II}|meta|rot3`]: {
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14570` → after: `L14579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14579) · [Before (L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14570)

```diff
-       [`${DD}|meta|rot4`]: {
+       [`${II}|meta|rot4`]: {
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14604` → after: `L14613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14613) · [Before (L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14604)

```diff
-       [`${DD}|meta|rot2`]: {
+       [`${II}|meta|rot2`]: {
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14608` → after: `L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14617) · [Before (L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14608)

```diff
-       [`${DD}|meta|rot3`]: {
+       [`${II}|meta|rot3`]: {
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14612` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14621) · [Before (L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14612)

```diff
-       [`${DD}|meta|rot4`]: {
+       [`${II}|meta|rot4`]: {
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14625` → after: `L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14634) · [Before (L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14625)

```diff
-           translationKey: `item:${wk(DD)}MobSpawnerBlock`
+           translationKey: `item:${Ir(II)}MobSpawnerBlock`
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14628` → after: `L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14637) · [Before (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14628)

```diff
-           translationKey: `item:${wk(DD)}MobSpawnerBlockDescription`
+           translationKey: `item:${Ir(II)}MobSpawnerBlockDescription`
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14630` → after: `L14639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14639) · [Before (L14630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14630)

```diff
-         itemTexture: `${Wk(DD)}_spawner_block_icon`,
+         itemTexture: `${Jr(II)}_spawner_block_icon`,
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14632` → after: `L14641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14641) · [Before (L14632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14632)

```diff
-         textureInfo: [`mob_spawner_${FD}_block_side`, "mob_spawner_block_top"],
+         textureInfo: [`mob_spawner_${iI}_block_side`, "mob_spawner_block_top"],
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14651` → after: `L14660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14660) · [Before (L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14651)

```diff
-       kD = `${Wk(DD)}_painting`,
+       pI = `${Jr(II)}_painting`,
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14654` → after: `L14663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14663) · [Before (L14654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14654)

```diff
-       ...Ps(`_${FD} Top Left`, {
+       ...Rr(`_${iI} Top Left`, {
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14659` → after: `L14668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14668) · [Before (L14659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14659)

```diff
-         rootMetaDesc: `_${FD} Top Left|meta|rot1`,
+         rootMetaDesc: `_${iI} Top Left|meta|rot1`,
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14663` → after: `L14672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14672) · [Before (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14663)

```diff
-         blockModel: `_${sD} Top Left`,
+         blockModel: `_${rI} Top Left`,
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14667` → after: `L14676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14676) · [Before (L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14667)

```diff
-       ...Ps(`_${FD} Top Right`, {
+       ...Rr(`_${iI} Top Right`, {
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14672` → after: `L14681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14681) · [Before (L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14672)

```diff
-         rootMetaDesc: `_${FD} Top Right|meta|rot1`,
+         rootMetaDesc: `_${iI} Top Right|meta|rot1`,
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14676` → after: `L14685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14685) · [Before (L14676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14676)

```diff
-         blockModel: `_${sD} Top Right`,
+         blockModel: `_${rI} Top Right`,
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14680` → after: `L14689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14689) · [Before (L14680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14680)

```diff
-       ...Ps(`${FD}`, {
+       ...Rr(`${iI}`, {
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14685` → after: `L14694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14694) · [Before (L14685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14685)

```diff
-         rootMetaDesc: `${FD}|meta|rot1`,
+         rootMetaDesc: `${iI}|meta|rot1`,
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14689` → after: `L14698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14698) · [Before (L14689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14689)

```diff
-         blockModel: `_${sD} Bottom Left`,
+         blockModel: `_${rI} Bottom Left`,
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14693` → after: `L14702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14702) · [Before (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14693)

```diff
-       ...Ps(`_${FD} Bottom Right`, {
+       ...Rr(`_${iI} Bottom Right`, {
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14698` → after: `L14707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14707) · [Before (L14698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14698)

```diff
-         rootMetaDesc: `_${FD} Bottom Right|meta|rot1`,
+         rootMetaDesc: `_${iI} Bottom Right|meta|rot1`,
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14702` → after: `L14711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14711) · [Before (L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14702)

```diff
-         blockModel: `_${sD} Bottom Right`,
+         blockModel: `_${rI} Bottom Right`,
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14710-L14711` → after: `L14719-L14720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14719-L14720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14719-L14720) · [Before (L14710-L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14710-L14711)

```diff
-     const UD = `_${DD} Back`,
-       xD = `_${DD} Dish`,
+     const mI = `_${II} Back`,
+       EI = `_${II} Dish`,
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14718` → after: `L14727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14727) · [Before (L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14718)

```diff
-           translationKey: `item:${wk(DD)}`
+           translationKey: `item:${Ir(II)}`
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14726` → after: `L14735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14735) · [Before (L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14726)

```diff
-         rootMetaDesc: `${DD}|meta|rot1`
+         rootMetaDesc: `${II}|meta|rot1`
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14739` → after: `L14748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14748) · [Before (L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14739)

```diff
-         rootMetaDesc: `${UD}|meta|rot1`
+         rootMetaDesc: `${mI}|meta|rot1`
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14746` → after: `L14755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14755) · [Before (L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14746)

```diff
-         rootMetaDesc: `${xD}|meta|rot1`,
+         rootMetaDesc: `${EI}|meta|rot1`,
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14788` → after: `L14797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14797) · [Before (L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14788)

```diff
-         rootMetaDesc: `${uD}|meta|rot1`,
+         rootMetaDesc: `${wI}|meta|rot1`,
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14840` → after: `L14849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14849) · [Before (L14840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14840)

```diff
-     return `_${JU} ${FD} L${JD}`
+     return `_${im} ${iI} L${JI}`
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14844` → after: `L14853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14853) · [Before (L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14844)

```diff
-     return 1 === DD ? JU : `${JU} S${DD}`
+     return 1 === II ? im : `${im} S${II}`
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14850` → after: `L14859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14859) · [Before (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14850)

```diff
-         translationKey: `item:small${DD.replaceAll(" ","")}Pod`
+         translationKey: `item:small${II.replaceAll(" ","")}Pod`
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14853` → after: `L14862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14862) · [Before (L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14853)

```diff
-       itemTexture: `small_pod_${Wk(DD)}_icon`,
+       itemTexture: `small_pod_${Jr(II)}_icon`,
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14864` → after: `L14873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14873) · [Before (L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14864)

```diff
-       [`Small ${DD} Pod`]: {
+       [`Small ${II} Pod`]: {
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14866` → after: `L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14875) · [Before (L14866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14866)

```diff
-         blockModel: `Small ${DD} Pod`
+         blockModel: `Small ${II} Pod`
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14868` → after: `L14877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14877) · [Before (L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14868)

```diff
-       [`_Small ${DD} Pod Mid`]: {
+       [`_Small ${II} Pod Mid`]: {
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14870` → after: `L14879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14879) · [Before (L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14870)

```diff
-         blockModel: `_Small ${DD} Pod Mid`
+         blockModel: `_Small ${II} Pod Mid`
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14872` → after: `L14881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14881) · [Before (L14872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14872)

```diff
-       [`_Small ${DD} Pod Top`]: {
+       [`_Small ${II} Pod Top`]: {
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14874` → after: `L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14883) · [Before (L14874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14874)

```diff
-         blockModel: `_Small ${DD} Pod Top`
+         blockModel: `_Small ${II} Pod Top`
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14897` → after: `L14906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14906) · [Before (L14897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14897)

```diff
-     console.assert("meta|rot1|bot" === JD.rootMetaDesc.split("|").slice(1).join("|"), `${DD} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof JD.blockModel, `${DD} root block .blockModel must be a string`);
+     console.assert("meta|rot1|bot" === JI.rootMetaDesc.split("|").slice(1).join("|"), `${II} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof JI.blockModel, `${II} root block .blockModel must be a string`);
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14915` → after: `L14924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14924) · [Before (L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14915)

```diff
-         yRotOffset: Math.PI + (null !== UD && void 0 !== UD ? UD : 0),
+         yRotOffset: Math.PI + (null !== mI && void 0 !== mI ? mI : 0),
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14924` → after: `L14933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14933) · [Before (L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14924)

```diff
-         [`${DD}|meta|rot1|top`]: {
+         [`${II}|meta|rot1|top`]: {
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14928` → after: `L14937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14937) · [Before (L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14928)

```diff
-       [`${DD}|meta|rot1|side`]: {
+       [`${II}|meta|rot1|side`]: {
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14931` → after: `L14940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14940) · [Before (L14931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14931)

```diff
-       [`${DD}|meta|rot2|side`]: {
+       [`${II}|meta|rot2|side`]: {
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14934` → after: `L14943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14943) · [Before (L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14934)

```diff
-       [`${DD}|meta|rot3|side`]: {
+       [`${II}|meta|rot3|side`]: {
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L14937` → after: `L14946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R14946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L14946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14946) · [Before (L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L14937)

```diff
-       [`${DD}|meta|rot4|side`]: {
+       [`${II}|meta|rot4|side`]: {
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15043` → after: `L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15052) · [Before (L15043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15043)

```diff
-       animTextures: [0, 1, 2, 3].map((JD => `${DD}_running${JD}`)),
+       animTextures: [0, 1, 2, 3].map((JI => `${II}_running${JI}`)),
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15051-L15052` → after: `L15060-L15061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15060-L15061) · [Before (L15051-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15051-L15052)

```diff
-     const UD = FD ? qU(`${DD}_side`) : `${DD}_side`,
-       xD = null !== (kD = JD.underside) && void 0 !== kD ? kD : "machine_side";
+     const mI = iI ? cm(`${II}_side`) : `${II}_side`,
+       EI = null !== (pI = JI.underside) && void 0 !== pI ? pI : "machine_side";
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15054` → after: `L15063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15063) · [Before (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15054)

```diff
-       textureInfo: [UD, `${DD}_top`, xD],
+       textureInfo: [mI, `${II}_top`, EI],
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15057-L15059` → after: `L15066-L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15066-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15066-L15068) · [Before (L15057-L15059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15057-L15059)

```diff
-     const dD = FD && JD.backRuns ? qU(`${DD}_back`) : `${DD}_back`,
-       uD = [1, 2, 3, 4].map((JD => `${DD}_top[rot[${JD}`)),
-       pD = [null !== (sD = JD.front) && void 0 !== sD ? sD : `${DD}_front`, UD, ...uD, xD, dD];
+     const gI = iI && JI.backRuns ? cm(`${II}_back`) : `${II}_back`,
+       wI = [1, 2, 3, 4].map((JI => `${II}_top[rot[${JI}`)),
+       MI = [null !== (rI = JI.front) && void 0 !== rI ? rI : `${II}_front`, mI, ...wI, EI, gI];
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15061` → after: `L15070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15070) · [Before (L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15061)

```diff
-       const JD = FD ? qU(`${DD}_side_flip`) : `${DD}_side_flip`;
+       const JI = iI ? cm(`${II}_side_flip`) : `${II}_side_flip`;
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15076` → after: `L15085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15085) · [Before (L15076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15076)

```diff
-         translationKey: `item:${DD}`
+         translationKey: `item:${II}`
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15079` → after: `L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15088) · [Before (L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15079)

```diff
-         translationKey: `item:${DD}Description`
+         translationKey: `item:${II}Description`
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15098` → after: `L15107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15107) · [Before (L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15098)

```diff
-       rootMetaDesc: `${DD}|meta|rot1`
+       rootMetaDesc: `${II}|meta|rot1`
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15109` → after: `L15118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15118) · [Before (L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15109)

```diff
-       dD[`${DD}|meta|rot${sD+1}|Running`] = {
+       gI[`${II}|meta|rot${rI+1}|Running`] = {
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15112` → after: `L15121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15121) · [Before (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15112)

```diff
-         Zr: kD
+         wL: pI
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15125` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15134) · [Before (L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15125)

```diff
-     return null !== FD ? `${DD}|meta|rot${JD}|${FD}` : 1 === JD ? DD : `${DD}|meta|rot${JD}`
+     return null !== iI ? `${II}|meta|rot${JI}|${iI}` : 1 === JI ? II : `${II}|meta|rot${JI}`
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15127` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15136) · [Before (L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15127)

```diff
-   UF.x, UF.x;
+   Ei.A, Ei.A;
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15129` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15138) · [Before (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15129)

```diff
-     mU = (0, BF.c)([
+     Gm = (0, qi.b)([
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15139` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15148) · [Before (L15139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15139)

```diff
-         translationKey: `item:${DD}`
+         translationKey: `item:${II}`
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15142` → after: `L15151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15151) · [Before (L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15142)

```diff
-         translationKey: `item:${DD}Description`
+         translationKey: `item:${II}Description`
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15150` → after: `L15159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15159) · [Before (L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15150)

```diff
-       Cr: mU,
+       gL: Gm,
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15166` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15175) · [Before (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15166)

```diff
-       rootMetaDesc: `${DD}|meta|rot1`
+       rootMetaDesc: `${II}|meta|rot1`
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15168` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15177) · [Before (L15168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15168)

```diff
-     for (let xD = 1; xD <= 4; xD++) UD[1 === xD ? DD : `${DD}|meta|rot${xD}`].surfaceVelocity = EU(xD, sD);
+     for (let EI = 1; EI <= 4; EI++) mI[1 === EI ? II : `${II}|meta|rot${EI}`].surfaceVelocity = om(EI, rI);
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15176` → after: `L15185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15185) · [Before (L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15176)

```diff
-       const dD = `${FD}_${"turnLeft"===xD?"turn_left":"turn_right"}`;
+       const gI = `${iI}_${"turnLeft"===EI?"turn_left":"turn_right"}`;
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15191` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15200) · [Before (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15191)

```diff
-           translationKey: `item:${JD}`
+           translationKey: `item:${JI}`
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15194` → after: `L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15203) · [Before (L15194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15194)

```diff
-           translationKey: `item:${JD}Description`
+           translationKey: `item:${JI}Description`
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15197` → after: `L15206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15206) · [Before (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15197)

```diff
-         textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((JD => `${DD}[rot[${JD}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
+         textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((JI => `${II}[rot[${JI}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15204` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15213) · [Before (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15204)

```diff
-         rootMetaDesc: `${DD}|meta|rot1`
+         rootMetaDesc: `${II}|meta|rot1`
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15207` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15216) · [Before (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15207)

```diff
-       kD[`${DD}|meta|rot${sD+1}|exit`] = {
+       pI[`${II}|meta|rot${rI+1}|exit`] = {
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15217` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15226) · [Before (L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15217)

```diff
-         translationKey: `item:${JD}`
+         translationKey: `item:${JI}`
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15220` → after: `L15229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15229) · [Before (L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15220)

```diff
-         translationKey: `item:${JD}Description`
+         translationKey: `item:${JI}Description`
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15223` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15232) · [Before (L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15223)

```diff
-       textureInfo: [`${FD}_top`, `${FD}_side`, "conveyor_belt_bottom"],
+       textureInfo: [`${iI}_top`, `${iI}_side`, "conveyor_belt_bottom"],
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15248` → after: `L15257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15257) · [Before (L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15248)

```diff
-       Zr: FD,
+       wL: iI,
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15256` → after: `L15265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15265) · [Before (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15256)

```diff
-         translationKey: `item:${JD}`
+         translationKey: `item:${JI}`
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15259` → after: `L15268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15268) · [Before (L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15259)

```diff
-         translationKey: `item:${JD}Description`
+         translationKey: `item:${JI}Description`
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15262` → after: `L15271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15271) · [Before (L15262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15262)

```diff
-       textureInfo: [`${FD}_side`, `${FD}_top`],
+       textureInfo: [`${iI}_side`, `${iI}_top`],
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15276` → after: `L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15285) · [Before (L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15276)

```diff
-         translationKey: `item:${JD}`
+         translationKey: `item:${JI}`
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15279` → after: `L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15288) · [Before (L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15279)

```diff
-         translationKey: `item:${JD}Description`
+         translationKey: `item:${JI}Description`
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15282` → after: `L15291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15291) · [Before (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15282)

```diff
-       textureInfo: [`${FD}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${FD}_side`],
+       textureInfo: [`${iI}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${iI}_side`],
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15297` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15306) · [Before (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15297)

```diff
-         translationKey: `item:${JD}`
+         translationKey: `item:${JI}`
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15300` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15309) · [Before (L15300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15300)

```diff
-         translationKey: `item:${JD}Description`
+         translationKey: `item:${JI}Description`
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15309` → after: `L15318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15318) · [Before (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15309)

```diff
-         Zr: kD
+         wL: pI
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15324` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15333) · [Before (L15324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15324)

```diff
-       underside: `${DD}_bottom`,
+       underside: `${II}_bottom`,
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15334-L15335` → after: `L15343-L15344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15343-L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15343-L15344) · [Before (L15334-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15334-L15335)

```diff
-     const kD = "cryo" === DD ? XU : QU;
-     return FD || 0 !== JD ? `${kD}|meta|conn|${Dx(JD)}${FD?"|Full":""}` : kD
+     const pI = "cryo" === II ? zm : lm;
+     return iI || 0 !== JI ? `${pI}|meta|conn|${iE(JI)}${iI?"|Full":""}` : pI
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15340` → after: `L15349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15349) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15340)

```diff
-     return 0 === DD ? WU : `${WU}|meta|rot1|Fill${DD}`
+     return 0 === II ? IE : `${IE}|meta|rot1|Fill${II}`
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15344` → after: `L15353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15353) · [Before (L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15344)

```diff
-     const JD = as.filter(((JD, FD) => DD >> FD & 1));
+     const JI = Sr.filter(((JI, iI) => II >> iI & 1));
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15351` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15360) · [Before (L15351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15351)

```diff
-           translationKey: `item:${FD}`
+           translationKey: `item:${iI}`
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15371` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15380) · [Before (L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15371)

```diff
-         blockModel: `${kD}_${Dx(dD)}`,
+         blockModel: `${pI}_${iE(gI)}`,
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15373` → after: `L15382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15382) · [Before (L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15373)

```diff
-           rootMetaDesc: `${FD}|meta|conn|none`
+           rootMetaDesc: `${iI}|meta|conn|none`
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15395` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15404) · [Before (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15395)

```diff
-       const FD = px(`fluid_tank_fill${JD}`, 4, "_", 300),
+       const iI = xE(`fluid_tank_fill${JI}`, 4, "_", 300),
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15439` → after: `L15448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15448) · [Before (L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15439)

```diff
-       }, ((JD, kD) => `${DD}${FD}${kD}`)),
+       }, ((JI, pI) => `${II}${iI}${pI}`)),
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15445` → after: `L15454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15454) · [Before (L15445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15445)

```diff
-     return [`${DD}0`, px(DD, JD, "")]
+     return [`${II}0`, xE(II, JI, "")]
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15449` → after: `L15458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15458) · [Before (L15449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15449)

```diff
-     return [1, 2, 3, 4].map((JD => `${DD}[rot[${JD}`))
+     return [1, 2, 3, 4].map((JI => `${II}[rot[${JI}`))
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15455` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15464) · [Before (L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15455)

```diff
-         translationKey: `item:${DD}`
+         translationKey: `item:${II}`
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15458` → after: `L15467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15467) · [Before (L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15458)

```diff
-         translationKey: `item:${DD}Description`
+         translationKey: `item:${II}Description`
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15487` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15496) · [Before (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15487)

```diff
-       [`${DD}|meta|rot1|${FD}`]: {
+       [`${II}|meta|rot1|${iI}`]: {
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15497` → after: `L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15506) · [Before (L15497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15497)

```diff
-       rootMetaDesc: `${DD}|meta|rot1`
+       rootMetaDesc: `${II}|meta|rot1`
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15504` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15513) · [Before (L15504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15504)

```diff
-       sD[`${DD}|meta|rot${UD+1}|${JD}`] = {
+       rI[`${II}|meta|rot${mI+1}|${JI}`] = {
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15513` → after: `L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15522) · [Before (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15513)

```diff
-     for (let UD = 1; UD <= 4; UD++) sD[`${DD}|meta|rot${UD}|${FD}`] = {
+     for (let mI = 1; mI <= 4; mI++) rI[`${II}|meta|rot${mI}|${iI}`] = {
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15528` → after: `L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15537) · [Before (L15528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15528)

```diff
-           Zr: JD
+           wL: JI
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15534` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15543) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15534)

```diff
-         animTextures: [`${UD.texture}0`, `${UD.texture}1`],
+         animTextures: [`${mI.texture}0`, `${mI.texture}1`],
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15552` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15561) · [Before (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15552)

```diff
-         Zr: yU
+         wL: Dm
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15611` → after: `L15620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15620) · [Before (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15611)

```diff
-       Zr: [8, 3, 8]
+       wL: [8, 3, 8]
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15619` → after: `L15628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15628) · [Before (L15619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15619)

```diff
-       Zr: [2, 6, 3]
+       wL: [2, 6, 3]
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15628` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15637) · [Before (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15628)

```diff
-       Zr: [6, 10, 2]
+       wL: [6, 10, 2]
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15633` → after: `L15642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15642) · [Before (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15633)

```diff
-     return tx(DD, [`${JD}_side`, `${JD}_top`], {
+     return PE(II, [`${JI}_side`, `${JI}_top`], {
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15658` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15667) · [Before (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15658)

```diff
-       kind: "cJ",
+       kind: "Fm",
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15666` → after: `L15675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15675) · [Before (L15666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15666)

```diff
-     return `${DD}|Flow${JD}`
+     return `${II}|Flow${JI}`
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15676` → after: `L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15685) · [Before (L15676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15676)

```diff
-     return `${DD}|Falling`
+     return `${II}|Falling`
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15680` → after: `L15689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15689) · [Before (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15680)

```diff
-     vx = ["cJ"],
+     RE = ["Fm"],
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15689` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15698) · [Before (L15689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15689)

```diff
-         }, ((DD, JD) => `water_v2_${JD}`)),
+         }, ((II, JI) => `water_v2_${JI}`)),
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15706` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15715) · [Before (L15706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15706)

```diff
-       st: !0,
+       Pk: !0,
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15710` → after: `L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15719) · [Before (L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15710)

```diff
-         Zr: [14, 8, 2]
+         wL: [14, 8, 2]
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15723` → after: `L15732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15732) · [Before (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15723)

```diff
-         translationKey: `item:${kD}`
+         translationKey: `item:${pI}`
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15751` → after: `L15760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15760) · [Before (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15751)

```diff
-     return `${Ax} ${DD}`
+     return `${Jg} ${II}`
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15755` → after: `L15764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15764) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15755)

```diff
-     return `${Dd} ${DD}`
+     return `${ig} ${II}`
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15759` → after: `L15768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15768) · [Before (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15759)

```diff
-     return `${Jd} ${DD}`
+     return `${pg} ${II}`
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15779` → after: `L15788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15788) · [Before (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15779)

```diff
-     return `${DD}|meta|single`
+     return `${II}|meta|single`
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15786-L15787` → after: `L15795-L15796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15795-L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15795-L15796) · [Before (L15786-L15787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15786-L15787)

```diff
-     if (JD.slice(kD.length) !== sD) throw new Error(`${DD} and ${JD}: an animation's frames must share a rotation to bake between them`);
-     return `${FD}~${kD}~50${sD}`
+     if (JI.slice(pI.length) !== rI) throw new Error(`${II} and ${JI}: an animation's frames must share a rotation to bake between them`);
+     return `${iI}~${pI}~50${rI}`
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15793` → after: `L15802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15802) · [Before (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15793)

```diff
-     const FD = null !== (JD = DD.animationInterval) && void 0 !== JD ? JD : 200,
+     const iI = null !== (JI = II.animationInterval) && void 0 !== JI ? JI : 200,
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L15801` → after: `L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R15810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15810) · [Before (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L15801)

```diff
-       Zj: () => (FD = DD(), FD.length),
+       Ax: () => (iI = II(), iI.length),
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16041` → after: `L16050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16050) · [Before (L16041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16041)

```diff
-       block: "Maple" === DD ? "Showcase" : `${DD} Item Pedestal`
+       block: "Maple" === II ? "Showcase" : `${II} Item Pedestal`
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16049` → after: `L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16058) · [Before (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16049)

```diff
-   const Sd = ["Red", "Green", "Blue", "Yellow"].map((DD => `${DD} Present`));
+   const Kg = ["Red", "Green", "Blue", "Yellow"].map((II => `${II} Present`));
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16070` → after: `L16079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16079) · [Before (L16070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16070)

```diff
-     Zr: [14, 8, 11],
+     wL: [14, 8, 11],
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16097` → after: `L16106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16106) · [Before (L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16097)

```diff
-   const qd = (0, BF.c)([
+   const ng = (0, qi.b)([
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16401` → after: `L16410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16410) · [Before (L16401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16401)

```diff
-         translationKey: `item:${wk(DD)}ConcreteStairs`
+         translationKey: `item:${Ir(II)}ConcreteStairs`
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16404` → after: `L16413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16413) · [Before (L16404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16404)

```diff
-       textureInfo: `${Wk(DD)}_concrete`,
+       textureInfo: `${Jr(II)}_concrete`,
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16408` → after: `L16417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16417) · [Before (L16408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16408)

```diff
-         colour: `$t(colour:${Wk(DD)})`
+         colour: `$t(colour:${Jr(II)})`
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16420` → after: `L16429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16429) · [Before (L16420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16420)

```diff
-         textureInfo: `chalk_${Wk(DD)}`,
+         textureInfo: `chalk_${Jr(II)}`,
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16425` → after: `L16434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16434) · [Before (L16425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16425)

```diff
-         colour: `$t(colour:${Wk(DD)})`
+         colour: `$t(colour:${Jr(II)})`
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L16437` → after: `L16446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R16446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L16446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16446) · [Before (L16437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L16437)

```diff
-         textureInfo: `chalk_bricks_${Wk(DD)}`,
+         textureInfo: `chalk_bricks_${Jr(II)}`,
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17065` → after: `L17074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R17074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L17074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17074) · [Before (L17065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17065)

```diff
-         Zr: [4, 4, 0]
+         wL: [4, 4, 0]
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17075` → after: `L17084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R17084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L17084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17084) · [Before (L17075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17075)

```diff
-         Zr: [0, 0, 2]
+         wL: [0, 0, 2]
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17085` → after: `L17094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R17094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L17094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17094) · [Before (L17085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17085)

```diff
-         Zr: [1, 3, 1]
+         wL: [1, 3, 1]
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17107` → after: `L17116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R17116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L17116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17116) · [Before (L17107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17107)

```diff
-         Zr: [2, 5, 5]
+         wL: [2, 5, 5]
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17641` → after: `L17650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R17650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L17650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17650) · [Before (L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17641)

```diff
-         Zr: [14, 10, 4]
+         wL: [14, 10, 4]
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17667` → after: `L17676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R17676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L17676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17676) · [Before (L17667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17667)

```diff
-         Zr: [14, 14, 14]
+         wL: [14, 14, 14]
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17679` → after: `L17688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R17688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L17688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17688) · [Before (L17679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17679)

```diff
-         st: !0,
+         Pk: !0,
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17819` → after: `L17828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R17828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L17828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17828) · [Before (L17819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17819)

```diff
-         Zr: [5, 14, 14]
+         wL: [5, 14, 14]
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L17832` → after: `L17841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R17841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L17841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17841) · [Before (L17832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L17832)

```diff
-         Zr: [15, 15, 13]
+         wL: [15, 15, 13]
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L18056` → after: `L18065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R18065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L18065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L18065) · [Before (L18056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L18056)

```diff
-         Zr: [8, 5, 2],
+         wL: [8, 5, 2],
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L19595` → after: `L19604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R19604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L19604) · [Before (L19595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L19595)

```diff
-         Zr: [6, 6, 6]
+         wL: [6, 6, 6]
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L19629` → after: `L19638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R19638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L19638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L19638) · [Before (L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L19629)

```diff
-         Zr: [9, 3, 1]
+         wL: [9, 3, 1]
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L21720` → after: `L21729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R21729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L21729) · [Before (L21720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L21720)

```diff
-         Zr: [14, 10, 4]
+         wL: [14, 10, 4]
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22126` → after: `L22135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22135) · [Before (L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22126)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22143` → after: `L22152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22152) · [Before (L22143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22143)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22160` → after: `L22169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22169) · [Before (L22160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22160)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22177` → after: `L22186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22186) · [Before (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22177)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22194` → after: `L22203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22203) · [Before (L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22194)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22211` → after: `L22220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22220) · [Before (L22211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22211)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22228` → after: `L22237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22237) · [Before (L22228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22228)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22245` → after: `L22254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22254) · [Before (L22245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22245)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22262` → after: `L22271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22271) · [Before (L22262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22262)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22279` → after: `L22288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22288) · [Before (L22279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22279)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22296` → after: `L22305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22305) · [Before (L22296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22296)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22313` → after: `L22322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22322) · [Before (L22313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22313)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22330` → after: `L22339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22339) · [Before (L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22330)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22347` → after: `L22356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22356) · [Before (L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22347)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22364` → after: `L22373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22373) · [Before (L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22364)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22381` → after: `L22390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22390) · [Before (L22381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22381)

```diff
-         Cr: qd,
+         gL: ng,
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22421` → after: `L22430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22430) · [Before (L22421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22421)

```diff
-           [`${DD}|meta|rot2|books6`]: {
+           [`${II}|meta|rot2|books6`]: {
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22424` → after: `L22433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22433) · [Before (L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22424)

```diff
-           [`${DD}|meta|rot3|books6`]: {
+           [`${II}|meta|rot3|books6`]: {
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22427` → after: `L22436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22436) · [Before (L22427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22427)

```diff
-           [`${DD}|meta|rot4|books6`]: {
+           [`${II}|meta|rot4|books6`]: {
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22430` → after: `L22439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22439) · [Before (L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22430)

```diff
-           [`Empty ${DD}`]: Object.assign({
+           [`Empty ${II}`]: Object.assign({
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22437` → after: `L22446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22446) · [Before (L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22437)

```diff
-             rootMetaDesc: `Empty ${DD}|meta|rot1|books0`
+             rootMetaDesc: `Empty ${II}|meta|rot1|books0`
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22439` → after: `L22448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22448) · [Before (L22439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22439)

```diff
-           [`Empty ${DD}|meta|rot2|books0`]: Object.assign({
+           [`Empty ${II}|meta|rot2|books0`]: Object.assign({
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22444` → after: `L22453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22453) · [Before (L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22444)

```diff
-           [`Empty ${DD}|meta|rot3|books0`]: Object.assign({
+           [`Empty ${II}|meta|rot3|books0`]: Object.assign({
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22449` → after: `L22458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22458) · [Before (L22449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22449)

```diff
-           [`Empty ${DD}|meta|rot4|books0`]: Object.assign({
+           [`Empty ${II}|meta|rot4|books0`]: Object.assign({
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22456` → after: `L22465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22465) · [Before (L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22456)

```diff
-           [`${DD}|meta|rot1|books${uD}`]: Object.assign({
+           [`${II}|meta|rot1|books${wI}`]: Object.assign({
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22462` → after: `L22471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22471) · [Before (L22462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22462)

```diff
-           [`${DD}|meta|rot2|books${uD}`]: Object.assign({
+           [`${II}|meta|rot2|books${wI}`]: Object.assign({
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22468` → after: `L22477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22477) · [Before (L22468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22468)

```diff
-           [`${DD}|meta|rot3|books${uD}`]: Object.assign({
+           [`${II}|meta|rot3|books${wI}`]: Object.assign({
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22474` → after: `L22483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22483) · [Before (L22474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22474)

```diff
-           [`${DD}|meta|rot4|books${uD}`]: Object.assign({
+           [`${II}|meta|rot4|books${wI}`]: Object.assign({
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22517` → after: `L22526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22526) · [Before (L22517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22517)

```diff
-           [`${DD}|meta|rot2|empty`]: {
+           [`${II}|meta|rot2|empty`]: {
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22520` → after: `L22529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22529) · [Before (L22520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22520)

```diff
-           [`${DD}|meta|rot3|empty`]: {
+           [`${II}|meta|rot3|empty`]: {
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22523` → after: `L22532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22532) · [Before (L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22523)

```diff
-           [`${DD}|meta|rot4|empty`]: {
+           [`${II}|meta|rot4|empty`]: {
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22526` → after: `L22535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22535) · [Before (L22526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22526)

```diff
-           [`${DD}|meta|rot1|full`]: Object.assign({
+           [`${II}|meta|rot1|full`]: Object.assign({
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22531` → after: `L22540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22540) · [Before (L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22531)

```diff
-           [`${DD}|meta|rot2|full`]: Object.assign({
+           [`${II}|meta|rot2|full`]: Object.assign({
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22536` → after: `L22545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22545) · [Before (L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22536)

```diff
-           [`${DD}|meta|rot3|full`]: Object.assign({
+           [`${II}|meta|rot3|full`]: Object.assign({
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22541` → after: `L22550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22550) · [Before (L22541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22541)

```diff
-           [`${DD}|meta|rot4|full`]: Object.assign({
+           [`${II}|meta|rot4|full`]: Object.assign({
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22810-L22811` → after: `L22819-L22820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22819-L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22819-L22820) · [Before (L22810-L22811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22810-L22811)

```diff
-           const FD = `${JD.toLowerCase().split(" ").join("_")}_concrete`;
-           Object.assign(DD, ms(`${JD} Concrete Slab`, {
+           const iI = `${JI.toLowerCase().split(" ").join("_")}_concrete`;
+           Object.assign(II, Gr(`${JI} Concrete Slab`, {
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22813` → after: `L22822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22822) · [Before (L22813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22813)

```diff
-               translationKey: `item:${wk(JD)}ConcreteSlab`
+               translationKey: `item:${Ir(JI)}ConcreteSlab`
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L22819-L22820` → after: `L22828-L22829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R22828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L22828-L22829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22828-L22829) · [Before (L22819-L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L22819-L22820)

```diff
-             slabFullBlock: `${JD} Concrete`,
-             rootMetaDesc: `${JD} Concrete Slab|meta|rot1|bot`
+             slabFullBlock: `${JI} Concrete`,
+             rootMetaDesc: `${JI} Concrete Slab|meta|rot1|bot`
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23312-L23313` → after: `L23321-L23322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R23321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L23321-L23322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23321-L23322) · [Before (L23312-L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23312-L23313)

```diff
-       ...dU((DD => `${DD} Paintball Explosive`), {
-         textureInfo: DD => [`explosive_paint_${Wk(DD)}_side`, `explosive_paint_${Wk(DD)}_top`],
+       ...wm((II => `${II} Paintball Explosive`), {
+         textureInfo: II => [`explosive_paint_${Jr(II)}_side`, `explosive_paint_${Jr(II)}_top`],
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23318-L23319` → after: `L23327-L23328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R23327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L23327-L23328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23327-L23328) · [Before (L23318-L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23318-L23319)

```diff
-       ...dU((DD => `${DD} Quick Paintball Explosive`), {
-         textureInfo: DD => `explosive_paint_quick_${Wk(DD)}`,
+       ...wm((II => `${II} Quick Paintball Explosive`), {
+         textureInfo: II => `explosive_paint_quick_${Jr(II)}`,
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23323-L23324` → after: `L23332-L23333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R23332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L23332-L23333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23332-L23333) · [Before (L23323-L23324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23323-L23324)

```diff
-       ...dU((DD => `${DD} Seeking Paintball Explosive`), {
-         textureInfo: DD => `explosive_paint_seeking_${Wk(DD)}`,
+       ...wm((II => `${II} Seeking Paintball Explosive`), {
+         textureInfo: II => `explosive_paint_seeking_${Jr(II)}`,
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23328-L23329` → after: `L23337-L23338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R23337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L23337-L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23337-L23338) · [Before (L23328-L23329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23328-L23329)

```diff
-       ...dU((DD => `${DD} Sticky Paintball Explosive`), {
-         textureInfo: DD => `explosive_paint_sticky_${Wk(DD)}`,
+       ...wm((II => `${II} Sticky Paintball Explosive`), {
+         textureInfo: II => `explosive_paint_sticky_${Jr(II)}`,
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23749` → after: `L23758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R23758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23758) · [Before (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23749)

```diff
-         st: !0,
+         Pk: !0,
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L23752` → after: `L23761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R23761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L23761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23761) · [Before (L23752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L23752)

```diff
-         Zr: [14, 8, 2]
+         wL: [14, 8, 2]
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24010` → after: `L24019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24019) · [Before (L24010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24010)

```diff
-       ...dU((DD => `Spawn Block (${DD})`), {
+       ...wm((II => `Spawn Block (${II})`), {
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24012` → after: `L24021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24021) · [Before (L24012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24012)

```diff
-           translationKey: `item:${wk(DD)}SpawnBlock`
+           translationKey: `item:${Ir(II)}SpawnBlock`
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24015` → after: `L24024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24024) · [Before (L24015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24015)

```diff
-         textureInfo: DD => [`${Wk(DD)}_spawn_block_top[rot[1`, `${Wk(DD)}_spawn_block_top[rot[2`, `${Wk(DD)}_spawn_block_top[rot[3`, `${Wk(DD)}_spawn_block_top[rot[4`, `${Wk(DD)}_spawn_block_side`],
+         textureInfo: II => [`${Jr(II)}_spawn_block_top[rot[1`, `${Jr(II)}_spawn_block_top[rot[2`, `${Jr(II)}_spawn_block_top[rot[3`, `${Jr(II)}_spawn_block_top[rot[4`, `${Jr(II)}_spawn_block_side`],
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24018` → after: `L24027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24027) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24018)

```diff
-         rootMetaDesc: DD => `Spawn Block (${DD})|meta|rot1`,
+         rootMetaDesc: II => `Spawn Block (${II})|meta|rot1`,
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24023` → after: `L24032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24032) · [Before (L24023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24023)

```diff
-       ...dU((DD => `Spawn Block (${DD})|meta|rot2`), {
+       ...wm((II => `Spawn Block (${II})|meta|rot2`), {
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24025` → after: `L24034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24034) · [Before (L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24025)

```diff
-         textureInfo: DD => [`${Wk(DD)}_spawn_block_top[rot[1`, `${Wk(DD)}_spawn_block_top[rot[2`, `${Wk(DD)}_spawn_block_top[rot[3`, `${Wk(DD)}_spawn_block_top[rot[4`, `${Wk(DD)}_spawn_block_side`],
+         textureInfo: II => [`${Jr(II)}_spawn_block_top[rot[1`, `${Jr(II)}_spawn_block_top[rot[2`, `${Jr(II)}_spawn_block_top[rot[3`, `${Jr(II)}_spawn_block_top[rot[4`, `${Jr(II)}_spawn_block_side`],
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24029` → after: `L24038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24038) · [Before (L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24029)

```diff
-       ...dU((DD => `Spawn Block (${DD})|meta|rot3`), {
+       ...wm((II => `Spawn Block (${II})|meta|rot3`), {
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24031` → after: `L24040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24040) · [Before (L24031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24031)

```diff
-         textureInfo: DD => [`${Wk(DD)}_spawn_block_top[rot[1`, `${Wk(DD)}_spawn_block_top[rot[2`, `${Wk(DD)}_spawn_block_top[rot[3`, `${Wk(DD)}_spawn_block_top[rot[4`, `${Wk(DD)}_spawn_block_side`],
+         textureInfo: II => [`${Jr(II)}_spawn_block_top[rot[1`, `${Jr(II)}_spawn_block_top[rot[2`, `${Jr(II)}_spawn_block_top[rot[3`, `${Jr(II)}_spawn_block_top[rot[4`, `${Jr(II)}_spawn_block_side`],
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24035` → after: `L24044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24044) · [Before (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24035)

```diff
-       ...dU((DD => `Spawn Block (${DD})|meta|rot4`), {
+       ...wm((II => `Spawn Block (${II})|meta|rot4`), {
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24037` → after: `L24046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24046) · [Before (L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24037)

```diff
-         textureInfo: DD => [`${Wk(DD)}_spawn_block_top[rot[1`, `${Wk(DD)}_spawn_block_top[rot[2`, `${Wk(DD)}_spawn_block_top[rot[3`, `${Wk(DD)}_spawn_block_top[rot[4`, `${Wk(DD)}_spawn_block_side`],
+         textureInfo: II => [`${Jr(II)}_spawn_block_top[rot[1`, `${Jr(II)}_spawn_block_top[rot[2`, `${Jr(II)}_spawn_block_top[rot[3`, `${Jr(II)}_spawn_block_top[rot[4`, `${Jr(II)}_spawn_block_side`],
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24075` → after: `L24084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24084) · [Before (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24075)

```diff
-       ...dU((DD => `Generator Spawn Block (${DD})`), {
+       ...wm((II => `Generator Spawn Block (${II})`), {
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24077` → after: `L24086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24086) · [Before (L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24077)

```diff
-           translationKey: `item:${wk(DD)}GeneratorSpawnBlock`
+           translationKey: `item:${Ir(II)}GeneratorSpawnBlock`
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24080` → after: `L24089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24089) · [Before (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24080)

```diff
-         textureInfo: DD => [`${Wk(DD)}_gen_spawn_top`, `${Wk(DD)}_gen_spawn_coal`, `${Wk(DD)}_gen_spawn_iron`],
+         textureInfo: II => [`${Jr(II)}_gen_spawn_top`, `${Jr(II)}_gen_spawn_coal`, `${Jr(II)}_gen_spawn_iron`],
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24565` → after: `L24574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24574) · [Before (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24565)

```diff
-         Zr: [2, 0, 2]
+         wL: [2, 0, 2]
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24581` → after: `L24590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24590) · [Before (L24581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24581)

```diff
-         Zr: [4, 0, 4]
+         wL: [4, 0, 4]
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24597` → after: `L24606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24606) · [Before (L24597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24597)

```diff
-         Zr: [6, 0, 6]
+         wL: [6, 0, 6]
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24613` → after: `L24622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24622) · [Before (L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24613)

```diff
-         Zr: [8, 0, 8]
+         wL: [8, 0, 8]
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24629` → after: `L24638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24638) · [Before (L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24629)

```diff
-         Zr: [10, 0, 10]
+         wL: [10, 0, 10]
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24744` → after: `L24753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24753) · [Before (L24744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24744)

```diff
-         Zr: [7, 7, 2]
+         wL: [7, 7, 2]
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24770` → after: `L24779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24779) · [Before (L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24770)

```diff
-       ...dU((DD => `${DD} Chalk`), {
+       ...wm((II => `${II} Chalk`), {
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24774` → after: `L24783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24783) · [Before (L24774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24774)

```diff
-             colour: `$t(colour:${Wk(DD)})`
+             colour: `$t(colour:${Jr(II)})`
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24780` → after: `L24789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24789) · [Before (L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24780)

```diff
-             colour: `$t(colour:${Wk(DD)})`
+             colour: `$t(colour:${Jr(II)})`
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24784` → after: `L24793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24793) · [Before (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24784)

```diff
-         textureInfo: DD => `chalk_${Wk(DD)}`,
+         textureInfo: II => `chalk_${Jr(II)}`,
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24787` → after: `L24796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24796) · [Before (L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24787)

```diff
-       ...dU((DD => `${DD} Chalk Bricks`), {
+       ...wm((II => `${II} Chalk Bricks`), {
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24791` → after: `L24800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24800) · [Before (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24791)

```diff
-             colour: `$t(colour:${Wk(DD)})`
+             colour: `$t(colour:${Jr(II)})`
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24797` → after: `L24806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24806) · [Before (L24797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24797)

```diff
-             colour: `$t(colour:${Wk(DD)})`
+             colour: `$t(colour:${Jr(II)})`
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L24801` → after: `L24810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R24810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L24810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24810) · [Before (L24801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L24801)

```diff
-         textureInfo: DD => `chalk_bricks_${Wk(DD)}`,
+         textureInfo: II => `chalk_bricks_${Jr(II)}`,
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25342` → after: `L25351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25351) · [Before (L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25342)

```diff
-         Zr: pU("Black")
+         wL: um("Black")
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25356` → after: `L25365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25365) · [Before (L25356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25356)

```diff
-         Zr: pU("Blue")
+         wL: um("Blue")
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25370` → after: `L25379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25379) · [Before (L25370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25370)

```diff
-         Zr: pU("Brown")
+         wL: um("Brown")
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25384` → after: `L25393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25393) · [Before (L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25384)

```diff
-         Zr: pU("Cyan")
+         wL: um("Cyan")
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25398` → after: `L25407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25407) · [Before (L25398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25398)

```diff
-         Zr: pU("Gray")
+         wL: um("Gray")
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25412` → after: `L25421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25421) · [Before (L25412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25412)

```diff
-         Zr: pU("Green")
+         wL: um("Green")
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25426` → after: `L25435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25435) · [Before (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25426)

```diff
-         Zr: pU("Grey")
+         wL: um("Grey")
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25440` → after: `L25449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25449) · [Before (L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25440)

```diff
-         Zr: pU("Light Blue")
+         wL: um("Light Blue")
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25454` → after: `L25463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25463) · [Before (L25454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25454)

```diff
-         Zr: pU("Light Gray")
+         wL: um("Light Gray")
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25468` → after: `L25477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25477) · [Before (L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25468)

```diff
-         Zr: pU("Lime")
+         wL: um("Lime")
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25482` → after: `L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25491) · [Before (L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25482)

```diff
-         Zr: pU("Magenta")
+         wL: um("Magenta")
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25496` → after: `L25505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25505) · [Before (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25496)

```diff
-         Zr: pU("Orange")
+         wL: um("Orange")
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25510` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25519) · [Before (L25510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25510)

```diff
-         Zr: pU("Pink")
+         wL: um("Pink")
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25524` → after: `L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25533) · [Before (L25524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25524)

```diff
-         Zr: pU("Purple")
+         wL: um("Purple")
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25538` → after: `L25547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25547) · [Before (L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25538)

```diff
-         Zr: pU("Red")
+         wL: um("Red")
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25552` → after: `L25561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25561) · [Before (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25552)

```diff
-         Zr: pU("White")
+         wL: um("White")
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L25566` → after: `L25575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R25575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L25575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25575) · [Before (L25566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L25566)

```diff
-         Zr: pU("Yellow")
+         wL: um("Yellow")
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27051` → after: `L27060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27060) · [Before (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27051)

```diff
-         Zr: [5, 6, 8]
+         wL: [5, 6, 8]
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27671` → after: `L27680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27680) · [Before (L27671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27671)

```diff
-         Zr: [14, 14, 12]
+         wL: [14, 14, 12]
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27682` → after: `L27691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27691) · [Before (L27682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27682)

```diff
-       }((DD => `${DD} Torch`), {
+       }((II => `${II} Torch`), {
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27685` → after: `L27694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27694) · [Before (L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27685)

```diff
-         itemTexture: DD => `torch_${Wk(DD)}`,
+         itemTexture: II => `torch_${Jr(II)}`,
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27693` → after: `L27702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27702) · [Before (L27693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27693)

```diff
-         blockModel: DD => `torch_${Wk(DD)}`,
+         blockModel: II => `torch_${Jr(II)}`,
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27697-L27700` → after: `L27706-L27709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27706-L27709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27706-L27709) · [Before (L27697-L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27697-L27700)

```diff
-         rootMetaDesc: DD => `${DD} Torch|meta|rot1|bot`,
-         Zr: DD => es[DD]
-       }, (DD => `torch_wall_${Wk(DD)}`)),
-       ...dU((DD => `${DD} Neon`), {
+         rootMetaDesc: II => `${II} Torch|meta|rot1|bot`,
+         wL: II => Pr[II]
+       }, (II => `torch_wall_${Jr(II)}`)),
+       ...wm((II => `${II} Neon`), {
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27707` → after: `L27716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27716) · [Before (L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27707)

```diff
-         textureInfo: DD => `neon_${Wk(DD)}`,
+         textureInfo: II => `neon_${Jr(II)}`,
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27709` → after: `L27718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27718) · [Before (L27709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27709)

```diff
-         Zr: DD => es[DD]
+         wL: II => Pr[II]
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27782` → after: `L27791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27791) · [Before (L27782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27782)

```diff
-       ...dU((DD => `Invisible ${DD} Light`), {
+       ...wm((II => `Invisible ${II} Light`), {
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27792` → after: `L27801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27801) · [Before (L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27792)

```diff
-         Zr: DD => es[DD],
+         wL: II => Pr[II],
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27805` → after: `L27814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27814) · [Before (L27805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27805)

```diff
-         Vr: 15,
+         ML: 15,
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27894` → after: `L27903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27903) · [Before (L27894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27894)

```diff
-         Zr: [8, 15, 15]
+         wL: [8, 15, 15]
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L27918` → after: `L27927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R27927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L27927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27927) · [Before (L27918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L27918)

```diff
-         Zr: [8, 15, 7],
+         wL: [8, 15, 7],
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28038` → after: `L28047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28047) · [Before (L28038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28038)

```diff
-               translationKey: 1 === JD ? "item:rocketShip" : `item:rocketShipS${JD}`
+               translationKey: 1 === JI ? "item:rocketShip" : `item:rocketShipS${JI}`
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28052` → after: `L28061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28061) · [Before (L28052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28052)

```diff
-             blockModel: `rocket_${kD}_${JD}`,
+             blockModel: `rocket_${pI}_${JI}`,
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28129` → after: `L28138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28138) · [Before (L28129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28129)

```diff
-             rootMetaDesc: `${sD}|meta|rot1`,
+             rootMetaDesc: `${rI}|meta|rot1`,
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28228` → after: `L28237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28237) · [Before (L28228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28228)

```diff
-         Zr: [10, 3, 12]
+         wL: [10, 3, 12]
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28393` → after: `L28402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28402) · [Before (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28393)

```diff
-         Zr: [15, 15, 13]
+         wL: [15, 15, 13]
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28409` → after: `L28418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28418) · [Before (L28409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28409)

```diff
-         Cr: (0, BF.c)([
+         gL: (0, qi.b)([
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28594` → after: `L28603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28603) · [Before (L28594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28594)

```diff
-         st: !0,
+         Pk: !0,
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28597` → after: `L28606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28606) · [Before (L28597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28597)

```diff
-         Zr: [6, 14, 4]
+         wL: [6, 14, 4]
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28635` → after: `L28644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28644) · [Before (L28635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28635)

```diff
-               for (let UD = 1; UD <= 4; UD++) JD[`${FD}|meta|rot${UD}|${kD}|${sD}`] = {
+               for (let mI = 1; mI <= 4; mI++) JI[`${iI}|meta|rot${mI}|${pI}|${rI}`] = {
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28637` → after: `L28646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28646) · [Before (L28637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28637)

```diff
-                 Cr: Dk[kD][sD][UD - 1]
+                 gL: ip[pI][rI][mI - 1]
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28683` → after: `L28692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28692) · [Before (L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28683)

```diff
-             const JD = `Noticeboard ${FD}${kD?` ${kD}`:""}`;
+             const JI = `Noticeboard ${iI}${pI?` ${pI}`:""}`;
```

#### 1611. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28687` → after: `L28696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28696) · [Before (L28687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28687)

```diff
-                 translationKey: `item:${wk(JD)}`
+                 translationKey: `item:${Ir(JI)}`
```

#### 1612. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28689` → after: `L28698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28698) · [Before (L28689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28689)

```diff
-               rootMetaDesc: `${JD}|meta|rot1`,
+               rootMetaDesc: `${JI}|meta|rot1`,
```

#### 1613. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28700` → after: `L28709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28709) · [Before (L28700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28700)

```diff
-           const DD = `${FD} Fence`;
+           const II = `${iI} Fence`;
```

#### 1614. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28703` → after: `L28712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28712) · [Before (L28703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28703)

```diff
-               translationKey: `item:${wk(DD)}`
+               translationKey: `item:${Ir(II)}`
```

#### 1615. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28706-L28707` → after: `L28715-L28716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28715-L28716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28715-L28716) · [Before (L28706-L28707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28706-L28707)

```diff
-             textureInfo: `planks_${FD.toLowerCase()}`,
-             itemTexture: `${FD.toLowerCase()}_fence`,
+             textureInfo: `planks_${iI.toLowerCase()}`,
+             itemTexture: `${iI.toLowerCase()}_fence`,
```

#### 1616. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28723` → after: `L28732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28732) · [Before (L28723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28723)

```diff
-               translationKey: `item:${wk(iF)}`
+               translationKey: `item:${Ir(Gi)}`
```

#### 1617. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28735` → after: `L28744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28744) · [Before (L28735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28735)

```diff
-                 dD = `${FD}${aF[UD]}`;
+                 gI = `${iI}${Ti[mI]}`;
```

#### 1618. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28738` → after: `L28747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28747) · [Before (L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28738)

```diff
-                 rootMetaDesc: `${JD}|meta|rot1`,
+                 rootMetaDesc: `${JI}|meta|rot1`,
```

#### 1619. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28756` → after: `L28765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28765) · [Before (L28756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28756)

```diff
-         Tu: 9,
+         ju: 9,
```

#### 1620. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28765` → after: `L28774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28774) · [Before (L28765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28765)

```diff
-         Zr: [6, 6, 6]
+         wL: [6, 6, 6]
```

#### 1621. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28776` → after: `L28785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28785) · [Before (L28776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28776)

```diff
-         Tu: 9,
+         ju: 9,
```

#### 1622. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28785` → after: `L28794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28794) · [Before (L28785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28785)

```diff
-         Zr: [6, 6, 6]
+         wL: [6, 6, 6]
```

#### 1623. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28796` → after: `L28805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28805) · [Before (L28796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28796)

```diff
-         Tu: 9,
+         ju: 9,
```

#### 1624. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28805` → after: `L28814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28814) · [Before (L28805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28805)

```diff
-         Zr: [6, 6, 0]
+         wL: [6, 6, 0]
```

#### 1625. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28816` → after: `L28825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28825) · [Before (L28816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28816)

```diff
-         Tu: 9,
+         ju: 9,
```

#### 1626. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28825` → after: `L28834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28834) · [Before (L28825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28825)

```diff
-         Zr: [2, 6, 6]
+         wL: [2, 6, 6]
```

#### 1627. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28836` → after: `L28845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28845) · [Before (L28836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28836)

```diff
-         Tu: 9,
+         ju: 9,
```

#### 1628. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28845` → after: `L28854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28854) · [Before (L28845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28845)

```diff
-         Zr: [6, 6, 6]
+         wL: [6, 6, 6]
```

#### 1629. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28850-L28851` → after: `L28859-L28860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28859-L28860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28859-L28860) · [Before (L28850-L28851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28850-L28851)

```diff
-           const DD = `${FD} Fence Gate`,
-             kD = `_${DD} Top`,
+           const II = `${iI} Fence Gate`,
+             pI = `_${II} Top`,
```

#### 1630. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28854` → after: `L28863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28863) · [Before (L28854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28854)

```diff
-                 translationKey: `item:${wk(DD)}`
+                 translationKey: `item:${Ir(II)}`
```

#### 1631. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28857-L28858` → after: `L28866-L28867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28866-L28867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28866-L28867) · [Before (L28857-L28858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28857-L28858)

```diff
-               textureInfo: `planks_${FD.toLowerCase()}`,
-               itemTexture: `${FD.toLowerCase()}_fence_gate`,
+               textureInfo: `planks_${iI.toLowerCase()}`,
+               itemTexture: `${iI.toLowerCase()}_fence_gate`,
```

#### 1632. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28869` → after: `L28878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28878) · [Before (L28869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28869)

```diff
-               rootMetaDesc: `${DD}|meta|rot1|closed`
+               rootMetaDesc: `${II}|meta|rot1|closed`
```

#### 1633. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28871` → after: `L28880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28880) · [Before (L28871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28871)

```diff
-             Cr: bk(!1, FD, UD),
+             gL: Wp(!1, iI, mI),
```

#### 1634. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28881` → after: `L28890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28890) · [Before (L28881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28881)

```diff
-               rootMetaDesc: `${kD}|meta|rot1|closed`
+               rootMetaDesc: `${pI}|meta|rot1|closed`
```

#### 1635. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28883` → after: `L28892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28892) · [Before (L28883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28883)

```diff
-             Cr: bk(!0, FD, UD),
+             gL: Wp(!0, iI, mI),
```

#### 1636. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28923` → after: `L28932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28932) · [Before (L28923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28923)

```diff
-             rootMetaDesc: `${FD}|meta|rot1`,
+             rootMetaDesc: `${iI}|meta|rot1`,
```

#### 1637. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28940` → after: `L28949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28949) · [Before (L28940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28940)

```diff
-         Zr: [9, 15, 5]
+         wL: [9, 15, 5]
```

#### 1638. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L28984` → after: `L28993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R28993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L28993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28993) · [Before (L28984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L28984)

```diff
-           Zr: [4, 12, 14],
+           wL: [4, 12, 14],
```

#### 1639. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29034` → after: `L29043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29043) · [Before (L29034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29034)

```diff
-           Zr: [2, 6, 6],
+           wL: [2, 6, 6],
```

#### 1640. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29087` → after: `L29096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29096) · [Before (L29087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29087)

```diff
-           Zr: [6, 6, 10],
+           wL: [6, 6, 10],
```

#### 1641. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29103` → after: `L29112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29112) · [Before (L29103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29103)

```diff
-           Zr: [8, 6, 10],
+           wL: [8, 6, 10],
```

#### 1642. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29118` → after: `L29127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29127) · [Before (L29118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29118)

```diff
-           Zr: [12, 10, 14],
+           wL: [12, 10, 14],
```

#### 1643. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29132` → after: `L29141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29141) · [Before (L29132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29132)

```diff
-           Zr: [6, 6, 10],
+           wL: [6, 6, 10],
```

#### 1644. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29152` → after: `L29161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29161) · [Before (L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29152)

```diff
-           Tu: 9,
+           ju: 9,
```

#### 1645. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29160` → after: `L29169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29169) · [Before (L29160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29160)

```diff
-           Zr: [6, 6, 6],
+           wL: [6, 6, 6],
```

#### 1646. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29172` → after: `L29181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29181) · [Before (L29172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29172)

```diff
-           Tu: 9,
+           ju: 9,
```

#### 1647. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29180` → after: `L29189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29189) · [Before (L29180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29180)

```diff
-           Zr: [2, 6, 6],
+           wL: [2, 6, 6],
```

#### 1648. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29215` → after: `L29224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29224) · [Before (L29215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29215)

```diff
-         Zr: [9, 3, 1]
+         wL: [9, 3, 1]
```

#### 1649. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29349` → after: `L29358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29358) · [Before (L29349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29349)

```diff
-           animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((DD => `trading_terminal_front${DD}`)),
+           animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((II => `trading_terminal_front${II}`)),
```

#### 1650. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29421` → after: `L29430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29430) · [Before (L29421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29421)

```diff
-             translationKey: `item:${wk(FD)}`
+             translationKey: `item:${Ir(iI)}`
```

#### 1651. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29439` → after: `L29448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29448) · [Before (L29439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29439)

```diff
-           Zr: [5, 8, 1]
+           wL: [5, 8, 1]
```

#### 1652. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29473` → after: `L29482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29482) · [Before (L29473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29473)

```diff
-           Zr: [5, 9, 2]
+           wL: [5, 9, 2]
```

#### 1653. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29482` → after: `L29491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29491) · [Before (L29482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29482)

```diff
-           Zr: [3, 5, 1]
+           wL: [3, 5, 1]
```

#### 1654. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29492` → after: `L29501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29501) · [Before (L29492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29492)

```diff
-           Zr: yU
+           wL: Dm
```

#### 1655. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29510` → after: `L29519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29519) · [Before (L29510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29510)

```diff
-           Zr: [4, 7, 1]
+           wL: [4, 7, 1]
```

#### 1656. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29515` → after: `L29524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29524) · [Before (L29515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29515)

```diff
-           Zr: [8, 12, 13]
+           wL: [8, 12, 13]
```

#### 1657. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29520` → after: `L29529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29529) · [Before (L29520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29520)

```diff
-           Zr: [5, 9, 2]
+           wL: [5, 9, 2]
```

#### 1658. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29526` → after: `L29535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29535) · [Before (L29526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29526)

```diff
-           Zr: [9, 3, 9]
+           wL: [9, 3, 9]
```

#### 1659. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29549` → after: `L29558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29558) · [Before (L29549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29549)

```diff
-           Zr: [8, 3, 8]
+           wL: [8, 3, 8]
```

#### 1660. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29577` → after: `L29586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29586) · [Before (L29577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29577)

```diff
-           Zr: [4, 10, 5]
+           wL: [4, 10, 5]
```

#### 1661. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29581` → after: `L29590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29590) · [Before (L29581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29581)

```diff
-           Zr: [5, 9, 2]
+           wL: [5, 9, 2]
```

#### 1662. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29587` → after: `L29596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29596) · [Before (L29587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29587)

```diff
-           Tu: 9,
+           ju: 9,
```

#### 1663. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29592` → after: `L29601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29601) · [Before (L29592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29592)

```diff
-           Zr: [6, 10, 2]
+           wL: [6, 10, 2]
```

#### 1664. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29599` → after: `L29608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29608) · [Before (L29599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29599)

```diff
-           Zr: [2, 6, 6]
+           wL: [2, 6, 6]
```

#### 1665. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29605` → after: `L29614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29614) · [Before (L29605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29605)

```diff
-         for (const JD of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) DD[`INTERNAL_MESH_${JD} Directional Arrow`] = {
+         for (const JI of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) II[`INTERNAL_MESH_${JI} Directional Arrow`] = {
```

#### 1666. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29610` → after: `L29619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29619) · [Before (L29610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29610)

```diff
-           blockModel: `${JD} Directional Arrow`,
+           blockModel: `${JI} Directional Arrow`,
```

#### 1667. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29637` → after: `L29646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29646) · [Before (L29637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29637)

```diff
-             translationKey: `item:${wk(JD)}`
+             translationKey: `item:${Ir(JI)}`
```

#### 1668. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29639` → after: `L29648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29648) · [Before (L29639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29639)

```diff
-           textureInfo: `${Wk(JD)}_top`,
+           textureInfo: `${Jr(JI)}_top`,
```

#### 1669. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29682` → after: `L29691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29691) · [Before (L29682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29682)

```diff
-             blockModel: (kD = null !== (FD = UD.blockModel) && void 0 !== FD ? FD : sD, `${kD} Hinge Right`)
+             blockModel: (pI = null !== (iI = mI.blockModel) && void 0 !== iI ? iI : rI, `${pI}${Sp}`)
```

#### 1670. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29729` → after: `L29738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29738) · [Before (L29729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29729)

```diff
-       if (Kd > 65535) throw new Error(`block ID was ${Kd}, which is over 65535 - there is a limit of 65535 block types!`);
+       if (og > 65535) throw new Error(`block ID was ${og}, which is over 65535 - there is a limit of 65535 block types!`);
```

#### 1671. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29731` → after: `L29740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29740) · [Before (L29731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29731)

```diff
-       if (JD.id = Kd, Zd[Kd] = JD, JD.name = DD, JD.stackable = !0, cF(Zd, JD), "door" === Zd[JD.meta.rootName].model) JD.Cr = function(DD, JD) {
+       if (JI.id = og, Ag[og] = JI, JI.name = II, JI.stackable = !0, Fi(Ag, JI), "door" === Ag[JI.meta.rootName].model) JI.gL = function(II, JI) {
```

#### 1672. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29736` → after: `L29745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29745) · [Before (L29736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29736)

```diff
-       else if ("trapdoor" === Zd[JD.meta.rootName].model) JD.Cr = (FD = JD.meta.rot, JD.meta.open ? Ts[(FD + 1) % 4] : is);
+       else if ("trapdoor" === Ag[JI.meta.rootName].model) JI.gL = (iI = JI.meta.rot, JI.meta.open ? br[(iI + 1) % 4] : Wr);
```

#### 1673. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29741-L29742` → after: `L29750-L29751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29750-L29751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29750-L29751) · [Before (L29741-L29742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29741-L29742)

```diff
-           const dD = null !== (FD = null !== (kD = DD.blockModel) && void 0 !== kD ? kD : JD.blockModel) && void 0 !== FD ? FD : "";
-           "noticeboard_standing_leg" === dD ? xD = tk : dD.startsWith("noticeboard_standing") ? xD = zk : dD.startsWith("noticeboard_wall") ? xD = jk : DD.meta.rootName.endsWith(" Directional Arrow") ? xD = Fk : DD.meta.rootName.endsWith(" Ladder") ? xD = pk : DD.meta.rootName.en … [truncated]
+           const gI = null !== (iI = null !== (pI = II.blockModel) && void 0 !== pI ? pI : JI.blockModel) && void 0 !== iI ? iI : "";
+           "noticeboard_standing_leg" === gI ? EI = Dp : gI.startsWith("noticeboard_standing") ? EI = ep : gI.startsWith("noticeboard_wall") ? EI = Pp : II.meta.rootName.endsWith(" Directional Arrow") ? EI = rp : II.meta.rootName.endsWith(" Ladder") ? EI = kp : II.meta.rootName.en … [truncated]
```

#### 1674. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29744` → after: `L29753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29753) · [Before (L29744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29744)

```diff
-           return null === (sD = xD) || void 0 === sD ? void 0 : sD[((null !== (UD = DD.meta.rot) && void 0 !== UD ? UD : 1) - 1 + uD) % 4]
+           return null === (rI = EI) || void 0 === rI ? void 0 : rI[((null !== (mI = II.meta.rot) && void 0 !== mI ? mI : 1) - 1 + wI) % 4]
```

#### 1675. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29746` → after: `L29755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29755) · [Before (L29746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29746)

```diff
-         DD && (JD.Cr = DD)
+         II && (JI.gL = II)
```

#### 1676. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29756` → after: `L29765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29765) · [Before (L29756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29756)

```diff
-           animationInterval: null !== (kD = JD.textureInfo.animationInterval) && void 0 !== kD ? kD : 200
+           animationInterval: null !== (pI = JI.textureInfo.animationInterval) && void 0 !== pI ? pI : 200
```

#### 1677. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29767` → after: `L29776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29776) · [Before (L29767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29767)

```diff
-             animationInterval: null !== (sD = FD.animationInterval) && void 0 !== sD ? sD : 200
+             animationInterval: null !== (rI = iI.animationInterval) && void 0 !== rI ? rI : 200
```

#### 1678. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29780` → after: `L29789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29789) · [Before (L29780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29780)

```diff
-       if (Math.log(sD) / Math.log(2) % 1 !== 0) throw new Error(`${JD} has ${sD} animation states, which is not a power of 2`);
+       if (Math.log(rI) / Math.log(2) % 1 !== 0) throw new Error(`${JI} has ${rI} animation states, which is not a power of 2`);
```

#### 1679. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29796` → after: `L29805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29805) · [Before (L29796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29796)

```diff
-           kD = null !== (sD = Nd[DD]) && void 0 !== sD ? sD : Ed++;
+           pI = null !== (rI = Sg[II]) && void 0 !== rI ? rI : fg++;
```

#### 1680. `bundles/preprod.bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L29815` → after: `L29824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1R29824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bf06d508eed67629849d636ebd80e63869c476599b33f8f337f27da0d16b71e1) · [After (L29824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29824) · [Before (L29815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/procGenWorker.js#L29815)

```diff
-             sD = "string" === typeof kD ? kD : kD.animTextures[0];
+             rI = "string" === typeof pI ? pI : pI.animTextures[0];
```
