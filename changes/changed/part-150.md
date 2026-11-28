# Changed — Bundle Modifications Report (Part 150 / 154)

- **Updated at**: `2026-11-29T02:01 JST`
- **Part**: `150 / 154` (**434** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 149](part-149.md) · [Part 151 →](part-151.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (welxxc.ffac0572 → 2ftl9.b431fc5e · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1116 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 1089. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12370-L12371` → after: `L12370-L12371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12370-L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12370-L12371) · [Before (L12370-L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12370-L12371)

```diff
-     const eb = `${bb}|${wb}`;
-     if (void 0 === (0, jw.E)(eb, Mb)) throw new Error(`Custom world-gen cave decoration "${bb}" is missing directional variant "${eb}" required for wall/ceiling anchoring`)
+     const dt = `${tt}|${jt}`;
+     if (void 0 === (0, Nj.y)(dt, bt)) throw new Error(`Custom world-gen cave decoration "${tt}" is missing directional variant "${dt}" required for wall/ceiling anchoring`)
```

#### 1090. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12375` → after: `L12375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12375) · [Before (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12375)

```diff
-     if (bb < 0 || bb > 1) throw new Error(`Custom world-gen cave decoration "${wb}" ${Mb} must be in [0, 1], got ${bb}`)
+     if (tt < 0 || tt > 1) throw new Error(`Custom world-gen cave decoration "${jt}" ${bt} must be in [0, 1], got ${tt}`)
```

#### 1091. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12379-L12385` → after: `L12379-L12385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12379-L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12379-L12385) · [Before (L12379-L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12379-L12385)

```diff
-     if (bb.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${bb.frequency}`);
-     if (void 0 === (0, jw.E)(bb.Qe, wb)) throw new Error(`Custom world-gen biome topsoilBlock "${bb.Qe}" not found in blockMetadata`);
-     if (void 0 === (0, jw.E)(bb.Ge, wb)) throw new Error(`Custom world-gen biome lowsoilBlock "${bb.Ge}" not found in blockMetadata`);
-     if (0 === bb.qe.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const Mb of bb.qe) {
-       if (Mb.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Mb.frequency}`);
-       if (void 0 === (0, jw.E)(Mb.blockName, wb)) throw new Error(`Custom world-gen biome stoneType blockName "${Mb.blockName}" not found in blockMetadata`)
+     if (tt.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${tt.frequency}`);
+     if (void 0 === (0, Nj.y)(tt.ud, jt)) throw new Error(`Custom world-gen biome topsoilBlock "${tt.ud}" not found in blockMetadata`);
+     if (void 0 === (0, Nj.y)(tt.gd, jt)) throw new Error(`Custom world-gen biome lowsoilBlock "${tt.gd}" not found in blockMetadata`);
+     if (0 === tt.Xd.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const bt of tt.Xd) {
+       if (bt.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${bt.frequency}`);
+       if (void 0 === (0, Nj.y)(bt.blockName, jt)) throw new Error(`Custom world-gen biome stoneType blockName "${bt.blockName}" not found in blockMetadata`)
```

#### 1092. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12390-L12394` → after: `L12390-L12394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12390-L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12390-L12394) · [Before (L12390-L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12390-L12394)

```diff
-     if (void 0 === (0, jw.E)(bb.blockName, wb)) throw new Error(`Custom world-gen ore blockName "${bb.blockName}" not found in blockMetadata`);
-     if (bb.radius < 0) throw new Error(`Custom world-gen ore "${bb.blockName}" radius must be >= 0, got ${bb.radius}`);
-     if (bb.de <= 0) throw new Error(`Custom world-gen ore "${bb.blockName}" minDistBetweenDeposits must be > 0, got ${bb.de}`);
-     if (bb.te > bb.Ce) throw new Error(`Custom world-gen ore "${bb.blockName}" minY (${bb.te}) must be <= maxY (${bb.Ce})`);
-     if (bb.Pe < 0 || bb.Pe > 1) throw new Error(`Custom world-gen ore "${bb.blockName}" spawnChance must be in [0, 1], got ${bb.Pe}`)
+     if (void 0 === (0, Nj.y)(tt.blockName, jt)) throw new Error(`Custom world-gen ore blockName "${tt.blockName}" not found in blockMetadata`);
+     if (tt.radius < 0) throw new Error(`Custom world-gen ore "${tt.blockName}" radius must be >= 0, got ${tt.radius}`);
+     if (tt.Ld <= 0) throw new Error(`Custom world-gen ore "${tt.blockName}" minDistBetweenDeposits must be > 0, got ${tt.Ld}`);
+     if (tt.nd > tt.od) throw new Error(`Custom world-gen ore "${tt.blockName}" minY (${tt.nd}) must be <= maxY (${tt.od})`);
+     if (tt.kd < 0 || tt.kd > 1) throw new Error(`Custom world-gen ore "${tt.blockName}" spawnChance must be in [0, 1], got ${tt.kd}`)
```

#### 1093. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12400-L12403` → after: `L12400-L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12400-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12400-L12403) · [Before (L12400-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12400-L12403)

```diff
-       de: 10,
-       te: -98,
-       Ce: -78,
-       Pe: .4
+       Ld: 10,
+       nd: -98,
+       od: -78,
+       kd: .4
```

#### 1094. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12408-L12411` → after: `L12408-L12411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12408-L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12408-L12411) · [Before (L12408-L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12408-L12411)

```diff
-       de: 6,
-       te: -40,
-       Ce: 20,
-       Pe: .6
+       Ld: 6,
+       nd: -40,
+       od: 20,
+       kd: .6
```

#### 1095. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12415-L12418` → after: `L12415-L12418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12415-L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12415-L12418) · [Before (L12415-L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12415-L12418)

```diff
-       de: 10,
-       te: -75,
-       Ce: -55,
-       Pe: .4
+       Ld: 10,
+       nd: -75,
+       od: -55,
+       kd: .4
```

#### 1096. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12422` → after: `L12422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12422) · [Before (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12422)

```diff
-       Te: null
+       tq: null
```

#### 1097. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12425` → after: `L12425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12425) · [Before (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12425)

```diff
-     [Aw]: () => Mb(41366).e
+     [mj]: () => bt(41485).c
```

#### 1098. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12449` → after: `L12449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12449) · [Before (L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12449)

```diff
-       if (!Pw.includes(wb)) throw new Error(`Invalid port offset "${bb}". Must be one of: ${Pw.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!yj.includes(jt)) throw new Error(`Invalid port offset "${tt}". Must be one of: ${yj.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 1099. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12527` → after: `L12527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12527) · [Before (L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12527)

```diff
-     const wb = iw() ? Tw : kw;
+     const jt = Xj() ? wj : Aj;
```

#### 1100. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12936` → after: `L12936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12936) · [Before (L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12936)

```diff
-     if (pM.has(bb)) throw new Error(`Duplicate leave code: ${bb}`);
+     if (Kb.has(tt)) throw new Error(`Duplicate leave code: ${tt}`);
```

#### 1101. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12959` → after: `L12959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12959) · [Before (L12959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12959)

```diff
-     return bb === wb ? pb + eb * eb <= bb * bb : bb > wb ? Math.abs(eb) <= wb && pb + eb * eb <= bb * bb : pb <= bb * bb && pb + eb * eb <= wb * wb
+     return tt === jt ? Kt + dt * dt <= tt * tt : tt > jt ? Math.abs(dt) <= jt && Kt + dt * dt <= tt * tt : Kt <= tt * tt && Kt + dt * dt <= jt * jt
```

#### 1102. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12977` → after: `L12977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12977) · [Before (L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12977)

```diff
-     const bb = Promise.all([Mb.e(85), Mb.e(89), Mb.e(86), Mb.e(87), Mb.e(88), Mb.e(82)]).then((() => Mb(41459))).then((bb => {
+     const tt = Promise.all([bt.e(85), bt.e(89), bt.e(86), bt.e(87), bt.e(88), bt.e(82)]).then((() => bt(41603))).then((tt => {
```

#### 1103. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13020` → after: `L13020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13020) · [Before (L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13020)

```diff
-               reason: `its memory stats trapped (${String(wb)})`
+               reason: `its memory stats trapped (${String(jt)})`
```

#### 1104. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13026` → after: `L13026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13026) · [Before (L13026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13026)

```diff
-               const Mb = lb.WF();
+               const bt = Qt.Pn();
```

#### 1105. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13029` → after: `L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13029) · [Before (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13029)

```diff
-                 return String.fromCharCode(...new Uint8Array(Yb().buffer, bb.JF(), 32))
+                 return String.fromCharCode(...new Uint8Array(ct().buffer, tt.un(), 32))
```

#### 1106. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13042` → after: `L13042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13042) · [Before (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13042)

```diff
-               Vb = Fb.gO, Ob = new Uint16Array(Vb * Vb * Vb),
+               Wt = ot.VJ, Vt = new Uint16Array(Wt * Wt * Wt),
```

#### 1107. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13051` → after: `L13051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13051) · [Before (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13051)

```diff
-                           reason: `the memory ceiling was not set (${String(eb)})`
+                           reason: `the memory ceiling was not set (${String(dt)})`
```

#### 1108. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13055` → after: `L13055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13055) · [Before (L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13055)

```diff
-                         lb = new(xw().fF)
+                         Qt = new(Yj().hn)
```

#### 1109. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13059` → after: `L13059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13059) · [Before (L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13059)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(eb)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(dt)})`
```

#### 1110. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13069` → after: `L13069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13069) · [Before (L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13069)

```diff
-                           reason: `${OM} (${String(wb)})`
+                           reason: `${Jb} (${String(jt)})`
```

#### 1111. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13074` → after: `L13074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13074) · [Before (L13074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13074)

```diff
-                       reason: `wasm did not start (${Db()})`
+                       reason: `wasm did not start (${Mt()})`
```

#### 1112. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13078` → after: `L13078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13078) · [Before (L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13078)

```diff
-                     reason: `chunk size ${Vb} is not the encoder's 32`
+                     reason: `chunk size ${Wt} is not the encoder's 32`
```

#### 1113. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13089` → after: `L13089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13089) · [Before (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13089)

```diff
-                 Lb = new Kw(Vb, gb.blockMetadata, gb.itemMetadata, bb.Ve, !1, bb.ge, bb.Ie, eb, Eb)
+                 Ct = new vj(Wt, Dt.blockMetadata, Dt.itemMetadata, tt.Cd, !1, tt.Jd, tt.pd, dt, nt)
```

#### 1114. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13114` → after: `L13114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13114) · [Before (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13114)

```diff
-                     const Mb = bb.SF(),
+                     const bt = tt.gn(),
```

#### 1115. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13116` → after: `L13116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13116) · [Before (L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13116)

```diff
-                       Hb = wb.byteLength >= eb ? wb : new ArrayBuffer(eb),
+                       qt = jt.byteLength >= dt ? jt : new ArrayBuffer(dt),
```

#### 1116. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13119` → after: `L13119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13119) · [Before (L13119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13119)

```diff
-                     return Vb.set(new Uint8Array(pb, bb.JF(), qw)), Vb.set(new Uint8Array(pb, bb.NF(), Mb), qw), {
+                     return Wt.set(new Uint8Array(Kt, tt.un(), uj)), Wt.set(new Uint8Array(Kt, tt.Xn(), bt), uj), {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   37707: (bb, wb, Mb) => {
+   37888: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6)

```diff
-       b: () => Hb
+       d: () => qt
```

#### 3. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L44)

```diff
-           if (wb > 0 && Mb.searchParams.set("cache-bust", `${Date.now()}-${wb}`), await this.fetchWhole(Mb, bb)) return this.scriptUrl = Mb, !0;
+           if (jt > 0 && bt.searchParams.set("cache-bust", `${Date.now()}-${jt}`), await this.fetchWhole(bt, tt)) return this.scriptUrl = bt, !0;
```

#### 4. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L86)

```diff
-   54925: (bb, wb, Mb) => {
+   55073: (tt, jt, bt) => {
```

#### 5. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L94)

```diff
-     const eb = new(Mb(37707).b)(new URL(Mb.p + Mb.u(83), Mb.b), {
+     const dt = new(bt(37888).d)(new URL(bt.p + bt.u(83), bt.b), {
```

## `bloxd.io` · `bundles/bloxd.io/main.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/main.js` (1820 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1. `bundles/bloxd.io/main.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1)

```diff
- /*! For license information please see welxxc.main.ffac0572.js.LICENSE.txt */
+ /*! For license information please see 2ftl9.main.b431fc5e.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/main.js` (Changed code · before: `L3` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3)

```diff
-     var bb = [, , , , , , , , , , , , , (bb, wb, Mb) => {
+     var tt = [, , , , , , , , , , , (tt, jt, bt) => {
```

#### 3. `bundles/bloxd.io/main.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6)

```diff
-             C: () => tb,
+             A: () => It,
```

#### 4. `bundles/bloxd.io/main.js` (Changed code · before: `L9-L13` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L9-L13)

```diff
-             G: () => Rb,
-             I: () => Gb,
-             J: () => Xb,
-             N: () => Ub,
-             Q: () => zb,
+             H: () => ut,
+             K: () => Bt,
+             O: () => pt,
+             P: () => lt,
```

#### 5. `bundles/bloxd.io/main.js` (Changed code · before: `L16-L18` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L16) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L16-L18)

```diff
-             Z: () => Jb,
-             _: () => mb,
-             b: () => Cb,
+             X: () => Gt,
```

#### 6. `bundles/bloxd.io/main.js` (Changed code · before: `L20` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L18-L21) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L20)

```diff
-             db: () => Lb,
+             cb: () => zt,
+             d: () => ot,
+             f: () => rt,
+             fb: () => Ct,
```

#### 7. `bundles/bloxd.io/main.js` (Changed code · before: `L22-L26` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L23-L26) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L22-L26)

```diff
-             hb: () => cb,
-             ib: () => eb,
-             j: () => Eb,
-             l: () => gb,
-             p: () => lb,
+             jb: () => Ht,
+             k: () => Dt,
+             lb: () => dt,
+             o: () => Qt,
```

#### 8. `bundles/bloxd.io/main.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L28-L29)

```diff
-             v: () => qb,
-             z: () => Hb
+             w: () => gt,
+             y: () => qt
```

#### 9. `bundles/bloxd.io/main.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L141)

```diff
-         }, , , , , (bb, wb, Mb) => {
+         }, , , (tt, jt, bt) => {
```

#### 10. `bundles/bloxd.io/main.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L143)

```diff
-             d: () => gb
+             e: () => Dt
```

#### 11. `bundles/bloxd.io/main.js` (Changed code · before: `L145-L146` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L145-L146) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L145-L146)

```diff
-           var eb = Mb(26),
-             Hb = Mb(809);
+           var dt = bt(16),
+             qt = bt(776);
```

#### 12. `bundles/bloxd.io/main.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L168)

```diff
-             (eb.c.set({
+             (dt.e.set({
```

#### 13. `bundles/bloxd.io/main.js` (Changed code · before: `L171-L172` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L171-L172) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L171-L172)

```diff
-           })), "VConsole" in window && (0, Hb.d)()
-         }, , , , , , , , (bb, wb, Mb) => {
+           })), "VConsole" in window && (0, qt.e)()
+         }, , (tt, jt, bt) => {
```

#### 14. `bundles/bloxd.io/main.js` (Changed code · before: `L177-L178` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L176-L178) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L177-L178)

```diff
-             k: () => hw,
-             o: () => xw
+             h: () => lj,
+             j: () => zj,
+             m: () => Yj
```

#### 15. `bundles/bloxd.io/main.js` (Changed code · before: `L180-L185` → after: `L180-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L180-L185) · [Before (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L180-L185)

```diff
-           var eb, Hb, pb, Vb, gb, lb, Lb, Ib, Ob, Ub, tb, Cb, Eb, Fb, Bb, sb, mb, hb, zb, Xb, xb, jb, Kb, rb, Rb, Db, cb, Yb, Zb, fb, Ab, Wb, Jb, Sb, Nb, vb, Qb = Mb(29),
-             Gb = Mb(366),
-             qb = Mb(382),
-             ab = Mb(43),
-             ib = Mb(57),
-             ub = Mb(35),
+           var dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht, ct, st, mt, et, Ut, Gt, xt, ht, Zt, Pt = bt(19),
+             ut = bt(331),
+             gt = bt(348),
+             Xt = bt(27),
+             Et = bt(38),
+             Ft = bt(24),
```

#### 16. `bundles/bloxd.io/main.js` (Changed code · before: `L188-L201` → after: `L189-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L189-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L189-L201) · [Before (L188-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L188-L201)

```diff
-             nb = Mb(81),
-             yb = Mb(110),
-             ob = Mb(296),
-             Tb = Mb(352),
-             kb = Mb(355),
-             bw = Mb(361),
-             ww = Mb(676),
-             Mw = Mb(135),
-             ew = Mb(689),
-             Hw = Mb(698),
-             pw = Mb(330),
-             Vw = Mb(770),
-             gw = Mb(774),
-             lw = Mb(782);
+             ft = bt(75),
+             wt = bt(250),
+             At = bt(307),
+             tj = bt(316),
+             jj = bt(319),
+             bj = bt(655),
+             dj = bt(100),
+             qj = bt(665),
+             Kj = bt(670),
+             Wj = bt(285),
+             Dj = bt(733),
+             aj = bt(742),
+             Qj = bt(747);
```

#### 17. `bundles/bloxd.io/main.js` (Changed code · before: `L205-L211` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L205-L211) · [Before (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L205-L211)

```diff
-             if (ew.f) return "webgl_holdback";
-             if (!0 === ab.i.getItem(Mw.G)) return "old_intel_driver";
-             if (ew.i && !0 === ab.i.getItem(Mw.C)) return "intel_gen9";
-             if (Hw.I && (0, ew.c)(ab.i.getItem(Mw.B))) return "gpu_class_webgl";
-             if (Hw.I && !0 === ab.i.getItem(Mw.L)) return "gpu_wasm_arm";
-             const bb = Hw.I ? null : (0, ew.j)();
-             return 26 === bb && (0, ew.l)((0, pw.c)()) ? "safari_26" : 27 === bb && (0, ew.m)((0, pw.c)()) ? "safari_27" : (0, bw.x)() ? "off_after_loss" : (0, Tb.c)() ? "few_wasm_memories" : null
+             if (qj.e) return "webgl_holdback";
+             if (!0 === Xt.f.getItem(dj.N)) return "old_intel_driver";
+             if (qj.i && !0 === Xt.f.getItem(dj.K)) return "intel_gen9";
+             if (Kj.C && (0, qj.d)(Xt.f.getItem(dj.I))) return "gpu_class_webgl";
+             if (Kj.C && !0 === Xt.f.getItem(dj.Q)) return "gpu_wasm_arm";
+             const tt = Kj.C ? null : (0, qj.m)();
+             return 26 === tt && (0, qj.p)((0, Wj.d)()) ? "safari_26" : 27 === tt && (0, qj.s)((0, Wj.d)()) ? "safari_27" : (0, jj.F)() ? "off_after_loss" : (0, At.f)() ? "few_wasm_memories" : null
```

#### 18. `bundles/bloxd.io/main.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L215)

```diff
-             return ew.n && null === Iw()
+             return qj.t && null === Jj()
```

#### 19. `bundles/bloxd.io/main.js` (Changed code · before: `L218-L219` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L218-L219) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L218-L219)

```diff
-           const tw = ew.n && null === Uw;
-           let Cw = null === ab.i.getItem(Gb.mc);
+           const Ij = qj.t && null === pj;
+           let Tj = null === Xt.f.getItem(ut.rc);
```

#### 20. `bundles/bloxd.io/main.js` (Changed code · before: `L232-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L232-L233) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L232-L233)

```diff
-             soundVolume: (0, ib.b)(),
-             musicVolume: null !== (eb = ab.i.getItem("musicVol")) && void 0 !== eb ? eb : .5,
+             soundVolume: (0, Et.e)(),
+             musicVolume: null !== (dt = Xt.f.getItem("musicVol")) && void 0 !== dt ? dt : .5,
```

#### 21. `bundles/bloxd.io/main.js` (Changed code · before: `L249-L250` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L249-L250) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L249-L250)

```diff
-               const bb = ab.i.getItem("showDistantNametags");
-               return "boolean" === typeof bb ? bb : null
+               const tt = Xt.f.getItem("showDistantNametags");
+               return "boolean" === typeof tt ? tt : null
```

#### 22. `bundles/bloxd.io/main.js` (Changed code · before: `L264-L265` → after: `L264-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L264-L265) · [Before (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L264-L265)

```diff
-             showDebugOverlay: null !== (Hb = ab.i.getItem("showDebugOverlay")) && void 0 !== Hb && Hb,
-             enabledDebugFeatures: null !== (pb = ab.i.getItem("enabledDebugFeatures")) && void 0 !== pb ? pb : {},
+             showDebugOverlay: null !== (qt = Xt.f.getItem("showDebugOverlay")) && void 0 !== qt && qt,
+             enabledDebugFeatures: null !== (Kt = Xt.f.getItem("enabledDebugFeatures")) && void 0 !== Kt ? Kt : {},
```

#### 23. `bundles/bloxd.io/main.js` (Changed code · before: `L275-L278` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L275-L278) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L275-L278)

```diff
-               useProfanityFilter: null === (Vb = ab.i.getItem("UseProfanityFilter")) || void 0 === Vb || Vb,
-               showChat: null === (gb = ab.i.getItem("showChat")) || void 0 === gb || gb,
-               showNewItemIndicator: null === (lb = ab.i.getItem("showNewItemIndicator")) || void 0 === lb || lb,
-               showFriendOnlineToasts: null === (Lb = ab.i.getItem("showFriendOnlineToasts")) || void 0 === Lb || Lb,
+               useProfanityFilter: null === (Wt = Xt.f.getItem("UseProfanityFilter")) || void 0 === Wt || Wt,
+               showChat: null === (Dt = Xt.f.getItem("showChat")) || void 0 === Dt || Dt,
+               showNewItemIndicator: null === (Qt = Xt.f.getItem("showNewItemIndicator")) || void 0 === Qt || Qt,
+               showFriendOnlineToasts: null === (Ct = Xt.f.getItem("showFriendOnlineToasts")) || void 0 === Ct || Ct,
```

#### 24. `bundles/bloxd.io/main.js` (Changed code · before: `L281-L282` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L281-L282) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L281-L282)

```diff
-                 const wb = ab.i.getItem("friendRequestNotifications");
-                 return null !== (bb = Vw.d.find((bb => bb === wb))) && void 0 !== bb ? bb : "toastAndTray"
+                 const jt = Xt.f.getItem("friendRequestNotifications");
+                 return null !== (tt = Dj.e.find((tt => tt === jt))) && void 0 !== tt ? tt : "toastAndTray"
```

#### 25. `bundles/bloxd.io/main.js` (Changed code · before: `L284-L302` → after: `L284-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L284-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L284-L302) · [Before (L284-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L284-L302)

```diff
-               touchscreenSensitivity: null !== (Ib = ab.i.getItem("touchscreenSensitivity")) && void 0 !== Ib ? Ib : 150,
-               mouseSensitivity: null !== (Ob = ab.i.getItem("mouseSensitivity")) && void 0 !== Ob ? Ob : 15,
-               showCoordinates: null !== (Ub = ab.i.getItem("showCoordinates")) && void 0 !== Ub && Ub,
-               showChunkCoordinates: null !== (tb = ab.i.getItem("showChunkCoordinates")) && void 0 !== tb && tb,
-               showFPS: null !== (Cb = ab.i.getItem("showFPS")) && void 0 !== Cb && Cb,
-               disableBunnyHopping: null !== (Eb = ab.i.getItem("disableBunnyHopping")) && void 0 !== Eb && Eb,
-               disableTexAtlas: null !== (Fb = ab.i.getItem("disableTexAtlas")) && void 0 !== Fb && Fb,
-               disableFullscreen: null !== (Bb = ab.i.getItem("disableFullscreen")) && void 0 !== Bb && Bb,
-               ezBridging: null === (sb = ab.i.getItem("ezBridging")) || void 0 === sb || sb,
-               ezTowering: null === (mb = ab.i.getItem("ezTowering")) || void 0 === mb || mb,
-               crouchIsToggle: null !== (hb = ab.i.getItem("crouchIsToggle")) && void 0 !== hb && hb,
-               vibration: null === (zb = ab.i.getItem("vibration")) || void 0 === zb || zb,
-               hideUiIsToggle: null !== (Xb = ab.i.getItem("hideUiIsToggle")) && void 0 !== Xb && Xb,
-               enableLighting: null !== (xb = ab.i.getItem("enableLighting")) && void 0 !== xb && xb,
-               showFog: null !== (jb = ab.i.getItem("showFog")) && void 0 !== jb && jb,
-               fogChunkDistance: null !== (Kb = ab.i.getItem("fogChunkDistance")) && void 0 !== Kb ? Kb : 2,
- ... (3 more removed lines; see GitHub link above)
+               touchscreenSensitivity: null !== (Jt = Xt.f.getItem("touchscreenSensitivity")) && void 0 !== Jt ? Jt : 150,
+               mouseSensitivity: null !== (Vt = Xt.f.getItem("mouseSensitivity")) && void 0 !== Vt ? Vt : 15,
+               showCoordinates: null !== (pt = Xt.f.getItem("showCoordinates")) && void 0 !== pt && pt,
+               showChunkCoordinates: null !== (It = Xt.f.getItem("showChunkCoordinates")) && void 0 !== It && It,
+               showFPS: null !== (Tt = Xt.f.getItem("showFPS")) && void 0 !== Tt && Tt,
+               disableBunnyHopping: null !== (nt = Xt.f.getItem("disableBunnyHopping")) && void 0 !== nt && nt,
+               disableTexAtlas: null !== (ot = Xt.f.getItem("disableTexAtlas")) && void 0 !== ot && ot,
+               disableFullscreen: null !== (rt = Xt.f.getItem("disableFullscreen")) && void 0 !== rt && rt,
+               ezBridging: null === (it = Xt.f.getItem("ezBridging")) || void 0 === it || it,
+               ezTowering: null === (Rt = Xt.f.getItem("ezTowering")) || void 0 === Rt || Rt,
+               crouchIsToggle: null !== (zt = Xt.f.getItem("crouchIsToggle")) && void 0 !== zt && zt,
+               vibration: null === (lt = Xt.f.getItem("vibration")) || void 0 === lt || lt,
+               hideUiIsToggle: null !== (Bt = Xt.f.getItem("hideUiIsToggle")) && void 0 !== Bt && Bt,
+               enableLighting: null !== (Yt = Xt.f.getItem("enableLighting")) && void 0 !== Yt && Yt,
+               showFog: null !== (Nt = Xt.f.getItem("showFog")) && void 0 !== Nt && Nt,
+               fogChunkDistance: null !== (vt = Xt.f.getItem("fogChunkDistance")) && void 0 !== vt ? vt : 2,
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/main.js` (Changed code · before: `L306-L316` → after: `L306-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L306-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L306-L316) · [Before (L306-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L306-L316)

```diff
-               useWebGpu: null !== (cb = ab.i.getItem(Gb.mc)) && void 0 !== cb ? cb : tw,
-               pixelScale: null !== (Yb = ab.i.getItem("pixelScale")) && void 0 !== Yb ? Yb : (0, yb.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (Zb = ab.i.getItem("pixelSmoothing")) || void 0 === Zb || Zb,
-               showChunkBorders: null !== (fb = ab.i.getItem("showChunkBorders")) && void 0 !== fb && fb,
-               showWeaponRaycasts: null !== (Ab = ab.i.getItem("showWeaponRaycasts")) && void 0 !== Ab && Ab,
-               chunkFadeIn: null === (Wb = ab.i.getItem("chunkFadeIn")) || void 0 === Wb || Wb,
-               enableClipping: null !== (Jb = ab.i.getItem("enableClipping")) && void 0 !== Jb && Jb,
-               clipDurationSeconds: null !== (Sb = ab.i.getItem("clipDurationSeconds")) && void 0 !== Sb ? Sb : gw.i,
-               showSoundDirections: null !== (Nb = ab.i.getItem("showSoundDirections")) && void 0 !== Nb && Nb,
-               showTeamSymbols: null !== (vb = ab.i.getItem("showTeamSymbols")) && void 0 !== vb && vb,
-               ...(0, lw.i)()
+               useWebGpu: null !== (Ht = Xt.f.getItem(ut.rc)) && void 0 !== Ht ? Ht : Ij,
+               pixelScale: null !== (ct = Xt.f.getItem("pixelScale")) && void 0 !== ct ? ct : (0, ft.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (st = Xt.f.getItem("pixelSmoothing")) || void 0 === st || st,
+               showChunkBorders: null !== (mt = Xt.f.getItem("showChunkBorders")) && void 0 !== mt && mt,
+               showWeaponRaycasts: null !== (et = Xt.f.getItem("showWeaponRaycasts")) && void 0 !== et && et,
+               chunkFadeIn: null === (Ut = Xt.f.getItem("chunkFadeIn")) || void 0 === Ut || Ut,
+               enableClipping: null !== (Gt = Xt.f.getItem("enableClipping")) && void 0 !== Gt && Gt,
+               clipDurationSeconds: null !== (xt = Xt.f.getItem("clipDurationSeconds")) && void 0 !== xt ? xt : aj.f,
+               showSoundDirections: null !== (ht = Xt.f.getItem("showSoundDirections")) && void 0 !== ht && ht,
+               showTeamSymbols: null !== (Zt = Xt.f.getItem("showTeamSymbols")) && void 0 !== Zt && Zt,
+               ...(0, Qj.e)()
```

#### 27. `bundles/bloxd.io/main.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L323)

```diff
-             const Mb = null !== (wb = ab.i.getItem(kb.c)) && void 0 !== wb ? wb : (0, ob.h)();
+             const bt = null !== (jt = Xt.f.getItem(tj.e)) && void 0 !== jt ? jt : (0, wt.k)();
```

#### 28. `bundles/bloxd.io/main.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L333)

```diff
-             return null !== ab.i.getItem(kb.c)
+             return null !== Xt.f.getItem(tj.e)
```

#### 29. `bundles/bloxd.io/main.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L339)

```diff
-               for (const wb in bb) Qb.k.iI(`appManagerUpdated|${wb}`, bb[wb])
+               for (const jt in tt) Pt.k.kC(`appManagerUpdated|${jt}`, tt[jt])
```

#### 30. `bundles/bloxd.io/main.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L353)

```diff
-               for (const pb in bb)(0, qb.ie)(Ew[pb], bb[pb]) || (wb[pb] = bb[pb], Mb = !0);
+               for (const Kt in tt)(0, gt.he)(nj[Kt], tt[Kt]) || (jt[Kt] = tt[Kt], bt = !0);
```

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L360)

```diff
-                 ab.i.setItem("UseProfanityFilter", bb.useProfanityFilter), ab.i.setItem("showChat", bb.showChat), ab.i.setItem("showNewItemIndicator", bb.showNewItemIndicator), ab.i.setItem("showFriendOnlineToasts", bb.showFriendOnlineToasts), ab.i.setItem("friendRequestNotificat … [truncated]
+                 Xt.f.setItem("UseProfanityFilter", tt.useProfanityFilter), Xt.f.setItem("showChat", tt.showChat), Xt.f.setItem("showNewItemIndicator", tt.showNewItemIndicator), Xt.f.setItem("showFriendOnlineToasts", tt.showFriendOnlineToasts), Xt.f.setItem("friendRequestNotificat … [truncated]
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L362)

```diff
-               void 0 !== wb.soundVolume && ab.i.setItem("soundVol", wb.soundVolume), void 0 !== wb.musicVolume && ab.i.setItem("musicVol", wb.musicVolume), void 0 !== wb.showDistantNametags && ab.i.setItem("showDistantNametags", wb.showDistantNametags), void 0 !== wb.showDebugOve … [truncated]
+               void 0 !== jt.soundVolume && Xt.f.setItem("soundVol", jt.soundVolume), void 0 !== jt.musicVolume && Xt.f.setItem("musicVol", jt.musicVolume), void 0 !== jt.showDistantNametags && Xt.f.setItem("showDistantNametags", jt.showDistantNametags), void 0 !== jt.showDebugOve … [truncated]
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L374)

```diff
-                 openEverythingMenuName: Gb.l.SETTINGS,
+                 openEverythingMenuName: ut.t.SETTINGS,
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L380)

```diff
-               return null !== wb && void 0 !== wb ? wb : Ew.clientEscMenuOptions.antiAliasing
+               return null !== jt && void 0 !== jt ? jt : nj.clientEscMenuOptions.antiAliasing
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L383-L384` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L383-L384) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L383-L384)

```diff
-               (0, ob.d)(bb);
-               const wb = Bw() ? Ew.clientEscMenuOptions.antiAliasing : (0, ob.h)();
+               (0, wt.g)(tt);
+               const jt = rj() ? nj.clientEscMenuOptions.antiAliasing : (0, wt.k)();
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L408)

```diff
-               let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bw.l)(),
+               let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, jj.r)(),
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L411-L412` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L411-L412) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L411-L412)

```diff
-               const eb = (0, bw.u)(bb, wb, Mb);
-               return (0, bw.x)() && !0 === ab.i.getItem(Gb.mc) && ab.i.removeItem(Gb.mc), eb
+               const dt = (0, jj.B)(tt, jt, bt);
+               return (0, jj.F)() && !0 === Xt.f.getItem(ut.rc) && Xt.f.removeItem(ut.rc), dt
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L415` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L415) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L415)

```diff
-               (0, ww.c)(bb) && (0, bw.x)() && Cw && Ew.clientEscMenuOptions.useWebGpu && (Uw = Iw(), this.setEscMenuOptionsUnstored({
+               (0, bj.c)(tt) && (0, jj.F)() && Tj && nj.clientEscMenuOptions.useWebGpu && (pj = Jj(), this.setEscMenuOptionsUnstored({
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L423)

```diff
-               return (0, bw.E)() || !0 === ab.i.getItem(Mw.G) || (0, Tb.c)()
+               return (0, jj.L)() || !0 === Xt.f.getItem(dj.N) || (0, At.f)()
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L426)

```diff
-               return (0, bw.x)()
+               return (0, jj.F)()
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L429)

```diff
-               return Cw ? Uw : null
+               return Tj ? pj : null
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L432) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L432)

```diff
-               !0 === ab.i.getItem(Mw.G) && (0, yb.hasUsableWebGpuAdapter)()
+               !0 === Xt.f.getItem(dj.N) && (0, ft.hasUsableWebGpuAdapter)()
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L484)

```diff
-           var eb = Mb(35),
+           var dt = bt(24),
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L494)

```diff
-               super(...arguments), this.pB = !1, this.lB = [], this.zB = {}
+               super(...arguments), this.jR = !1, this.bR = [], this.JR = {}
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L498)

```diff
-               this.pB || !Mb ? this.emit(bb, wb) : this.lB.push({
+               this.jR || !bt ? this.emit(tt, jt) : this.bR.push({
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L505-L506` → after: `L505-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L505-L506) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L505-L506)

```diff
-               const eb = this.jB(bb, wb);
-               return this.on(bb, eb), this.zB[bb] = (null !== (Mb = this.zB[bb]) && void 0 !== Mb ? Mb : 0) + 1, {
+               const dt = this.pR(tt, jt);
+               return this.on(tt, dt), this.JR[tt] = (null !== (bt = this.JR[tt]) && void 0 !== bt ? bt : 0) + 1, {
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L515)

```diff
-               const Mb = this.jB(bb, wb);
+               const bt = this.pR(tt, jt);
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L524-L525` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L524-L525) · [Before (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L524-L525)

```diff
-                 Mb = this.zB[wb];
-               Mb > 1 ? this.zB[wb] = Mb - 1 : 1 === Mb && delete this.zB[wb]
+                 bt = this.JR[jt];
+               bt > 1 ? this.JR[jt] = bt - 1 : 1 === bt && delete this.JR[jt]
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L532)

```diff
-                   console.error(`Error in PubSub listener for event ${bb}:`, eb)
+                   console.error(`Error in PubSub listener for event ${tt}:`, dt)
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L537)

```diff
-               this.pB = bb, bb && (this.lB.forEach((bb => {
+               this.jR = tt, tt && (this.bR.forEach((tt => {
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L542-L543` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L542-L543) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L542-L543)

```diff
-                 this.iI(wb, Mb)
-               })), this.lB = [])
+                 this.kC(jt, bt)
+               })), this.bR = [])
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L546)

```diff
-               this.lB = []
+               this.bR = []
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L552)

```diff
-             Lb.qB(!0)
+             Ct.xR(!0)
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L561)

```diff
-         }, , , , , , bb => {
+         }, , , , , tt => {
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L568` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L568)

```diff
-             this.kI = bb, this.context = wb, this.once = Mb || !1
+             this.qJ = tt, this.context = jt, this.once = bt || !1
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L574-L575` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L574-L575) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L574-L575)

```diff
-               lb = Mb ? Mb + wb : wb;
-             return bb._events[lb] ? bb._events[lb].kI ? bb._events[lb] = [bb._events[lb], gb] : bb._events[lb].push(gb) : (bb._events[lb] = gb, bb._eventsCount++), bb
+               Qt = bt ? bt + jt : jt;
+             return tt._events[Qt] ? tt._events[Qt].qJ ? tt._events[Qt] = [tt._events[Qt], Dt] : tt._events[Qt].push(Dt) : (tt._events[Qt] = Dt, tt._eventsCount++), tt
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L579)

```diff
-             0 === --bb._eventsCount ? bb._events = new eb : delete bb._events[wb]
+             0 === --tt._eventsCount ? tt._events = new dt : delete tt._events[jt]
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L591)

```diff
-             var wb = Mb ? Mb + bb : bb,
+             var jt = bt ? bt + tt : tt,
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L594-L595` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L594-L595) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L594-L595)

```diff
-             if (eb.kI) return [eb.kI];
-             for (var Hb = 0, pb = eb.length, Vb = new Array(pb); Hb < pb; Hb++) Vb[Hb] = eb[Hb].kI;
+             if (dt.qJ) return [dt.qJ];
+             for (var qt = 0, Kt = dt.length, Wt = new Array(Kt); qt < Kt; qt++) Wt[qt] = dt[qt].qJ;
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L598)

```diff
-             var wb = Mb ? Mb + bb : bb,
+             var jt = bt ? bt + tt : tt,
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L600)

```diff
-             return eb ? eb.kI ? 1 : eb.length : 0
+             return dt ? dt.qJ ? 1 : dt.length : 0
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L602)

```diff
-             var gb = Mb ? Mb + bb : bb;
+             var Dt = bt ? bt + tt : tt;
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L606-L607` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L606-L607) · [Before (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L606-L607)

```diff
-             if (Ib.kI) {
-               switch (Ib.once && this.removeListener(bb, Ib.kI, void 0, !0), Ob) {
+             if (Jt.qJ) {
+               switch (Jt.once && this.removeListener(tt, Jt.qJ, void 0, !0), Vt) {
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L609)

```diff
-                   return Ib.kI.call(Ib.context), !0;
+                   return Jt.qJ.call(Jt.context), !0;
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L611)

```diff
-                   return Ib.kI.call(Ib.context, wb), !0;
+                   return Jt.qJ.call(Jt.context, jt), !0;
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L613) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L613)

```diff
-                   return Ib.kI.call(Ib.context, wb, eb), !0;
+                   return Jt.qJ.call(Jt.context, jt, dt), !0;
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L615)

```diff
-                   return Ib.kI.call(Ib.context, wb, eb, Hb), !0;
+                   return Jt.qJ.call(Jt.context, jt, dt, qt), !0;
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L617)

```diff
-                   return Ib.kI.call(Ib.context, wb, eb, Hb, pb), !0;
+                   return Jt.qJ.call(Jt.context, jt, dt, qt, Kt), !0;
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L619)

```diff
-                   return Ib.kI.call(Ib.context, wb, eb, Hb, pb, Vb), !0
+                   return Jt.qJ.call(Jt.context, jt, dt, qt, Kt, Wt), !0
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L622)

```diff
-               Ib.kI.apply(Ib.context, lb)
+               Jt.qJ.apply(Jt.context, Qt)
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L625)

```diff
-               for (Lb = 0; Lb < tb; Lb++) switch (Ib[Lb].once && this.removeListener(bb, Ib[Lb].kI, void 0, !0), Ob) {
+               for (Ct = 0; Ct < It; Ct++) switch (Jt[Ct].once && this.removeListener(tt, Jt[Ct].qJ, void 0, !0), Vt) {
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L627)

```diff
-                   Ib[Lb].kI.call(Ib[Lb].context);
+                   Jt[Ct].qJ.call(Jt[Ct].context);
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L630) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L630)

```diff
-                   Ib[Lb].kI.call(Ib[Lb].context, wb);
+                   Jt[Ct].qJ.call(Jt[Ct].context, jt);
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L633)

```diff
-                   Ib[Lb].kI.call(Ib[Lb].context, wb, eb);
+                   Jt[Ct].qJ.call(Jt[Ct].context, jt, dt);
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L636)

```diff
-                   Ib[Lb].kI.call(Ib[Lb].context, wb, eb, Hb);
+                   Jt[Ct].qJ.call(Jt[Ct].context, jt, dt, qt);
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L641) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L641)

```diff
-                   Ib[Lb].kI.apply(Ib[Lb].context, lb)
+                   Jt[Ct].qJ.apply(Jt[Ct].context, Qt)
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L650)

```diff
-             var pb = Mb ? Mb + bb : bb;
+             var Kt = bt ? bt + tt : tt;
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L654)

```diff
-             if (gb.kI) gb.kI !== wb || Hb && !gb.once || eb && gb.context !== eb || Vb(this, pb);
+             if (Dt.qJ) Dt.qJ !== jt || qt && !Dt.once || dt && Dt.context !== dt || Wt(this, Kt);
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L656-L657` → after: `L656-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L656-L657) · [Before (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L656-L657)

```diff
-               for (var lb = 0, Lb = [], Ib = gb.length; lb < Ib; lb++)(gb[lb].kI !== wb || Hb && !gb[lb].once || eb && gb[lb].context !== eb) && Lb.push(gb[lb]);
-               Lb.length ? this._events[pb] = 1 === Lb.length ? Lb[0] : Lb : Vb(this, pb)
+               for (var Qt = 0, Ct = [], Jt = Dt.length; Qt < Jt; Qt++)(Dt[Qt].qJ !== jt || qt && !Dt[Qt].once || dt && Dt[Qt].context !== dt) && Ct.push(Dt[Qt]);
+               Ct.length ? this._events[Kt] = 1 === Ct.length ? Ct[0] : Ct : Wt(this, Kt)
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L660)

```diff
-           }, gb.prototype.nB = function(bb) {
+           }, Dt.prototype.gR = function(tt) {
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L662)

```diff
-             return bb ? (wb = Mb ? Mb + bb : bb, this._events[wb] && Vb(this, wb)) : (this._events = new eb, this._eventsCount = 0), this
+             return tt ? (jt = bt ? bt + tt : tt, this._events[jt] && Wt(this, jt)) : (this._events = new dt, this._eventsCount = 0), this
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L664) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L664)

```diff
-         }, , , , , , , , (bb, wb, Mb) => {
+         }, , , (tt, jt, bt) => {
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L667-L668` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L667-L668) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L667-L668)

```diff
-             h: () => Cb,
-             i: () => Ub,
+             e: () => Tt,
+             f: () => pt,
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L670-L671` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L670-L671) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L670-L671)

```diff
-             k: () => Eb,
-             m: () => Ib
+             n: () => nt,
+             q: () => Jt
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L673)

```diff
-           var eb = Mb(51),
+           var dt = bt(29),
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L675)

```diff
-             pb = Mb(55),
+             Kt = bt(32),
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L679) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L679)

```diff
-               return `bloxd-${bb}`
+               return `bloxd-${tt}`
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L705)

```diff
-                   ...Mb ? Lb : lb,
+                   ...bt ? Ct : Qt,
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L717)

```diff
-                 return console.error("Caught error", Mb, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (wb = this._cachedVals[bb]) && void 0 !== wb ? wb : null
+                 return console.error("Caught error", bt, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (jt = this._cachedVals[tt]) && void 0 !== jt ? jt : null
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L726)

```diff
-                 Vb().remove(bb, wb ? Lb : lb)
+                 Wt().remove(tt, jt ? Ct : Qt)
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L754` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L754) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L754)

```diff
-                 return console.error("Caught error", Mb, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", bt, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L785)

```diff
-                 return console.error("Caught error", Mb, "when attempting to read from sessionStorage."), null !== (wb = this._cachedVals[bb]) && void 0 !== wb ? wb : null
+                 return console.error("Caught error", bt, "when attempting to read from sessionStorage."), null !== (jt = this._cachedVals[tt]) && void 0 !== jt ? jt : null
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L812)

```diff
-                 return null !== (eb = this._cachedVals[bb]) && void 0 !== eb ? eb : null
+                 return null !== (dt = this._cachedVals[tt]) && void 0 !== dt ? dt : null
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L834` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L834) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L834)

```diff
-                   for (let eb, Hb, pb = 0, Vb = 0; Hb = bb.charAt(Vb++); ~Hb && (eb = pb % 4 ? 64 * eb + Hb : Hb, pb++ % 4) ? wb += String.fromCharCode(255 & eb >> (-2 * pb & 6)) : 0) Hb = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Hb);
+                   for (let dt, qt, Kt = 0, Wt = 0; qt = tt.charAt(Wt++); ~qt && (dt = Kt % 4 ? 64 * dt + qt : qt, Kt++ % 4) ? jt += String.fromCharCode(255 & dt >> (-2 * Kt & 6)) : 0) qt = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(qt);
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L841)

```diff
-               return Vb ? Hb = Vb : (Hb = Fb.FZAkcO(Hb), bb[pb] = Hb), Hb
+               return Wt ? qt = Wt : (qt = ot.FZAkcO(qt), tt[Kt] = qt), qt
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L883) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L883)

```diff
-         }, , , , , , , , (bb, wb, Mb) => {
+         }, , (tt, jt, bt) => {
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L1015` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1015) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1015)

```diff
-                 return bb instanceof this ? bb : pb.resolve(new this(Hb), bb)
+                 return tt instanceof this ? tt : Kt.resolve(new this(qt), tt)
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L1064` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1064) · [Before (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1064)

```diff
-                 return this.state !== lb ? Ob(Mb, this.state === gb ? bb : wb, this.outcome) : this.queue.push(new Ib(Mb, bb, wb)), Mb
+                 return this.state !== Qt ? Vt(bt, this.state === Dt ? tt : jt, this.outcome) : this.queue.push(new Jt(bt, tt, jt)), bt
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L1437` → after: `L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1437) · [Before (L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1437)

```diff
-                       return bb ? wb : Yb(wb)
+                       return tt ? jt : ct(jt)
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L1713` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1713) · [Before (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1713)

```diff
-                   bb instanceof ArrayBuffer ? (eb = bb, Hb += Mw) : (eb = bb.buffer, "[object Int8Array]" === Mb ? Hb += Hw : "[object Uint8Array]" === Mb ? Hb += pw : "[object Uint8ClampedArray]" === Mb ? Hb += Vw : "[object Int16Array]" === Mb ? Hb += gw : "[object Uint16Array] … [truncated]
+                   tt instanceof ArrayBuffer ? (dt = tt, qt += dj) : (dt = tt.buffer, "[object Int8Array]" === bt ? qt += Kj : "[object Uint8Array]" === bt ? qt += Wj : "[object Uint8ClampedArray]" === bt ? qt += Dj : "[object Int16Array]" === bt ? qt += aj : "[object Uint16Array] … [truncated]
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L1737` → after: `L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1737) · [Before (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1737)

```diff
-                   case Mw:
+                   case dj:
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L1739` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1739) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1739)

```diff
-                   case ew:
+                   case qj:
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L1743` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1743) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1743)

```diff
-                   case Hw:
+                   case Kj:
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L1745` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1745) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1745)

```diff
-                   case pw:
+                   case Wj:
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L1747` → after: `L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1747) · [Before (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1747)

```diff
-                   case Vw:
+                   case Dj:
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L1749` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1749) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1749)

```diff
-                   case gw:
+                   case aj:
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L1751` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1751) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1751)

```diff
-                   case Lw:
+                   case Cj:
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1753) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1753)

```diff
-                   case lw:
+                   case Qj:
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L1755` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1755) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1755)

```diff
-                   case Iw:
+                   case Jj:
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L1757` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1757) · [Before (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1757)

```diff
-                   case Ow:
+                   case Vj:
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L1759` → after: `L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1759) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1759)

```diff
-                   case Uw:
+                   case pj:
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L1797` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1797) · [Before (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1797)

```diff
-                 return Mb.yB = mw, Hb
+                 return bt.yR = Rj, qt
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L1819` → after: `L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1819) · [Before (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1819)

```diff
-                         eb && (eb = Hb.yB.deserialize(eb)), wb(eb)
+                         dt && (dt = qt.yR.deserialize(dt)), jt(dt)
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L1839` → after: `L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1839) · [Before (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1839)

```diff
-                             if (Lb && (Lb = Hb.yB.deserialize(Lb)), void 0 !== (Lb = bb(Lb, lb.key, gb + 1))) return void wb(Lb)
+                             if (Ct && (Ct = qt.yR.deserialize(Ct)), void 0 !== (Ct = tt(Ct, Qt.key, Dt + 1))) return void jt(Ct)
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L1859` → after: `L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L1859) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L1859)

```diff
-                     lb.yB.serialize(wb, (function(wb, Lb) {
+                     Qt.yR.serialize(jt, (function(jt, Ct) {
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L2070` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2070) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2070)

```diff
-                 return Mb.keyPrefix = Nw(bb, wb._defaultConfig), Qw() ? (wb._dbInfo = Mb, Mb.yB = mw, Lb.resolve()) : Lb.reject()
+                 return bt.keyPrefix = xj(tt, jt._defaultConfig), Zj() ? (jt._dbInfo = bt, bt.yR = Rj, Ct.resolve()) : Ct.reject()
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L2090` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2090) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2090)

```diff
-                   return eb && (eb = wb.yB.deserialize(eb)), eb
+                   return dt && (dt = jt.yR.deserialize(dt)), dt
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L2102` → after: `L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2102) · [Before (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2102)

```diff
-                         if (Lb && (Lb = wb.yB.deserialize(Lb)), void 0 !== (Lb = bb(Lb, lb.substring(Hb), Vb++))) return Lb
+                         if (Ct && (Ct = jt.yR.deserialize(Ct)), void 0 !== (Ct = tt(Ct, Qt.substring(qt), Wt++))) return Ct
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L2160` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2160) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2160)

```diff
-                     Vb.yB.serialize(wb, (function(wb, eb) {
+                     Wt.yR.serialize(jt, (function(jt, dt) {
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L2380` → after: `L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2380) · [Before (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2380)

```diff
-         }, , , , (bb, wb, Mb) => {
+         }, , , (tt, jt, bt) => {
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L2449` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2449) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2449)

```diff
-         }, , (bb, wb, Mb) => {
+         }, , , , , , (tt, jt, bt) => {
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L2451` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2451) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2451)

```diff
-             b: () => Hb
+             e: () => qt
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L2453` → after: `L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2453) · [Before (L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2453)

```diff
-           var eb = Mb(43);
+           var dt = bt(27);
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L2457` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2457) · [Before (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2457)

```diff
-             return null !== (bb = eb.i.getItem("soundVol")) && void 0 !== bb ? bb : .5
+             return null !== (tt = dt.f.getItem("soundVol")) && void 0 !== tt ? tt : .5
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L2459-L2462` → after: `L2459-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2459-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2459-L2462) · [Before (L2459-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2459-L2462)

```diff
-         }, , , , , , , (bb, wb, Mb) => {
-           bb.exports = Mb(72)
-         }, , , , , , , , (bb, wb, Mb) => {
-           var eb = Mb(77),
+         }, , , , , , (tt, jt, bt) => {
+           tt.exports = bt(48)
+         }, , , , (tt, jt, bt) => {
+           var dt = bt(57),
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L2573-L2574` → after: `L2573-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2573-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2573-L2574) · [Before (L2573-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2573-L2574)

```diff
-                   case Hb:
-                   case pb:
+                   case qt:
+                   case Kt:
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L2595` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2595) · [Before (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2595)

```diff
-                   return null === bb || "object" !== typeof bb ? null : "function" === typeof(bb = Ub && bb[Ub] || bb["@@iterator"]) ? bb : null
+                   return null === tt || "object" !== typeof tt ? null : "function" === typeof(tt = pt && tt[pt] || tt["@@iterator"]) ? tt : null
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L2749` → after: `L2749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2749) · [Before (L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2749)

```diff
-         }, , , , , bb => {
+         }, , , , , , , , , tt => {
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L2782` → after: `L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2782) · [Before (L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2782)

```diff
-         }, , , , (bb, wb, Mb) => {
+         }, , , , , , , (tt, jt, bt) => {
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L2789-L2793` → after: `L2789-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2789-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2789-L2793) · [Before (L2789-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2789-L2793)

```diff
-           }(), bb.exports = Mb(88)
-         }, , , , , , , (bb, wb, Mb) => {
-           var eb = Mb(64),
-             Hb = Mb(77),
-             pb = Mb(95);
+           }(), tt.exports = bt(66)
+         }, , (tt, jt, bt) => {
+           var dt = bt(44),
+             qt = bt(57),
+             Kt = bt(68);
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L2880` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2880) · [Before (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2880)

```diff
-             }(wb) && (null === Mb ? bb.removeAttribute(wb) : bb.setAttribute(wb, "" + Mb)) : Hb.mustUseProperty ? bb[Hb.propertyName] = null === Mb ? 3 !== Hb.type && "" : Mb : (wb = Hb.attributeName, eb = Hb.attributeNamespace, null === Mb ? bb.removeAttribute(wb) : (Mb = 3 ===  … [truncated]
+             }(jt) && (null === bt ? tt.removeAttribute(jt) : tt.setAttribute(jt, "" + bt)) : qt.mustUseProperty ? tt[qt.propertyName] = null === bt ? 3 !== qt.type && "" : bt : (jt = qt.attributeName, dt = qt.attributeNamespace, null === bt ? tt.removeAttribute(jt) : (bt = 3 ===  … [truncated]
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L2921` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L2921) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L2921)

```diff
-             return null === bb || "object" !== typeof bb ? null : "function" === typeof(bb = qb && bb[qb] || bb["@@iterator"]) ? bb : null
+             return null === tt || "object" !== typeof tt ? null : "function" === typeof(tt = gt && tt[gt] || tt["@@iterator"]) ? tt : null
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L3019` → after: `L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3019) · [Before (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3019)

```diff
-               case jb:
+               case Nt:
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L3021` → after: `L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3021) · [Before (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3021)

```diff
-               case xb:
+               case Yt:
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L3023` → after: `L3023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3023) · [Before (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3023)

```diff
-               case rb:
+               case Ot:
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L3025` → after: `L3025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3025) · [Before (L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3025)

```diff
-               case Kb:
+               case vt:
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L3027` → after: `L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3027) · [Before (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3027)

```diff
-               case Yb:
+               case ct:
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L3029` → after: `L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3029) · [Before (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3029)

```diff
-               case Zb:
+               case st:
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L3033` → after: `L3033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3033) · [Before (L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3033)

```diff
-               case Db:
+               case Mt:
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L3035` → after: `L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3035) · [Before (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3035)

```diff
-               case Rb:
+               case St:
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L3037` → after: `L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3037) · [Before (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3037)

```diff
-               case cb:
+               case Ht:
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L3040` → after: `L3040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3040) · [Before (L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3040)

```diff
-               case fb:
+               case mt:
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L3042` → after: `L3042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3042) · [Before (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3042)

```diff
-               case Wb:
+               case Ut:
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L3044` → after: `L3044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3044) · [Before (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3044)

```diff
-               case Ab:
+               case et:
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L3128` → after: `L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3128) · [Before (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3128)

```diff
-               checked: null != Mb ? Mb : bb._wrapperState.initialChecked
+               checked: null != bt ? bt : tt._wrapperState.initialChecked
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L3428` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3428) · [Before (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3428)

```diff
-             bb: switch (wb) {
+             tt: switch (jt) {
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L3494` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3494) · [Before (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3494)

```diff
-             return 3 === wb.tag ? Mb : null
+             return 3 === jt.tag ? bt : null
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L3566` → after: `L3566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3566) · [Before (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3566)

```diff
-                 return Mb.stateNode.current === Mb ? bb : wb
+                 return bt.stateNode.current === bt ? tt : jt
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L3778` → after: `L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3778) · [Before (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3778)

```diff
-             return 0 !== (bb = -1073741825 & bb.pendingLanes) ? bb : 1073741824 & bb ? 1073741824 : 0
+             return 0 !== (tt = -1073741825 & tt.pendingLanes) ? tt : 1073741824 & tt ? 1073741824 : 0
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L3902` → after: `L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3902) · [Before (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3902)

```diff
-             return Le = Hb.slice(bb, 1 < wb ? 1 - wb : void 0)
+             return Cd = qt.slice(tt, 1 < jt ? 1 - jt : void 0)
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L3907` → after: `L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3907) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3907)

```diff
-             return "charCode" in bb ? 0 === (bb = bb.charCode) && 13 === wb && (bb = 13) : bb = wb, 10 === bb && (bb = 13), 32 <= bb || 13 === bb ? bb : 0
+             return "charCode" in tt ? 0 === (tt = tt.charCode) && 13 === jt && (tt = 13) : tt = jt, 10 === tt && (tt = 13), 32 <= tt || 13 === tt ? tt : 0
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L3921` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L3921) · [Before (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L3921)

```diff
-               return this.isDefaultPrevented = (null != Hb.defaultPrevented ? Hb.defaultPrevented : !1 === Hb.returnValue) ? Ue : te, this.isPropagationStopped = te, this
+               return this.isDefaultPrevented = (null != qt.defaultPrevented ? qt.defaultPrevented : !1 === qt.returnValue) ? pd : Id, this.isPropagationStopped = Id, this
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L4281` → after: `L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4281) · [Before (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4281)

```diff
-               bb: {
+               tt: {
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L4323` → after: `L4323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4323) · [Before (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4323)

```diff
-             var eb = Mb.window === Mb ? Mb.document : 9 === Mb.nodeType ? Mb : Mb.ownerDocument;
+             var dt = bt.window === bt ? bt.document : 9 === bt.nodeType ? bt : bt.ownerDocument;
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L4361` → after: `L4361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4361) · [Before (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4361)

```diff
-               bb: {
+               tt: {
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L4427` → after: `L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4427) · [Before (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4427)

```diff
-             if (0 === (1 & wb) && 0 === (2 & wb) && null !== eb) bb: for (;;) {
+             if (0 === (1 & jt) && 0 === (2 & jt) && null !== dt) tt: for (;;) {
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L4461` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4461) · [Before (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4461)

```diff
-               bb: {
+               tt: {
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L4511-L4513` → after: `L4511-L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4511-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4511-L4513) · [Before (L4511-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4511-L4513)

```diff
-                     case AM:
-                     case WM:
-                     case JM:
+                     case mb:
+                     case eb:
+                     case Ub:
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L4516` → after: `L4516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4516) · [Before (L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4516)

```diff
-                     case SM:
+                     case Gb:
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L4556-L4557` → after: `L4556-L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4556-L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4556-L4557) · [Before (L4556-L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4556-L4557)

```diff
-                 if (lb = "mouseout" === bb || "pointerout" === bb, (!(gb = "mouseover" === bb || "pointerover" === bb) || 0 !== (16 & wb) || !(Lb = Mb.relatedTarget || Mb.fromElement) || !Up(Lb) && !Lb[Ip]) && (lb || gb) && (gb = Hb.window === Hb ? Hb : (gb = Hb.ownerDocument) ?  … [truncated]
-                   if (Ib = xe, Eb = "onMouseLeave", Ub = "onMouseEnter", Cb = "mouse", "pointerout" !== bb && "pointerover" !== bb || (Ib = Ne, Eb = "onPointerLeave", Ub = "onPointerEnter", Cb = "pointer"), Ob = null == lb ? gb : Cp(lb), tb = null == Lb ? gb : Cp(Lb), (gb = new I … [truncated]
+                 if (Qt = "mouseout" === tt || "pointerout" === tt, (!(Dt = "mouseover" === tt || "pointerover" === tt) || 0 !== (16 & jt) || !(Ct = bt.relatedTarget || bt.fromElement) || !pK(Ct) && !Ct[JK]) && (Qt || Dt) && (Dt = qt.window === qt ? qt : (Dt = qt.ownerDocument) ?  … [truncated]
+                   if (Jt = Yd, nt = "onMouseLeave", pt = "onMouseEnter", Tt = "mouse", "pointerout" !== tt && "pointerover" !== tt || (Jt = hd, nt = "onPointerLeave", pt = "onPointerEnter", Tt = "pointer"), Vt = null == Qt ? Dt : TK(Qt), It = null == Ct ? Dt : TK(Ct), (Dt = new J … [truncated]
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L4603` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4603) · [Before (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4603)

```diff
-                 if (ie) bb: {
+                 if (Ed) tt: {
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L4621` → after: `L4621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4621) · [Before (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4621)

```diff
-                 }), sb ? mb.data = sb : null !== (sb = Te(Mb)) && (mb.data = sb))), (sb = de ? function(bb, wb) {
+                 }), it ? Rt.data = it : null !== (it = Ad(bt)) && (Rt.data = it))), (it = yd ? function(tt, jt) {
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L4859` → after: `L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4859) · [Before (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4859)

```diff
-             op = void 0 !== Qp ? Qp : function() {},
+             fK = void 0 !== PK ? PK : function() {},
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L4864` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4864) · [Before (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4864)

```diff
-             MV = 1e4 > wV ? Gp : function() {
+             bW = 1e4 > jW ? uK : function() {
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L4870` → after: `L4870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4870) · [Before (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4870)

```diff
-               case ap:
+               case XK:
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L4872` → after: `L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4872) · [Before (L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4872)

```diff
-               case ip:
+               case EK:
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L4874` → after: `L4874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4874) · [Before (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4874)

```diff
-               case dp:
+               case FK:
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L4876` → after: `L4876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4876) · [Before (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4876)

```diff
-               case Pp:
+               case yK:
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L4878` → after: `L4878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L4878) · [Before (L4878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L4878)

```diff
-               case np:
+               case LK:
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L5031` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5031) · [Before (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5031)

```diff
-               null === Mb ? wb.next = wb : (wb.next = Mb.next, Mb.next = wb), bb.pending = wb
+               null === bt ? jt.next = jt : (jt.next = bt.next, bt.next = jt), tt.pending = jt
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L5051` → after: `L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5051) · [Before (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5051)

```diff
-                   null === pb ? Hb = pb = Vb : pb = pb.next = Vb, Mb = Mb.next
+                   null === Kt ? qt = Kt = Wt : Kt = Kt.next = Wt, bt = bt.next
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L5053` → after: `L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5053) · [Before (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5053)

```diff
-                 null === pb ? Hb = pb = wb : pb = pb.next = wb
+                 null === Kt ? qt = Kt = jt : Kt = Kt.next = jt
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L5063` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5063) · [Before (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5063)

```diff
-             null === (bb = Mb.lastBaseUpdate) ? Mb.firstBaseUpdate = wb : bb.next = wb, Mb.lastBaseUpdate = wb
+             null === (tt = bt.lastBaseUpdate) ? bt.firstBaseUpdate = jt : tt.next = jt, bt.lastBaseUpdate = jt
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L5076` → after: `L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5076) · [Before (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5076)

```diff
-               Lb.next = null, null === gb ? Vb = Ib : gb.next = Ib, gb = Lb;
+               Ct.next = null, null === Dt ? Wt = Jt : Dt.next = Jt, Dt = Ct;
```

#### 175. `bundles/bloxd.io/main.js` (Changed code · before: `L5080` → after: `L5080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5080) · [Before (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5080)

```diff
-                 Ub !== gb && (null === Ub ? Ob.firstBaseUpdate = Ib : Ub.next = Ib, Ob.lastBaseUpdate = Lb)
+                 pt !== Dt && (null === pt ? Vt.firstBaseUpdate = Jt : pt.next = Jt, Vt.lastBaseUpdate = Ct)
```

#### 176. `bundles/bloxd.io/main.js` (Changed code · before: `L5096` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5096) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5096)

```diff
-                   bb: {
+                   tt: {
```

#### 177. `bundles/bloxd.io/main.js` (Changed code · before: `L5149` → after: `L5149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5149) · [Before (L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5149)

```diff
-             Mb = null === (Mb = Mb(eb, wb = bb.memoizedState)) || void 0 === Mb ? wb : Hb({}, wb, Mb), bb.memoizedState = Mb, 0 === bb.lanes && (bb.updateQueue.baseState = Mb)
+             bt = null === (bt = bt(dt, jt = tt.memoizedState)) || void 0 === bt ? jt : qt({}, jt, bt), tt.memoizedState = bt, 0 === tt.lanes && (tt.updateQueue.baseState = bt)
```

#### 178. `bundles/bloxd.io/main.js` (Changed code · before: `L5186` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5186) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5186)

```diff
-             return "object" === typeof pb && null !== pb ? pb = mV(pb) : (Hb = Rp(wb) ? Kp : xp.current, pb = (eb = null !== (eb = wb.contextTypes) && void 0 !== eb) ? rp(bb, Hb) : Xp), wb = new wb(Mb, pb), bb.memoizedState = null !== wb.state && void 0 !== wb.state ? wb.state :  … [truncated]
+             return "object" === typeof Kt && null !== Kt ? Kt = iW(Kt) : (qt = SK(jt) ? vK : YK.current, Kt = (dt = null !== (dt = jt.contextTypes) && void 0 !== dt) ? OK(tt, qt) : BK), jt = new jt(bt, Kt), tt.memoizedState = null !== jt.state && void 0 !== jt.state ? jt.state :  … [truncated]
```

#### 179. `bundles/bloxd.io/main.js` (Changed code · before: `L5197` → after: `L5197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5197) · [Before (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5197)

```diff
-             "object" === typeof pb && null !== pb ? Hb.context = mV(pb) : (pb = Rp(wb) ? Kp : xp.current, Hb.context = rp(bb, pb)), rV(bb, Mb, Hb, eb), Hb.state = bb.memoizedState, "function" === typeof(pb = wb.getDerivedStateFromProps) && (cV(bb, wb, pb, Mb), Hb.state = bb.memoi … [truncated]
+             "object" === typeof Kt && null !== Kt ? qt.context = iW(Kt) : (Kt = SK(jt) ? vK : YK.current, qt.context = OK(tt, Kt)), vW(tt, bt, qt, dt), qt.state = tt.memoizedState, "function" === typeof(Kt = jt.getDerivedStateFromProps) && (MW(tt, jt, Kt, bt), qt.state = tt.memoi … [truncated]
```

#### 180. `bundles/bloxd.io/main.js` (Changed code · before: `L5249` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5249) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5249)

```diff
-               return wb.index = eb, bb ? null !== (eb = wb.alternate) ? (eb = eb.index) < Mb ? (wb.flags = 2, Mb) : eb : (wb.flags = 2, Mb) : Mb
+               return jt.index = dt, tt ? null !== (dt = jt.alternate) ? (dt = dt.index) < bt ? (jt.flags = 2, bt) : dt : (jt.flags = 2, bt) : bt
```

#### 181. `bundles/bloxd.io/main.js` (Changed code · before: `L5276` → after: `L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5276) · [Before (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5276)

```diff
-                   case Xb:
+                   case Bt:
```

#### 182. `bundles/bloxd.io/main.js` (Changed code · before: `L5278` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5278) · [Before (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5278)

```diff
-                   case xb:
+                   case Yt:
```

#### 183. `bundles/bloxd.io/main.js` (Changed code · before: `L5292` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5292) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5292)

```diff
-                   case Xb:
+                   case Bt:
```

#### 184. `bundles/bloxd.io/main.js` (Changed code · before: `L5294` → after: `L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5294) · [Before (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5294)

```diff
-                   case xb:
+                   case Yt:
```

#### 185. `bundles/bloxd.io/main.js` (Changed code · before: `L5307-L5310` → after: `L5307-L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5307-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5307-L5310) · [Before (L5307-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5307-L5310)

```diff
-                   case Xb:
-                     return bb = bb.get(null === eb.key ? Mb : eb.key) || null, eb.type === jb ? Ob(wb, bb, eb.props.children, Hb, eb.key) : Lb(wb, bb, eb, Hb);
-                   case xb:
-                     return Ib(wb, bb = bb.get(null === eb.key ? Mb : eb.key) || null, eb, Hb)
+                   case Bt:
+                     return tt = tt.get(null === dt.key ? bt : dt.key) || null, dt.type === Nt ? Vt(jt, tt, dt.props.children, qt, dt.key) : Ct(jt, tt, dt, qt);
+                   case Yt:
+                     return Jt(jt, tt = tt.get(null === dt.key ? bt : dt.key) || null, dt, qt)
```

#### 186. `bundles/bloxd.io/main.js` (Changed code · before: `L5326` → after: `L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5326) · [Before (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5326)

```diff
-                 bb && Ob && null === Bb.alternate && wb(Hb, Ob), Vb = pb(Bb, Vb, Eb), null === Ib ? Lb = Bb : Ib.sibling = Bb, Ib = Bb, Ob = Fb
+                 tt && Vt && null === rt.alternate && jt(qt, Vt), Wt = Kt(rt, Wt, nt), null === Jt ? Ct = rt : Jt.sibling = rt, Jt = rt, Vt = ot
```

#### 187. `bundles/bloxd.io/main.js` (Changed code · before: `L5330` → after: `L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5330) · [Before (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5330)

```diff
-                 for (; Eb < gb.length; Eb++) null !== (Ob = Ub(Hb, gb[Eb], lb)) && (Vb = pb(Ob, Vb, Eb), null === Ib ? Lb = Ob : Ib.sibling = Ob, Ib = Ob);
+                 for (; nt < Dt.length; nt++) null !== (Vt = pt(qt, Dt[nt], Qt)) && (Wt = Kt(Vt, Wt, nt), null === Jt ? Ct = Vt : Jt.sibling = Vt, Jt = Vt);
```

#### 188. `bundles/bloxd.io/main.js` (Changed code · before: `L5333` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5333) · [Before (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5333)

```diff
-               for (Ob = eb(Hb, Ob); Eb < gb.length; Eb++) null !== (Fb = Cb(Ob, Hb, Eb, gb[Eb], lb)) && (bb && null !== Fb.alternate && Ob.delete(null === Fb.key ? Eb : Fb.key), Vb = pb(Fb, Vb, Eb), null === Ib ? Lb = Fb : Ib.sibling = Fb, Ib = Fb);
+               for (Vt = dt(qt, Vt); nt < Dt.length; nt++) null !== (ot = Tt(Vt, qt, nt, Dt[nt], Qt)) && (tt && null !== ot.alternate && Vt.delete(null === ot.key ? nt : ot.key), Wt = Kt(ot, Wt, nt), null === Jt ? Ct = ot : Jt.sibling = ot, Jt = ot);
```

#### 189. `bundles/bloxd.io/main.js` (Changed code · before: `L5350` → after: `L5350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5350) · [Before (L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5350)

```diff
-                 bb && Eb && null === mb.alternate && wb(Hb, Eb), gb = pb(mb, gb, Fb), null === Ob ? Ib = mb : Ob.sibling = mb, Ob = mb, Eb = Bb
+                 tt && nt && null === Rt.alternate && jt(qt, nt), Dt = Kt(Rt, Dt, ot), null === Vt ? Jt = Rt : Vt.sibling = Rt, Vt = Rt, nt = rt
```

#### 190. `bundles/bloxd.io/main.js` (Changed code · before: `L5354` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5354) · [Before (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5354)

```diff
-                 for (; !sb.done; Fb++, sb = lb.next()) null !== (sb = Ub(Hb, sb.value, Lb)) && (gb = pb(sb, gb, Fb), null === Ob ? Ib = sb : Ob.sibling = sb, Ob = sb);
+                 for (; !it.done; ot++, it = Qt.next()) null !== (it = pt(qt, it.value, Ct)) && (Dt = Kt(it, Dt, ot), null === Vt ? Jt = it : Vt.sibling = it, Vt = it);
```

#### 191. `bundles/bloxd.io/main.js` (Changed code · before: `L5357` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5357) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5357)

```diff
-               for (Eb = eb(Hb, Eb); !sb.done; Fb++, sb = lb.next()) null !== (sb = Cb(Eb, Hb, Fb, sb.value, Lb)) && (bb && null !== sb.alternate && Eb.delete(null === sb.key ? Fb : sb.key), gb = pb(sb, gb, Fb), null === Ob ? Ib = sb : Ob.sibling = sb, Ob = sb);
+               for (nt = dt(qt, nt); !it.done; ot++, it = Qt.next()) null !== (it = Tt(nt, qt, ot, it.value, Ct)) && (tt && null !== it.alternate && nt.delete(null === it.key ? ot : it.key), Dt = Kt(it, Dt, ot), null === Vt ? Jt = it : Vt.sibling = it, Vt = it);
```

#### 192. `bundles/bloxd.io/main.js` (Changed code · before: `L5367-L5368` → after: `L5367-L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5367-L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5367-L5368) · [Before (L5367-L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5367-L5368)

```diff
-                 case Xb:
-                   bb: {
+                 case Bt:
+                   tt: {
```

#### 193. `bundles/bloxd.io/main.js` (Changed code · before: `L5388-L5389` → after: `L5388-L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5388-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5388-L5389) · [Before (L5388-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5388-L5389)

```diff
-                 case xb:
-                   bb: {
+                 case Yt:
+                   tt: {
```

#### 194. `bundles/bloxd.io/main.js` (Changed code · before: `L5527` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5527) · [Before (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5527)

```diff
-               bb: {
+               tt: {
```

#### 195. `bundles/bloxd.io/main.js` (Changed code · before: `L5577` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5577) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5577)

```diff
-             if (tg = pb, Cg = wb, wb.memoizedState = null, wb.updateQueue = null, wb.lanes = 0, Og.current = null === bb || null === bb.memoizedState ? ng : yg, bb = Mb(eb, Hb), sg) {
+             if (pD = Kt, ID = jt, jt.memoizedState = null, jt.updateQueue = null, jt.lanes = 0, JD.current = null === tt || null === tt.memoizedState ? LD : kD, tt = bt(dt, qt), rD) {
```

#### 196. `bundles/bloxd.io/main.js` (Changed code · before: `L5596` → after: `L5596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5596) · [Before (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5596)

```diff
-             return null === Fg ? Cg.memoizedState = Fg = bb : Fg = Fg.next = bb, Fg
+             return null === nD ? ID.memoizedState = nD = tt : nD = nD.next = tt, nD
```

#### 197. `bundles/bloxd.io/main.js` (Changed code · before: `L5614` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5614) · [Before (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5614)

```diff
-               }, null === Fg ? Cg.memoizedState = Fg = bb : Fg = Fg.next = bb
+               }, null === nD ? ID.memoizedState = nD = tt : nD = nD.next = tt
```

#### 198. `bundles/bloxd.io/main.js` (Changed code · before: `L5663` → after: `L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5663) · [Before (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5663)

```diff
-               null === lb ? pb = eb : lb.next = gb, sH(eb, wb.memoizedState) || (kg = !0), wb.memoizedState = eb, wb.baseState = pb, wb.baseQueue = lb, Mb.lastRenderedState = eb
+               null === Qt ? Kt = dt : Qt.next = Dt, iq(dt, jt.memoizedState) || (AD = !0), jt.memoizedState = dt, jt.baseState = Kt, jt.baseQueue = Qt, bt.lastRenderedState = dt
```

#### 199. `bundles/bloxd.io/main.js` (Changed code · before: `L5691` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5691) · [Before (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5691)

```diff
-             if (null !== Hb ? bb = Hb === eb : (bb = bb.mutableReadLanes, (bb = (tg & bb) === bb) && (wb._workInProgressVersionPrimary = eb, Lg.push(wb))), bb) return Mb(wb._source);
+             if (null !== qt ? tt = qt === dt : (tt = tt.mutableReadLanes, (tt = (pD & tt) === tt) && (jt._workInProgressVersionPrimary = dt, QD.push(jt))), tt) return bt(jt._source);
```

#### 200. `bundles/bloxd.io/main.js` (Changed code · before: `L5773` → after: `L5773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5773) · [Before (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5773)

```diff
-             }, Cg.updateQueue = wb, wb.lastEffect = bb.next = bb) : null === (Mb = wb.lastEffect) ? wb.lastEffect = bb.next = bb : (eb = Mb.next, Mb.next = bb, bb.next = eb, wb.lastEffect = bb), bb
+             }, ID.updateQueue = jt, jt.lastEffect = tt.next = tt) : null === (bt = jt.lastEffect) ? jt.lastEffect = tt.next = tt : (dt = bt.next, bt.next = tt, tt.next = dt, jt.lastEffect = tt), tt
```

#### 201. `bundles/bloxd.io/main.js` (Changed code · before: `L5868` → after: `L5868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L5868) · [Before (L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L5868)

```diff
-             if (null === Vb ? pb.next = pb : (pb.next = Vb.next, Vb.next = pb), wb.pending = pb, Vb = bb.alternate, bb === Cg || null !== Vb && Vb === Cg) sg = Bg = !0;
+             if (null === Wt ? Kt.next = Kt : (Kt.next = Wt.next, Wt.next = Kt), jt.pending = Kt, Wt = tt.alternate, tt === ID || null !== Wt && Wt === ID) rD = oD = !0;
```

#### 202. `bundles/bloxd.io/main.js` (Changed code · before: `L6070` → after: `L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6070) · [Before (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6070)

```diff
-             return Vb = bb.child, 0 === (Hb & pb) && (Hb = Vb.memoizedProps, (Mb = null !== (Mb = Mb.compare) ? Mb : hH)(Hb, eb) && bb.ref === wb.ref) ? Xl(bb, wb, pb) : (wb.flags |= 1, (bb = tI(Vb, eb)).ref = wb.ref, bb.return = wb, wb.child = bb)
+             return Wt = tt.child, 0 === (qt & Kt) && (qt = Wt.memoizedProps, (bt = null !== (bt = bt.compare) ? bt : zq)(qt, dt) && tt.ref === jt.ref) ? la(tt, jt, Kt) : (jt.flags |= 1, (tt = pC(Wt, dt)).ref = jt.ref, tt.return = jt, jt.child = tt)
```

#### 203. `bundles/bloxd.io/main.js` (Changed code · before: `L6090` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6090) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6090)

```diff
-                 if (0 === (1073741824 & Mb)) return bb = null !== pb ? pb.baseLanes | Mb : Mb, wb.lanes = wb.childLanes = 1073741824, wb.memoizedState = {
+                 if (0 === (1073741824 & bt)) return tt = null !== Kt ? Kt.baseLanes | bt : bt, jt.lanes = jt.childLanes = 1073741824, jt.memoizedState = {
```

#### 204. `bundles/bloxd.io/main.js` (Changed code · before: `L6107` → after: `L6107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6107) · [Before (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6107)

```diff
-             var pb = Rp(Mb) ? Kp : xp.current;
+             var Kt = SK(bt) ? vK : YK.current;
```

#### 205. `bundles/bloxd.io/main.js` (Changed code · before: `L6123` → after: `L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6123) · [Before (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6123)

```diff
-               "object" === typeof Lb && null !== Lb ? Lb = mV(Lb) : Lb = rp(wb, Lb = Rp(Mb) ? Kp : xp.current);
+               "object" === typeof Ct && null !== Ct ? Ct = iW(Ct) : Ct = OK(jt, Ct = SK(bt) ? vK : YK.current);
```

#### 206. `bundles/bloxd.io/main.js` (Changed code · before: `L6130` → after: `L6130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6130) · [Before (L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6130)

```diff
-               Vb = wb.stateNode, XV(bb, wb), gb = wb.memoizedProps, Lb = wb.type === wb.elementType ? gb : IV(wb.type, gb), Vb.props = Lb, Ob = wb.pendingProps, Ub = Vb.context, "object" === typeof(lb = Mb.contextType) && null !== lb ? lb = mV(lb) : lb = rp(wb, lb = Rp(Mb) ? Kp : … [truncated]
+               Wt = jt.stateNode, lW(tt, jt), Dt = jt.memoizedProps, Ct = jt.type === jt.elementType ? Dt : CW(jt.type, Dt), Wt.props = Ct, Vt = jt.pendingProps, pt = Wt.context, "object" === typeof(Qt = bt.contextType) && null !== Qt ? Qt = iW(Qt) : Qt = OK(jt, Qt = SK(bt) ? vK : … [truncated]
```

#### 207. `bundles/bloxd.io/main.js` (Changed code · before: `L6213` → after: `L6213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6213) · [Before (L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6213)

```diff
-               FO: null,
+               zJ: null,
```

#### 208. `bundles/bloxd.io/main.js` (Changed code · before: `L6219` → after: `L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6219) · [Before (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6219)

```diff
-             } : (Vb.isBackwards = wb, Vb.FO = null, Vb.renderingStartTime = 0, Vb.last = eb, Vb.tail = Mb, Vb.tailMode = Hb, Vb.lastEffect = pb)
+             } : (Wt.isBackwards = jt, Wt.zJ = null, Wt.renderingStartTime = 0, Wt.last = dt, Wt.tail = bt, Wt.tailMode = qt, Wt.lastEffect = Kt)
```

#### 209. `bundles/bloxd.io/main.js` (Changed code · before: `L6228` → after: `L6228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6228) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6228)

```diff
-               if (null !== bb && 0 !== (64 & bb.flags)) bb: for (bb = wb.child; null !== bb;) {
+               if (null !== tt && 0 !== (64 & tt.flags)) tt: for (tt = jt.child; null !== tt;) {
```

#### 210. `bundles/bloxd.io/main.js` (Changed code · before: `L6377` → after: `L6377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6377) · [Before (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6377)

```diff
-                     switch (Lb = 9 === pb.nodeType ? pb : pb.ownerDocument, bb === tw && (bb = Ew(Mb)), bb === tw ? "script" === Mb ? ((bb = Lb.createElement("div")).innerHTML = "<script><\/script>", bb = bb.removeChild(bb.firstChild)) : "string" === typeof eb.is ? bb = Lb.create … [truncated]
+                     switch (Ct = 9 === Kt.nodeType ? Kt : Kt.ownerDocument, tt === Ij && (tt = nj(bt)), tt === Ij ? "script" === bt ? ((tt = Ct.createElement("div")).innerHTML = "<script><\/script>", tt = tt.removeChild(tt.firstChild)) : "string" === typeof dt.is ? tt = Ct.create … [truncated]
```

#### 211. `bundles/bloxd.io/main.js` (Changed code · before: `L6454` → after: `L6454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6454) · [Before (L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6454)

```diff
-                   Mb = dV(uV.current), dV(aV.current), gg(wb) ? (eb = wb.stateNode, Mb = wb.memoizedProps, eb[lp] = wb, eb.nodeValue !== Mb && (wb.flags |= 4)) : ((eb = (9 === Mb.nodeType ? Mb : Mb.ownerDocument).createTextNode(eb))[lp] = wb, wb.stateNode = eb)
+                   bt = FW(EW.current), FW(gW.current), DD(jt) ? (dt = jt.stateNode, bt = jt.memoizedProps, dt[QK] = jt, dt.nodeValue !== bt && (jt.flags |= 4)) : ((dt = (9 === bt.nodeType ? bt : bt.ownerDocument).createTextNode(dt))[QK] = jt, jt.stateNode = dt)
```

#### 212. `bundles/bloxd.io/main.js` (Changed code · before: `L6465` → after: `L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6465) · [Before (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6465)

```diff
-                 if (gb = 0 !== (64 & wb.flags), null === (Lb = eb.FO))
+                 if (Dt = 0 !== (64 & jt.flags), null === (Ct = dt.zJ))
```

#### 213. `bundles/bloxd.io/main.js` (Changed code · before: `L6486` → after: `L6486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6486) · [Before (L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6486)

```diff
-                   eb.isBackwards ? (Lb.sibling = wb.child, wb.child = Lb) : (null !== (Mb = eb.last) ? Mb.sibling = Lb : wb.child = Lb, eb.last = Lb)
+                   dt.isBackwards ? (Ct.sibling = jt.child, jt.child = Ct) : (null !== (bt = dt.last) ? bt.sibling = Ct : jt.child = Ct, dt.last = Ct)
```

#### 214. `bundles/bloxd.io/main.js` (Changed code · before: `L6488` → after: `L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6488) · [Before (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6488)

```diff
-                 return null !== eb.tail ? (Mb = eb.tail, eb.FO = Mb, eb.tail = Mb.sibling, eb.lastEffect = wb.lastEffect, eb.renderingStartTime = MV(), Mb.sibling = null, wb = TV.current, zp(TV, gb ? 1 & wb | 2 : 1 & wb), Mb) : null;
+                 return null !== dt.tail ? (bt = dt.tail, dt.zJ = bt, dt.tail = bt.sibling, dt.lastEffect = jt.lastEffect, dt.renderingStartTime = bW(), bt.sibling = null, jt = wW.current, lK(wW, Dt ? 1 & jt | 2 : 1 & jt), bt) : null;
```

#### 215. `bundles/bloxd.io/main.js` (Changed code · before: `L6638` → after: `L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6638) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6638)

```diff
-                 componentStack: null !== bb ? bb : ""
+                 componentStack: null !== tt ? tt : ""
```

#### 216. `bundles/bloxd.io/main.js` (Changed code · before: `L6669` → after: `L6669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6669) · [Before (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6669)

```diff
-                   wb = (bb = wb.stateNode).getSnapshotBeforeUpdate(wb.elementType === wb.type ? Mb : IV(wb.type, Mb), eb), bb.__reactInternalSnapshotBeforeUpdate = wb
+                   jt = (tt = jt.stateNode).getSnapshotBeforeUpdate(jt.elementType === jt.type ? bt : CW(jt.type, bt), dt), tt.__reactInternalSnapshotBeforeUpdate = jt
```

#### 217. `bundles/bloxd.io/main.js` (Changed code · before: `L6808` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6808) · [Before (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6808)

```diff
-             bb: {
+             tt: {
```

#### 218. `bundles/bloxd.io/main.js` (Changed code · before: `L6827` → after: `L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6827) · [Before (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6827)

```diff
-             16 & Mb.flags && (hw(wb, ""), Mb.flags &= -17);bb: wb: for (Mb = bb;;) {
+             16 & bt.flags && (zj(jt, ""), bt.flags &= -17);tt: jt: for (bt = tt;;) {
```

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L6868` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6868) · [Before (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6868)

```diff
-                 bb: for (;;) {
+                 tt: for (;;) {
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L6884` → after: `L6884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L6884) · [Before (L6884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L6884)

```diff
-                 bb: for (var gb = bb, lb = Hb, Lb = lb;;)
+                 tt: for (var Dt = tt, Qt = qt, Ct = Qt;;)
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L7029` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7029) · [Before (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7029)

```diff
-             return 0 !== (48 & ol) ? MV() : -1 !== rL ? rL : rL = MV()
+             return 0 !== (48 & fa) ? bW() : -1 !== vQ ? vQ : vQ = bW()
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L7086` → after: `L7086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7086) · [Before (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7086)

```diff
-             if (eb = iM(bb, bb === Tl ? bL : 0), wb = qM, 0 === eb) null !== Mb && (Mb !== yp && Np(Mb), bb.callbackNode = null, bb.callbackPriority = 0);
+             if (dt = Xb(tt, tt === wa ? tQ : 0), jt = ub, 0 === dt) null !== bt && (bt !== kK && hK(bt), tt.callbackNode = null, tt.callbackPriority = 0);
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L7126` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7126) · [Before (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7126)

```diff
-             var Mb = iM(bb, bb === Tl ? bL : 0);
+             var bt = Xb(tt, tt === wa ? tQ : 0);
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L7277` → after: `L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7277) · [Before (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7277)

```diff
-                 bb: {
+                 tt: {
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L7359` → after: `L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7359) · [Before (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7359)

```diff
-             return nl.current = Pg, null === bb ? Pg : bb
+             return La.current = yD, null === tt ? yD : tt
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L7399` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7399) · [Before (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7399)

```diff
-                 null !== bb && 0 === (2048 & bb.flags) && (null === bb.firstEffect && (bb.firstEffect = wb.firstEffect), null !== wb.lastEffect && (null !== bb.lastEffect && (bb.lastEffect.nextEffect = wb.firstEffect), bb.lastEffect = wb.lastEffect), 1 < wb.flags && (null !== bb. … [truncated]
+                 null !== tt && 0 === (2048 & tt.flags) && (null === tt.firstEffect && (tt.firstEffect = jt.firstEffect), null !== jt.lastEffect && (null !== tt.lastEffect && (tt.lastEffect.nextEffect = jt.firstEffect), tt.lastEffect = jt.lastEffect), 1 < jt.flags && (null !== tt. … [truncated]
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L7433` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7433) · [Before (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7433)

```diff
-             if (null !== xL && 0 === (24 & eb) && xL.has(bb) && xL.delete(bb), bb === Tl && (kl = Tl = null, bL = 0), 1 < Mb.flags ? null !== Mb.lastEffect ? (Mb.lastEffect.nextEffect = Mb, eb = Mb.firstEffect) : eb = Mb : eb = Mb.firstEffect, null !== eb) {
+             if (null !== BQ && 0 === (24 & dt) && BQ.has(tt) && BQ.delete(tt), tt === wa && (Aa = wa = null, tQ = 0), 1 < bt.flags ? null !== bt.lastEffect ? (bt.lastEffect.nextEffect = bt, dt = bt.firstEffect) : dt = bt : dt = bt.firstEffect, null !== dt) {
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L7439` → after: `L7439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7439) · [Before (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7439)

```diff
-                 else bb: if (lb = (lb = gb.ownerDocument) && lb.defaultView || window, (Ib = lb.getSelection && lb.getSelection()) && 0 !== Ib.rangeCount) {
+                 else tt: if (Qt = (Qt = Dt.ownerDocument) && Qt.defaultView || window, (Jt = Qt.getSelection && Qt.getSelection()) && 0 !== Jt.rangeCount) {
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L7454` → after: `L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7454) · [Before (L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7454)

```diff
-                   wb: for (;;) {
+                   jt: for (;;) {
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L7526` → after: `L7526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7526) · [Before (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7526)

```diff
-                 null !== gb && KH(mb) && (hb = gb.start, void 0 === (zb = gb.end) && (zb = hb), "selectionStart" in mb ? (mb.selectionStart = hb, mb.selectionEnd = Math.min(zb, mb.value.length)) : (zb = (hb = mb.ownerDocument || document) && hb.defaultView || window).getSelection … [truncated]
+                 null !== Dt && vq(Rt) && (zt = Dt.start, void 0 === (lt = Dt.end) && (lt = zt), "selectionStart" in Rt ? (Rt.selectionStart = zt, Rt.selectionEnd = Math.min(lt, Rt.value.length)) : (lt = (zt = Rt.ownerDocument || document) && zt.defaultView || window).getSelection … [truncated]
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L7691-L7692` → after: `L7691-L7692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7691-L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7691-L7692) · [Before (L7691-L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7691-L7692)

```diff
-             else bb: switch (bb) {
-               case jb:
+             else tt: switch (tt) {
+               case Nt:
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L7694` → after: `L7694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7694) · [Before (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7694)

```diff
-               case Sb:
+               case xt:
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L7697` → after: `L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7697) · [Before (L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7697)

```diff
-               case Kb:
+               case vt:
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L7700` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7700) · [Before (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7700)

```diff
-               case rb:
+               case Ot:
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L7702` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7702) · [Before (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7702)

```diff
-               case Yb:
+               case ct:
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L7704` → after: `L7704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7704) · [Before (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7704)

```diff
-               case Zb:
+               case st:
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L7706` → after: `L7706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7706) · [Before (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7706)

```diff
-               case Nb:
+               case ht:
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L7708` → after: `L7708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7708) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7708)

```diff
-               case vb:
+               case Zt:
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7712)

```diff
-                   case Rb:
+                   case St:
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L7715` → after: `L7715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7715) · [Before (L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7715)

```diff
-                   case Db:
+                   case Mt:
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L7718` → after: `L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7718) · [Before (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7718)

```diff
-                   case cb:
+                   case Ht:
```

#### 242. `bundles/bloxd.io/main.js` (Changed code · before: `L7721` → after: `L7721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7721) · [Before (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7721)

```diff
-                   case fb:
+                   case mt:
```

#### 243. `bundles/bloxd.io/main.js` (Changed code · before: `L7724` → after: `L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7724) · [Before (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7724)

```diff
-                   case Ab:
+                   case et:
```

#### 244. `bundles/bloxd.io/main.js` (Changed code · before: `L7727` → after: `L7727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7727) · [Before (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7727)

```diff
-                   case Wb:
+                   case Ut:
```

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L7731` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7731) · [Before (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7731)

```diff
-                 throw Error(Vb(130, null == bb ? bb : typeof bb, ""))
+                 throw Error(Wt(130, null == tt ? tt : typeof tt, ""))
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L7764-L7765` → after: `L7764-L7765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7764-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7764-L7765) · [Before (L7764-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7764-L7765)

```diff
-             bb: if (Mb) {
-               wb: {
+             tt: if (bt) {
+               jt: {
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L7792` → after: `L7792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7792) · [Before (L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7792)

```diff
-             return null === wb.context ? wb.context = Mb : wb.pendingContext = Mb, (wb = xV(pb, gb)).payload = {
+             return null === jt.context ? jt.context = bt : jt.pendingContext = bt, (jt = BW(Kt, Dt)).payload = {
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L7804` → after: `L7804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7804) · [Before (L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7804)

```diff
-               bb.retryLane = 0 !== Mb && Mb < wb ? Mb : wb
+               tt.retryLane = 0 !== bt && bt < jt ? bt : jt
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L7906` → after: `L7906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7906) · [Before (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7906)

```diff
-                       if (null !== (Hb = wb.memoizedState) && (Hb.FO = null, Hb.tail = null, Hb.lastEffect = null), zp(TV, TV.current), eb) break;
+                       if (null !== (qt = jt.memoizedState) && (qt.zJ = null, qt.tail = null, qt.lastEffect = null), lK(wW, wW.current), dt) break;
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L7931` → after: `L7931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7931) · [Before (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7931)

```diff
-                 bb: {
+                 tt: {
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L7957` → after: `L7957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7957) · [Before (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7957)

```diff
-                 return eb = wb.type, Hb = wb.pendingProps, Vl(bb, wb, eb, Hb = wb.elementType === eb ? Hb : IV(eb, Hb), Mb);
+                 return dt = jt.type, qt = jt.pendingProps, Wa(tt, jt, dt, qt = jt.elementType === dt ? qt : CW(dt, qt), bt);
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L7959` → after: `L7959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7959) · [Before (L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7959)

```diff
-                 return eb = wb.type, Hb = wb.pendingProps, gl(bb, wb, eb, Hb = wb.elementType === eb ? Hb : IV(eb, Hb), Mb);
+                 return dt = jt.type, qt = jt.pendingProps, Da(tt, jt, dt, qt = jt.elementType === dt ? qt : CW(dt, qt), bt);
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L7981` → after: `L7981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7981) · [Before (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7981)

```diff
-                 return eb = wb.type, Hb = wb.pendingProps, wl(bb, wb, eb, Hb = wb.elementType === eb ? Hb : IV(eb, Hb), Mb);
+                 return dt = jt.type, qt = jt.pendingProps, ja(tt, jt, dt, qt = jt.elementType === dt ? qt : CW(dt, qt), bt);
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L7988` → after: `L7988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L7988) · [Before (L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L7988)

```diff
-                 bb: {
+                 tt: {
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8039) · [Before (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8039)

```diff
-                 return eb = wb.type, Hb = wb.pendingProps, Hb = wb.elementType === eb ? Hb : IV(eb, Hb), null !== bb && (bb.alternate = null, wb.alternate = null, wb.flags |= 2), wb.tag = 1, Rp(eb) ? (bb = !0, Zp(wb)) : bb = !1, sV(wb, Mb), fV(wb, eb, Hb), WV(wb, eb, Hb, Mb), ll( … [truncated]
+                 return dt = jt.type, qt = jt.pendingProps, qt = jt.elementType === dt ? qt : CW(dt, qt), null !== tt && (tt.alternate = null, jt.alternate = null, jt.flags |= 2), jt.tag = 1, SK(dt) ? (tt = !0, sK(jt)) : tt = !1, rW(jt, bt), sW(jt, dt, qt), eW(jt, dt, qt, bt), aa( … [truncated]
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L8196-L8198` → after: `L8196-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8196-L8198) · [Before (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8196-L8198)

```diff
-         }, , , , , , , (bb, wb, Mb) => {
-           bb.exports = Mb(101)
-         }, , , , , , (bb, wb) => {
+         }, , (tt, jt, bt) => {
+           tt.exports = bt(70)
+         }, , (tt, jt) => {
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L8275` → after: `L8275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8275) · [Before (L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8275)

```diff
-             bb: for (;;) {
+             tt: for (;;) {
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L8293` → after: `L8293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8293) · [Before (L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8293)

```diff
-                 bb: for (var eb = 0, Hb = bb.length; eb < Hb;) {
+                 tt: for (var dt = 0, qt = tt.length; dt < qt;) {
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L8312` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8312) · [Before (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8312)

```diff
-             return 0 !== Mb ? Mb : bb.id - wb.id
+             return 0 !== bt ? bt : tt.id - jt.id
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L8352` → after: `L8352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8352) · [Before (L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8352)

```diff
-                   Mb = wb.unstable_now(), "function" === typeof gb ? cb.callback = gb : cb === xb(rb) && jb(rb), Wb(Mb)
+                   bt = jt.unstable_now(), "function" === typeof Dt ? Ht.callback = Dt : Ht === Yt(Ot) && Nt(Ot), Ut(bt)
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L8412` → after: `L8412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8412) · [Before (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8412)

```diff
-             switch ("object" === typeof Vb && null !== Vb ? Vb = "number" === typeof(Vb = Vb.delay) && 0 < Vb ? gb + Vb : gb : Vb = gb, bb) {
+             switch ("object" === typeof Wt && null !== Wt ? Wt = "number" === typeof(Wt = Wt.delay) && 0 < Wt ? Dt + Wt : Dt : Wt = Dt, tt) {
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L8448` → after: `L8448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8448) · [Before (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8448)

```diff
-         }, , , , , , , , , (bb, wb, Mb) => {
+         }, , , , , (tt, jt, bt) => {
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L8489-L8491` → after: `L8489-L8491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8489-L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8489-L8491) · [Before (L8489-L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8489-L8491)

```diff
-           var eb = Mb(211),
-             Hb = Mb(225),
-             pb = Mb(116),
+           var dt = bt(171),
+             qt = bt(182),
+             Kt = bt(81),
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L8493-L8496` → after: `L8493-L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8493-L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8493-L8498) · [Before (L8493-L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8493-L8496)

```diff
-             gb = Mb(122),
-             lb = Mb(126),
-             Lb = Mb(135),
-             Ib = Mb(43),
+             Dt = bt(87),
+             Qt = bt(92),
+             Ct = bt(100),
+             Jt = bt(27),
+             Vt = bt(111),
+             pt = bt(151),
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L8498-L8501` → after: `L8500-L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8500-L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8500-L8501) · [Before (L8498-L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8498-L8501)

```diff
-             Ub = Mb(198),
-             tb = Mb(200),
-             Cb = Mb(153);
-           Ob.subsiteUsed && !Ob.subsiteUsedData[Ob.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${Ob.subsiteUsed} but it is not enabled`);
+             Tt = bt(108);
+           Vt.subsiteUsed && !Vt.subsiteUsedData[Vt.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${Vt.subsiteUsed} but it is not enabled`);
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L8509` → after: `L8509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8509) · [Before (L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8509)

```diff
-             return [`Browser: ${sb()}`, `Version: ${mb()}`, `Platform: ${navigator.platform}`, `Platform Type: ${rb()}`, `Input Type: ${(0,lb.e)()}`].join(bb)
+             return [`Browser: ${it()}`, `Version: ${Rt()}`, `Platform: ${navigator.platform}`, `Platform Type: ${Ot()}`, `Input Type: ${(0,Qt.b)()}`].join(tt)
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L8537` → after: `L8537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8537) · [Before (L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8537)

```diff
-             return Fb().getPlatformType() || ("touchOnly" === (0, lb.e)() ? "tablet" : "desktop")
+             return ot().getPlatformType() || ("touchOnly" === (0, Qt.b)() ? "tablet" : "desktop")
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L8556` → after: `L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8556) · [Before (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8556)

```diff
-             return "macos" === bb && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== bb || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, lb.e)() ? eb.C.includes(bb) ? bb : "other" : "android"
+             return "macos" === tt && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== tt || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, Qt.b)() ? dt.B.includes(tt) ? tt : "other" : "android"
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L8569` → after: `L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8569) · [Before (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8569)

```diff
-             return eb.M.includes(bb) ? bb : "other"
+             return dt.K.includes(tt) ? tt : "other"
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L8574` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8574) · [Before (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8574)

```diff
-             return !Jb() && ("mobile" === bb || "tablet" === bb || "touchOnly" === (0, lb.e)() || gb.currentUrl.hasSearchParam("mobile"))
+             return !Gt() && ("mobile" === tt || "tablet" === tt || "touchOnly" === (0, Qt.b)() || Dt.currentUrl.hasSearchParam("mobile"))
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L8586` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8586) · [Before (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8586)

```diff
-             return (0, eb.x)(Ob.siteUsed)
+             return (0, dt.s)(Vt.siteUsed)
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L8590` → after: `L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8590) · [Before (L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8590)

```diff
-             return Yb() || "mouseOnly" !== (0, lb.e)() || navigator.maxTouchPoints > 0
+             return ct() || "mouseOnly" !== (0, Qt.b)() || navigator.maxTouchPoints > 0
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L8663-L8664` → after: `L8663-L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8663-L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8663-L8664) · [Before (L8663-L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8663-L8664)

```diff
-               const bb = (0, Cb.u)();
-               return void 0 === bb ? "not_probed" : (0, tb.c)(bb)
+               const tt = (0, Tt.s)();
+               return void 0 === tt ? "not_probed" : (0, It.b)(tt)
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L8666` → after: `L8666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8666) · [Before (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8666)

```diff
-             return kb ??= (0, tb.c)((0, Cb.z)()), kb
+             return tj ??= (0, It.b)((0, Tt.v)()), tj
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L8695` → after: `L8695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8695) · [Before (L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8695)

```diff
-             const eb = null !== (bb = null !== (wb = ab) && void 0 !== wb ? wb : null === (Mb = (0, Cb.z)()) || void 0 === Mb ? void 0 : Mb.vendor) && void 0 !== bb ? bb : null;
+             const dt = null !== (tt = null !== (jt = Xt) && void 0 !== jt ? jt : null === (bt = (0, Tt.v)()) || void 0 === bt ? void 0 : bt.vendor) && void 0 !== tt ? tt : null;
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L8702` → after: `L8702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8702) · [Before (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8702)

```diff
-               const eb = null !== (bb = null !== (wb = ab) && void 0 !== wb ? wb : null === (Mb = (0, Cb.u)()) || void 0 === Mb ? void 0 : Mb.vendor) && void 0 !== bb ? bb : null;
+               const dt = null !== (tt = null !== (jt = Xt) && void 0 !== jt ? jt : null === (bt = (0, Tt.s)()) || void 0 === bt ? void 0 : bt.vendor) && void 0 !== tt ? tt : null;
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L8733` → after: `L8733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8733) · [Before (L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8733)

```diff
-               const wb = await (0, Lb.x)(bb);
+               const jt = await (0, Ct.B)(tt);
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L8738` → after: `L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8738) · [Before (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8738)

```diff
-               return Ib.i.setItem(Lb.G, (0, Lb.g)(Mb)), Ib.i.setItem(Lb.C, (0, Lb.p)(Mb)), "usable"
+               return Jt.f.setItem(Ct.N, (0, Ct.f)(bt)), Jt.f.setItem(Ct.K, (0, Ct.o)(bt)), "usable"
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L8752` → after: `L8752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8752) · [Before (L8752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8752)

```diff
-                     for (let eb, Hb, pb = 0, Vb = 0; Hb = bb.charAt(Vb++); ~Hb && (eb = pb % 4 ? 64 * eb + Hb : Hb, pb++ % 4) ? wb += String.fromCharCode(255 & eb >> (-2 * pb & 6)) : 0) Hb = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Hb);
+                     for (let dt, qt, Kt = 0, Wt = 0; qt = tt.charAt(Wt++); ~qt && (dt = Kt % 4 ? 64 * dt + qt : qt, Kt++ % 4) ? jt += String.fromCharCode(255 & dt >> (-2 * Kt & 6)) : 0) qt = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(qt);
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L8759` → after: `L8759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8759) · [Before (L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8759)

```diff
-                 return Vb ? Hb = Vb : (Hb = tw.kGdYVv(Hb), bb[pb] = Hb), Hb
+                 return Wt ? qt = Wt : (qt = Ij.kGdYVv(qt), tt[Kt] = qt), qt
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L8780` → after: `L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8780) · [Before (L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8780)

```diff
-                 bb = null !== (wb = bb) && void 0 !== wb ? wb : "";
+                 tt = null !== (jt = tt) && void 0 !== jt ? jt : "";
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L8784` → after: `L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8784) · [Before (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8784)

```diff
-                   Mb += (null !== (eb = bb[Hb]) && void 0 !== eb ? eb : Hb.toString()).charCodeAt(0).toString(32)
+                   bt += (null !== (dt = tt[qt]) && void 0 !== dt ? dt : qt.toString()).charCodeAt(0).toString(32)
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L8788` → after: `L8788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L8788) · [Before (L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L8788)

```diff
-               Fw = Mb(270).shouldUseUkPrivacyPolicy;
+               oj = bt(221).shouldUseUkPrivacyPolicy;
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L9073` → after: `L9073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L9073) · [Before (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L9073)

```diff
-               var eb, Hb = (eb = Mb(91)) && eb.__esModule ? eb : {
+               var dt, qt = (dt = bt(91)) && dt.__esModule ? dt : {
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L9125` → after: `L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L9125) · [Before (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L9125)

```diff
-                 return bb && bb.__esModule ? bb : {
+                 return tt && tt.__esModule ? tt : {
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L9191` → after: `L9191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L9191) · [Before (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L9191)

```diff
-                 }, wb.DC = function() {
+                 }, jt.HI = function() {
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L9194` → after: `L9194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L9194) · [Before (L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L9194)

```diff
-                   return bb ? String(this.DC().name).toLowerCase() || "" : this.DC().name || ""
+                   return tt ? String(this.HI().name).toLowerCase() || "" : this.HI().name || ""
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L9274` → after: `L9274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L9274) · [Before (L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L9274)

```diff
-               var eb, Hb = (eb = Mb(17)) && eb.__esModule ? eb : {
+               var dt, qt = (dt = bt(17)) && dt.__esModule ? dt : {
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L9674` → after: `L9674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L9674) · [Before (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L9674)

```diff
-               var eb, Hb = (eb = Mb(17)) && eb.__esModule ? eb : {
+               var dt, qt = (dt = bt(17)) && dt.__esModule ? dt : {
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L9815` → after: `L9815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L9815) · [Before (L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L9815)

```diff
-               var eb, Hb = (eb = Mb(17)) && eb.__esModule ? eb : {
+               var dt, qt = (dt = bt(17)) && dt.__esModule ? dt : {
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L10015` → after: `L10015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10015) · [Before (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10015)

```diff
-               var eb, Hb = (eb = Mb(17)) && eb.__esModule ? eb : {
+               var dt, qt = (dt = bt(17)) && dt.__esModule ? dt : {
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L10125` → after: `L10125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10125) · [Before (L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10125)

```diff
-                 gb = Hb.pathname + (Vb ? `?${Vb}` : "") + Hb.hash;
+                 Dt = qt.pathname + (Wt ? `?${Wt}` : "") + qt.hash;
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L10142` → after: `L10142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10142) · [Before (L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10142)

```diff
-                     for (let eb, Hb, pb = 0, Vb = 0; Hb = bb.charAt(Vb++); ~Hb && (eb = pb % 4 ? 64 * eb + Hb : Hb, pb++ % 4) ? wb += String.fromCharCode(255 & eb >> (-2 * pb & 6)) : 0) Hb = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Hb);
+                     for (let dt, qt, Kt = 0, Wt = 0; qt = tt.charAt(Wt++); ~qt && (dt = Kt % 4 ? 64 * dt + qt : qt, Kt++ % 4) ? jt += String.fromCharCode(255 & dt >> (-2 * Kt & 6)) : 0) qt = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(qt);
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L10149` → after: `L10149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10149) · [Before (L10149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10149)

```diff
-                 return gb ? Hb = gb : (Hb = pb.TgIWQA(Hb), bb[Vb] = Hb), Hb
+                 return Dt ? qt = Dt : (qt = Kt.TgIWQA(qt), tt[Wt] = qt), qt
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L10161` → after: `L10161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10161) · [Before (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10161)

```diff
-                 "string" === typeof(null === (wb = bb.data) || void 0 === wb ? void 0 : wb.type) && "updateSearchParam" === (null === (Mb = bb.data) || void 0 === Mb ? void 0 : Mb.type) && (console.log(`Adding search param ${bb.data.name} with value ${bb.data.value}`), Hb.setSear … [truncated]
+                 "string" === typeof(null === (jt = tt.data) || void 0 === jt ? void 0 : jt.type) && "updateSearchParam" === (null === (bt = tt.data) || void 0 === bt ? void 0 : bt.type) && (console.log(`Adding search param ${tt.data.name} with value ${tt.data.value}`), qt.setSear … [truncated]
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L10188` → after: `L10188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10188) · [Before (L10188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10188)

```diff
-         }, , , , (bb, wb, Mb) => {
+         }, , , , , (tt, jt, bt) => {
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L10190` → after: `L10190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10190) · [Before (L10190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10190)

```diff
-             e: () => Eb
+             b: () => nt
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L10220` → after: `L10220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10220) · [Before (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10220)

```diff
-         }, , , , , , , , , (bb, wb, Mb) => {
+         }, , , , , , , , (tt, jt, bt) => {
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L10222-L10227` → after: `L10222-L10230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10222-L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10222-L10230) · [Before (L10222-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10222-L10227)

```diff
-             B: () => Eb,
-             C: () => Cb,
-             G: () => Ub,
-             J: () => sb,
-             L: () => Fb,
-             c: () => mb,
+             B: () => Kt.p,
+             E: () => rt,
+             I: () => nt,
+             K: () => Tt,
+             N: () => pt,
+             P: () => it,
+             Q: () => ot,
+             d: () => Rt,
+             f: () => Wt,
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L10230-L10232` → after: `L10234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10234) · [Before (L10230-L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10230-L10232)

```diff
-             m: () => Lb,
-             n: () => Ob,
-             p: () => gb,
+             o: () => Dt,
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L10234-L10237` → after: `L10236-L10237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10236-L10237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10236-L10237) · [Before (L10234-L10237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10234-L10237)

```diff
-             u: () => tb,
-             w: () => pb.i,
-             x: () => pb.k,
-             z: () => Bb
+             w: () => It,
+             z: () => Kt.n
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L10239` → after: `L10239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10239) · [Before (L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10239)

```diff
-           var eb = Mb(116),
+           var dt = bt(81),
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L10241` → after: `L10241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10241) · [Before (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10241)

```diff
-             pb = Mb(144);
+             Kt = bt(106);
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L10257` → after: `L10257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10257) · [Before (L10257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10257)

```diff
-             let eb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (wb = null === (Mb = globalThis.navigator) || void 0 === Mb ? void 0 : Mb.userAgent) && void 0 !== wb ? wb : "";
+             let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (jt = null === (bt = globalThis.navigator) || void 0 === bt ? void 0 : bt.userAgent) && void 0 !== jt ? jt : "";
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L10263` → after: `L10263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10263) · [Before (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10263)

```diff
-             let eb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (wb = null === (Mb = globalThis.navigator) || void 0 === Mb ? void 0 : Mb.userAgent) && void 0 !== wb ? wb : "";
+             let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (jt = null === (bt = globalThis.navigator) || void 0 === bt ? void 0 : bt.userAgent) && void 0 !== jt ? jt : "";
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L10273` → after: `L10273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10273) · [Before (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10273)

```diff
-             let eb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (wb = null === (Mb = globalThis.navigator) || void 0 === Mb ? void 0 : Mb.userAgent) && void 0 !== wb ? wb : "";
+             let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (jt = null === (bt = globalThis.navigator) || void 0 === bt ? void 0 : bt.userAgent) && void 0 !== jt ? jt : "";
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L10284` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10284) · [Before (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10284)

```diff
-         }, , , , , , , , , (bb, wb, Mb) => {
+         }, , , , , , (tt, jt, bt) => {
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L10286-L10290` → after: `L10286-L10290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10286-L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10286-L10290) · [Before (L10286-L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10286-L10290)

```diff
-             d: () => Vb,
-             f: () => pb,
-             h: () => gb,
-             i: () => Lb,
-             k: () => Hb
+             e: () => Wt,
+             g: () => Kt,
+             j: () => Dt,
+             n: () => Ct,
+             p: () => qt
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L10292` → after: `L10292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10292) · [Before (L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10292)

```diff
-           var eb = Mb(153);
+           var dt = bt(108);
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L10320` → after: `L10320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10320) · [Before (L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10320)

```diff
-               (0, eb.F)(bb, wb, Ib)
+               (0, dt.A)(tt, jt, Jt)
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L10334-L10335` → after: `L10334-L10335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10334-L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10334-L10335) · [Before (L10334-L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10334-L10335)

```diff
-               vendor: null !== (wb = null === (Mb = bb.info) || void 0 === Mb ? void 0 : Mb.vendor) && void 0 !== wb ? wb : "",
-               architecture: null !== (eb = null === (Hb = bb.info) || void 0 === Hb ? void 0 : Hb.architecture) && void 0 !== eb ? eb : ""
+               vendor: null !== (jt = null === (bt = tt.info) || void 0 === bt ? void 0 : bt.vendor) && void 0 !== jt ? jt : "",
+               architecture: null !== (dt = null === (qt = tt.info) || void 0 === qt ? void 0 : qt.architecture) && void 0 !== dt ? dt : ""
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L10341` → after: `L10341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10341) · [Before (L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10341)

```diff
-             return /swiftshader/i.test(`${null!==(wb=null===(Mb=bb.info)||void 0===Mb?void 0:Mb.vendor)&&void 0!==wb?wb:""} ${null!==(eb=null===(Hb=bb.info)||void 0===Hb?void 0:Hb.architecture)&&void 0!==eb?eb:""}`)
+             return /swiftshader/i.test(`${null!==(jt=null===(bt=tt.info)||void 0===bt?void 0:bt.vendor)&&void 0!==jt?jt:""} ${null!==(dt=null===(qt=tt.info)||void 0===qt?void 0:qt.architecture)&&void 0!==dt?dt:""}`)
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L10346` → after: `L10346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10346) · [Before (L10346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10346)

```diff
-             return null !== (wb = null !== (Mb = null === (eb = bb.info) || void 0 === eb ? void 0 : eb.isFallbackAdapter) && void 0 !== Mb ? Mb : bb.isFallbackAdapter) && void 0 !== wb && wb
+             return null !== (jt = null !== (bt = null === (dt = tt.info) || void 0 === dt ? void 0 : dt.isFallbackAdapter) && void 0 !== bt ? bt : tt.isFallbackAdapter) && void 0 !== jt && jt
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L10352` → after: `L10352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10352) · [Before (L10352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10352)

```diff
-         }, , , , , , , , , (bb, wb, Mb) => {
+         }, , (tt, jt, bt) => {
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L10359-L10361` → after: `L10359-L10361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10359-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10359-L10361) · [Before (L10359-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10359-L10361)

```diff
-             h: () => zb,
-             k: () => hb,
-             n: () => sb,
+             j: () => zt,
+             l: () => it,
+             p: () => Ct,
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L10363` → after: `L10363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10363) · [Before (L10363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10363)

```diff
-             r: () => Ob,
+             s: () => Jt,
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L10365-L10366` → after: `L10365-L10366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10365-L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10365-L10366) · [Before (L10365-L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10365-L10366)

```diff
-             x: () => mb,
-             z: () => lb
+             v: () => Qt,
+             w: () => Bt
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L10390` → after: `L10390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10390) · [Before (L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10390)

```diff
-                     vendor: null !== (Mb = bb.getParameter(null !== (eb = null === lb || void 0 === lb ? void 0 : lb.UNMASKED_VENDOR_WEBGL) && void 0 !== eb ? eb : bb.VENDOR)) && void 0 !== Mb ? Mb : "",
+                     vendor: null !== (bt = tt.getParameter(null !== (dt = null === Qt || void 0 === Qt ? void 0 : Qt.UNMASKED_VENDOR_WEBGL) && void 0 !== dt ? dt : tt.VENDOR)) && void 0 !== bt ? bt : "",
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L10417` → after: `L10417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10417) · [Before (L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10417)

```diff
-             return Hb ? eb : void 0
+             return qt ? dt : void 0
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L10444` → after: `L10444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10444) · [Before (L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10444)

```diff
-             return Hb && null !== (bb = eb) && void 0 !== bb && bb.renderer ? eb : Ub
+             return qt && null !== (tt = dt) && void 0 !== tt && tt.renderer ? dt : pt
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L10461` → after: `L10461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10461) · [Before (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10461)

```diff
-             Eb ??= null !== (wb = null === (Mb = bb.getSupportedExtensions()) || void 0 === Mb ? void 0 : Mb.includes("KHR_parallel_shader_compile")) && void 0 !== wb ? wb : null
+             nt ??= null !== (jt = null === (bt = tt.getSupportedExtensions()) || void 0 === bt ? void 0 : bt.includes("KHR_parallel_shader_compile")) && void 0 !== jt ? jt : null
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L10481` → after: `L10481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10481) · [Before (L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10481)

```diff
-         }, , , , , , , (bb, wb, Mb) => {
+         }, , , (tt, jt, bt) => {
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L10498-L10501` → after: `L10498-L10501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10498-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10498-L10501) · [Before (L10498-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10498-L10501)

```diff
-           var eb = Mb(192),
-             Hb = Mb(43),
-             pb = Mb(122),
-             Vb = Mb(167);
+           var dt = bt(142),
+             qt = bt(27),
+             Kt = bt(87),
+             Wt = bt(113);
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L10682-L10683` → after: `L10682-L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10682-L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10682-L10683) · [Before (L10682-L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10682-L10683)

```diff
-             Ub = eb.J.filter((bb => Ib[bb].enabled)),
-             tb = eb.P.filter((bb => Ob[bb].enabled)),
+             pt = dt.R.filter((tt => Jt[tt].enabled)),
+             It = dt.Y.filter((tt => Vt[tt].enabled)),
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L10689` → after: `L10689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10689) · [Before (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10689)

```diff
-             return eb.l.includes(bb) && Ib[bb].enabled
+             return dt.n.includes(tt) && Jt[tt].enabled
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L10707` → after: `L10707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10707) · [Before (L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10707)

```diff
-               if (Bb(lb)) return console.info(`Site used is ${lb}, kept from this tab's entry URL`), lb;
+               if (rt(Qt)) return console.info(`Site used is ${Qt}, kept from this tab's entry URL`), Qt;
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L10713` → after: `L10713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10713) · [Before (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10713)

```diff
-               return gb().includes("discord") && !gb().includes("/auth-callback/discord") && (bb = "discord"), (gb().includes("coolmathgames") || pb.currentUrl.hasSearchParam("coolmath")) && (bb = "coolmathgames"), gb().includes("gx.games") && (bb = "gxGames"), console.info(`Site … [truncated]
+               return Dt().includes("discord") && !Dt().includes("/auth-callback/discord") && (tt = "discord"), (Dt().includes("coolmathgames") || Kt.currentUrl.hasSearchParam("coolmath")) && (tt = "coolmathgames"), Dt().includes("gx.games") && (tt = "gxGames"), console.info(`Site … [truncated]
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L10749` → after: `L10749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10749) · [Before (L10749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10749)

```diff
-         }, , , , , , , (bb, wb, Mb) => {
+         }, , (tt, jt, bt) => {
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L10752` → after: `L10752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10752) · [Before (L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10752)

```diff
-             g: () => gb
+             h: () => Dt
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L10754-L10755` → after: `L10754-L10755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10754-L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10754-L10755) · [Before (L10754-L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10754-L10755)

```diff
-           var eb = Mb(176),
-             Hb = Mb(178);
+           var dt = bt(122),
+             qt = bt(129);
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L10769-L10771` → after: `L10769-L10771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10769-L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10769-L10771) · [Before (L10769-L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10769-L10771)

```diff
-                 if ("object" !== typeof wb || null === wb || !Object.prototype.hasOwnProperty.call(wb, Hb.b)) return null;
-                 const Mb = Hb.j.safeParse(wb[Hb.b]);
-                 return Mb.success ? Mb.data : (console.warn(`App bridge: the app's injected hello is invalid: ${eb.N(Mb.error)}`), null)
+                 if ("object" !== typeof jt || null === jt || !Object.prototype.hasOwnProperty.call(jt, qt.c)) return null;
+                 const bt = qt.e.safeParse(jt[qt.c]);
+                 return bt.success ? bt.data : (console.warn(`App bridge: the app's injected hello is invalid: ${dt.X(bt.error)}`), null)
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L10786-L10792` → after: `L10786-L10789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10786-L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10786-L10789) · [Before (L10786-L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10786-L10792)

```diff
-             b: () => EM,
-             d: () => dw,
-             f: () => Qw,
-             i: () => BM,
-             j: () => wM,
-             l: () => pM,
-             o: () => ow,
+             e: () => Tb,
+             h: () => Fj,
+             k: () => Zj,
+             n: () => ob,
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L10795-L10799` → after: `L10792-L10795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10792-L10795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10792-L10795) · [Before (L10795-L10799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10795-L10799)

```diff
-             v: () => Zw,
-             y: () => tM,
-             C: () => Nw,
-             E: () => nw,
-             G: () => OM,
+             u: () => fj,
+             x: () => Db,
+             B: () => Hj,
+             F: () => cj,
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L10802` → after: `L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10798) · [Before (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10802)

```diff
-             Q: () => eM,
+             P: () => Lj,
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L10804-L10806` → after: `L10800-L10801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10800-L10801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10800-L10801) · [Before (L10804-L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10804-L10806)

```diff
-             V: () => fw,
-             Y: () => yw,
-             _: () => Jw,
+             U: () => ib,
+             X: () => et,
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L10808-L10809` → after: `L10803-L10809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10803-L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10803-L10809) · [Before (L10808-L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10808-L10809)

```diff
-             ab: () => kw,
-             cb: () => qw
+             cb: () => zb,
+             gb: () => sj,
+             ib: () => kj,
+             kb: () => Uj,
+             lb: () => Qb,
+             ob: () => Aj,
+             sb: () => uj
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L10838` → after: `L10838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10838) · [Before (L10838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10838)

```diff
-               const Hb = Mb?.Parent ? new pb : this;
+               const qt = bt?.Parent ? new Kt : this;
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L10861` → after: `L10861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L10861) · [Before (L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L10861)

```diff
-               super(`Encountered unidirectional transform during encode: ${bb}`), this.name = "ZodEncodeError"
+               super(`Encountered unidirectional transform during encode: ${tt}`), this.name = "ZodEncodeError"
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L11009` → after: `L11009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11009) · [Before (L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11009)

```diff
-             return "string" === typeof bb ? bb : bb?.message
+             return "string" === typeof tt ? tt : tt?.message
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L11047` → after: `L11047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11047) · [Before (L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11047)

```diff
-             for (const eb of Mb) "number" === typeof eb ? wb.push(`[${eb}]`) : "symbol" === typeof eb ? wb.push(`[${JSON.stringify(String(eb))}]`) : /[^\w$]/.test(eb) ? wb.push(`[${JSON.stringify(eb)}]`) : (wb.length && wb.push("."), wb.push(eb));
+             for (const dt of bt) "number" === typeof dt ? jt.push(`[${dt}]`) : "symbol" === typeof dt ? jt.push(`[${JSON.stringify(String(dt))}]`) : /[^\w$]/.test(dt) ? jt.push(`[${JSON.stringify(dt)}]`) : (jt.length && jt.push("."), jt.push(dt));
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L11054` → after: `L11054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11054) · [Before (L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11054)

```diff
-             for (const eb of Mb) wb.push(`\u2716 ${eb.message}`), eb.path?.length && wb.push(`  \u2192 at ${fb(eb.path)}`);
+             for (const dt of bt) jt.push(`\u2716 ${dt.message}`), dt.path?.length && jt.push(`  \u2192 at ${mt(dt.path)}`);
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L11299` → after: `L11299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11299) · [Before (L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11299)

```diff
-               Tb.init(bb, wb), bb._zod.pattern = [...bb?._zod.bag?.patterns ?? []].pop() ?? (Mb = bb._zod.bag, new RegExp(`^${Mb?`[\\s\\S]{${Mb?.minimum??0},${Mb?.maximum??""}}`:"[\\s\\S]*"}$`)), bb._zod.parse = (Mb, eb) => {
+               At.init(tt, jt), tt._zod.pattern = [...tt?._zod.bag?.patterns ?? []].pop() ?? (bt = tt._zod.bag, new RegExp(`^${bt?`[\\s\\S]{${bt?.minimum??0},${bt?.maximum??""}}`:"[\\s\\S]*"}$`)), tt._zod.parse = (bt, dt) => {
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L11393` → after: `L11393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11393) · [Before (L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11393)

```diff
-               if (!bb.shape?.[Hb]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${Hb}": expected a Zod schema`);
+               if (!tt.shape?.[qt]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${qt}": expected a Zod schema`);
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L11504` → after: `L11504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11504) · [Before (L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11504)

```diff
-                 return new RegExp(`^(${bb.map((bb=>Ub(bb.source))).join("|")})$`)
+                 return new RegExp(`^(${tt.map((tt=>pt(tt.source))).join("|")})$`)
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L11534` → after: `L11534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11534) · [Before (L11534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11534)

```diff
-                 if (!eb || 0 === Object.keys(eb).length) throw new Error(`Invalid discriminated union option at index "${wb.options.indexOf(Mb)}"`);
+                 if (!dt || 0 === Object.keys(dt).length) throw new Error(`Invalid discriminated union option at index "${jt.options.indexOf(bt)}"`);
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L11547` → after: `L11547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11547) · [Before (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11547)

```diff
-                 if (!bb || 0 === bb.size) throw new Error(`Invalid discriminated union option at index "${wb.options.indexOf(eb)}"`);
+                 if (!tt || 0 === tt.size) throw new Error(`Invalid discriminated union option at index "${jt.options.indexOf(dt)}"`);
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L11549` → after: `L11549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11549) · [Before (L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11549)

```diff
-                   if (Mb.has(wb)) throw new Error(`Duplicate discriminator value "${String(wb)}"`);
+                   if (bt.has(jt)) throw new Error(`Duplicate discriminator value "${String(jt)}"`);
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L11651` → after: `L11651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11651) · [Before (L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11651)

```diff
-               bb._zod.values = eb, bb._zod.pattern = new RegExp(`^(${Mb.filter((bb=>hb.has(typeof bb))).map((bb=>"string"===typeof bb?zb(bb):bb.toString())).join("|")})$`), bb._zod.parse = (wb, Hb) => {
+               tt._zod.values = dt, tt._zod.pattern = new RegExp(`^(${bt.filter((tt=>zt.has(typeof tt))).map((tt=>"string"===typeof tt?lt(tt):tt.toString())).join("|")})$`), tt._zod.parse = (jt, qt) => {
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L11664` → after: `L11664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11664) · [Before (L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11664)

```diff
-               bb._zod.values = Mb, bb._zod.pattern = new RegExp(`^(${wb.values.map((bb=>"string"===typeof bb?zb(bb):bb?zb(bb.toString()):String(bb))).join("|")})$`), bb._zod.parse = (eb, Hb) => {
+               tt._zod.values = bt, tt._zod.pattern = new RegExp(`^(${jt.values.map((tt=>"string"===typeof tt?lt(tt):tt?lt(tt.toString()):String(tt))).join("|")})$`), tt._zod.parse = (dt, qt) => {
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L11679` → after: `L11679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11679) · [Before (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11679)

```diff
-                   return (Vb instanceof Promise ? Vb : Promise.resolve(Vb)).then((bb => (Mb.value = bb, Mb)))
+                   return (Wt instanceof Promise ? Wt : Promise.resolve(Wt)).then((tt => (bt.value = tt, bt)))
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L11695` → after: `L11695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11695) · [Before (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11695)

```diff
-                 return bb ? new RegExp(`^(${Ub(bb.source)})?$`) : void 0
+                 return tt ? new RegExp(`^(${pt(tt.source)})?$`) : void 0
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L11701` → after: `L11701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11701) · [Before (L11701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11701)

```diff
-                 return void 0 === bb.value ? bb : wb.innerType._zod.run(bb, Mb)
+                 return void 0 === tt.value ? tt : jt.innerType._zod.run(tt, bt)
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L11707-L11708` → after: `L11707-L11708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11707-L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11707-L11708) · [Before (L11707-L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11707-L11708)

```diff
-                 return bb ? new RegExp(`^(${Ub(bb.source)}|null)$`) : void 0
-               })), Cb(bb._zod, "values", (() => wb.innerType._zod.values ? new Set([...wb.innerType._zod.values, null]) : void 0)), bb._zod.parse = (bb, Mb) => null === bb.value ? bb : wb.innerType._zod.run(bb, Mb)
+                 return tt ? new RegExp(`^(${pt(tt.source)}|null)$`) : void 0
+               })), Tt(tt._zod, "values", (() => jt.innerType._zod.values ? new Set([...jt.innerType._zod.values, null]) : void 0)), tt._zod.parse = (tt, bt) => null === tt.value ? tt : jt.innerType._zod.run(tt, bt)
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L11761` → after: `L11761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11761) · [Before (L11761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11761)

```diff
-                 Hb = wb.kI(eb);
+                 qt = jt.qJ(dt);
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L11818` → after: `L11818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L11818) · [Before (L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L11818)

```diff
-                 return Object.keys(eb).length ? eb : void 0
+                 return Object.keys(dt).length ? dt : void 0
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L12044` → after: `L12044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12044) · [Before (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12044)

```diff
-               values: Array.isArray(bb) ? bb : [bb],
+               values: Array.isArray(tt) ? tt : [tt],
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L12102` → after: `L12102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12102) · [Before (L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12102)

```diff
-               catchValue: "function" === typeof wb ? wb : () => wb
+               catchValue: "function" === typeof jt ? jt : () => jt
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L12125` → after: `L12125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12125) · [Before (L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12125)

```diff
-                 kI: wb,
+                 qJ: jt,
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L12130` → after: `L12130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12130) · [Before (L12130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12130)

```diff
-         }, , (bb, wb, Mb) => {
+         }, , , , , , , (tt, jt, bt) => {
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L12132-L12136` → after: `L12132-L12136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12132-L12136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12132-L12136) · [Before (L12132-L12136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12132-L12136)

```diff
-             b: () => Lb,
-             f: () => gb,
-             j: () => Vb,
-             l: () => Ib,
-             p: () => lb
+             c: () => Ct,
+             d: () => Dt,
+             e: () => Wt,
+             i: () => Jt,
+             m: () => Qt
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L12138-L12144` → after: `L12138-L12144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12138-L12144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12138-L12144) · [Before (L12138-L12144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12138-L12144)

```diff
-           var eb = Mb(176),
-             Hb = Mb(185);
-           const pb = eb.E({
-               safeArea: Hb.k,
-               notificationCanAsk: eb.f(),
-               pushToken: eb.y(eb._()),
-               privacyOptionsRequired: eb.y(eb.f())
+           var dt = bt(122),
+             qt = bt(134);
+           const Kt = dt.P({
+               safeArea: qt.j,
+               notificationCanAsk: dt.k(),
+               pushToken: dt.J(dt.kb()),
+               privacyOptionsRequired: dt.J(dt.k())
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L12146-L12151` → after: `L12146-L12151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12146-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12146-L12151) · [Before (L12146-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12146-L12151)

```diff
-             Vb = eb.E({
-               protocol: eb.C(),
-               platform: eb.l(["ios", "android"]),
-               appVersion: eb._(),
-               build: eb._(),
-               capabilities: eb.Q(eb._(), eb.C())
+             Wt = dt.P({
+               protocol: dt.N(),
+               platform: dt.s(["ios", "android"]),
+               appVersion: dt.kb(),
+               build: dt.kb(),
+               capabilities: dt.$(dt.kb(), dt.N())
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L12153` → after: `L12153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12153) · [Before (L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12153)

```diff
-             gb = eb.o(Vb, {
+             Dt = dt.u(Wt, {
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L12156-L12158` → after: `L12156-L12158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12156-L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12156-L12158) · [Before (L12156-L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12156-L12158)

```diff
-             lb = eb.E({
-               protocols: eb.d(eb.C()),
-               webVersion: eb._()
+             Qt = dt.P({
+               protocols: dt.h(dt.N()),
+               webVersion: dt.kb()
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L12166` → after: `L12166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12166) · [Before (L12166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12166)

```diff
-         }, , , , , , , (bb, wb, Mb) => {
+         }, , , , , (tt, jt, bt) => {
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L12169-L12170` → after: `L12169-L12170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12169-L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12169-L12170) · [Before (L12169-L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12169-L12170)

```diff
-             g: () => pb,
-             k: () => Hb
+             h: () => Kt,
+             j: () => qt
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L12172-L12177` → after: `L12172-L12177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12172-L12177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12172-L12177) · [Before (L12172-L12177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12172-L12177)

```diff
-           var eb = Mb(176);
-           const Hb = eb.E({
-               top: eb.C(),
-               right: eb.C(),
-               bottom: eb.C(),
-               left: eb.C()
+           var dt = bt(122);
+           const qt = dt.P({
+               top: dt.N(),
+               right: dt.N(),
+               bottom: dt.N(),
+               left: dt.N()
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L12180-L12181` → after: `L12180-L12181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12180-L12181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12180-L12181) · [Before (L12180-L12181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12180-L12181)

```diff
-               setOrientation: eb.E({
-                 orientation: eb.l(["portrait", "landscape", "default"])
+               setOrientation: dt.P({
+                 orientation: dt.s(["portrait", "landscape", "default"])
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L12187` → after: `L12187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12187) · [Before (L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12187)

```diff
-         }, , , , , , , (bb, wb, Mb) => {
+         }, , , , , , , , (tt, jt, bt) => {
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L12203` → after: `L12202-L12203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12202-L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12202-L12203) · [Before (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12203)

```diff
-             J: () => Cb,
+             G: () => Vt,
+             K: () => pt,
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L12205-L12208` → after: `L12205-L12209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12205-L12209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12205-L12209) · [Before (L12205-L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12205-L12208)

```diff
-             P: () => Bb,
-             Q: () => mb,
-             b: () => lb,
-             f: () => sb,
+             R: () => Tt,
+             U: () => ot,
+             Y: () => rt,
+             ab: () => Rt,
+             e: () => Qt,
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L12210-L12211` → after: `L12211-L12212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12211-L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12211-L12212) · [Before (L12210-L12211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12210-L12211)

```diff
-             i: () => Lb,
-             l: () => Eb,
+             j: () => It,
+             k: () => Ct,
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L12214-L12215` → after: `L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12215) · [Before (L12214-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12214-L12215)

```diff
-             t: () => eb,
-             w: () => Hb,
+             v: () => Dt,
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L12281` → after: `L12281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12281) · [Before (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12281)

```diff
-         }, , , , , , (bb, wb, Mb) => {
+         }, , , , , , , , , (tt, jt, bt) => {
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L12285-L12288` → after: `L12285-L12288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12285-L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12285-L12288) · [Before (L12285-L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12285-L12288)

```diff
-           var eb = Mb(178),
-             Hb = Mb(167),
-             pb = Mb(43),
-             Vb = Mb(122);
+           var dt = bt(129),
+             qt = bt(113),
+             Kt = bt(27),
+             Wt = bt(87);
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L12296` → after: `L12296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12296) · [Before (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12296)

```diff
-             return null !== bb ? (0, eb.l)(bb, "appCheck") : !!(0, Hb.g)() || "1" === pb.j.getItem(gb) && void 0 !== window.ReactNativeWebView
+             return null !== tt ? (0, dt.i)(tt, "appCheck") : !!(0, qt.h)() || "1" === Kt.j.getItem(Dt) && void 0 !== window.ReactNativeWebView
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L12298` → after: `L12298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12298) · [Before (L12298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12298)

```diff
-         }, , (bb, wb, Mb) => {
+         }, , , , , , , , , (tt, jt, bt) => {
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L12300` → after: `L12300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12300) · [Before (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12300)

```diff
-             c: () => Ob,
+             b: () => Vt,
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L12303-L12306` → after: `L12303-L12306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12303-L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12303-L12306) · [Before (L12303-L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12303-L12306)

```diff
-             j: () => Ub,
-             l: () => Cb,
-             o: () => Eb,
-             r: () => tb
+             k: () => pt,
+             m: () => Tt,
+             n: () => nt,
+             q: () => It
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L12308` → after: `L12308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12308) · [Before (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12308)

```diff
-           var eb = Mb(205);
+           var dt = bt(167);
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L12325` → after: `L12325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12325) · [Before (L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12325)

```diff
-             const wb = `${bb.vendor} ${bb.renderer}`;
+             const jt = `${tt.vendor} ${tt.renderer}`;
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L12330` → after: `L12330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12330) · [Before (L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12330)

```diff
-             return "vm" === bb || eb.i.includes(bb)
+             return "vm" === tt || dt.h.includes(tt)
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L12340-L12341` → after: `L12340-L12341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12340-L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12340-L12341) · [Before (L12340-L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12340-L12341)

```diff
-             (null !== (Mb = bb.antiAliasing) && void 0 !== Mb ? Mb : wb.antiAliasing) && wb.antiAliasing && (Hb.antiAliasing = bb.antiAliasing);
-             const pb = null !== (eb = bb.pixelScale) && void 0 !== eb ? eb : wb.pixelScale;
+             (null !== (bt = tt.antiAliasing) && void 0 !== bt ? bt : jt.antiAliasing) && jt.antiAliasing && (qt.antiAliasing = tt.antiAliasing);
+             const Kt = null !== (dt = tt.pixelScale) && void 0 !== dt ? dt : jt.pixelScale;
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L12348-L12349` → after: `L12348-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12348-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12348-L12349) · [Before (L12348-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12348-L12349)

```diff
-             void 0 !== wb.antiAliasing && bb.antiAliasing === tb.antiAliasing && (eb.antiAliasing = null !== (Hb = wb.antiAliasing) && void 0 !== Hb ? Hb : Mb.antiAliasing);
-             void 0 !== wb.pixelScale && bb.pixelScale === tb.pixelScale && (eb.pixelScale = null !== (pb = wb.pixelScale) && void 0 !== pb ? pb : Mb.pixelScale);
+             void 0 !== jt.antiAliasing && tt.antiAliasing === It.antiAliasing && (dt.antiAliasing = null !== (qt = jt.antiAliasing) && void 0 !== qt ? qt : bt.antiAliasing);
+             void 0 !== jt.pixelScale && tt.pixelScale === It.pixelScale && (dt.pixelScale = null !== (Kt = jt.pixelScale) && void 0 !== Kt ? Kt : bt.pixelScale);
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L12352` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12352) · [Before (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12352)

```diff
-         }, , , , , (bb, wb, Mb) => {
+         }, , , , , , , (tt, jt, bt) => {
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L12354` → after: `L12354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12354) · [Before (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12354)

```diff
-             A: () => tb,
+             B: () => ot,
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L12358-L12360` → after: `L12359-L12360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12359-L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12359-L12360) · [Before (L12358-L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12358-L12360)

```diff
-             O: () => Cb,
-             S: () => Eb,
-             e: () => Ub,
+             c: () => pt,
+             g: () => Vt,
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L12364` → after: `L12363-L12364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12363-L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12363-L12364) · [Before (L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12364)

```diff
-             o: () => Lb,
+             n: () => Ct,
+             r: () => Jt,
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L12367` → after: `L12367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12367) · [Before (L12367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12367)

```diff
-             z: () => gb
+             y: () => It
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L12387` → after: `L12387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12387) · [Before (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12387)

```diff
-         }, , , , , , (bb, wb, Mb) => {
+         }, , , , (tt, jt, bt) => {
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L12393-L12394` → after: `L12394-L12395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12394-L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12394-L12395) · [Before (L12393-L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12393-L12394)

```diff
-             M: () => lb,
-             b: () => Ub,
+             c: () => pt,
+             d: () => qt,
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L12396-L12403` → after: `L12397-L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12397-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12397-L12403) · [Before (L12396-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12396-L12403)

```diff
-             j: () => tb,
-             k: () => Lb,
-             n: () => Cb,
-             q: () => Vb,
-             u: () => Fb,
-             x: () => sb,
-             y: () => Bb,
-             z: () => Ob
+             i: () => Ct,
+             l: () => Tt,
+             o: () => Wt,
+             p: () => ot,
+             s: () => it,
+             w: () => rt,
+             y: () => Vt
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L12405` → after: `L12405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12405) · [Before (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12405)

```diff
-           var eb = Mb(214);
+           var dt = bt(175);
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L12422` → after: `L12422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12422) · [Before (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12422)

```diff
-             return eb.H.some((wb => wb === bb))
+             return dt.B.some((jt => jt === tt))
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L12424` → after: `L12424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12424) · [Before (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12424)

```diff
-         }, , , (bb, wb, Mb) => {
+         }, , , , (tt, jt, bt) => {
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L12427-L12431` → after: `L12427-L12428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12427-L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12427-L12428) · [Before (L12427-L12431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12427-L12431)

```diff
-             C: () => Hw,
-             Cb: () => Bb,
-             D: () => ww,
-             Db: () => Eb,
-             Eb: () => Ab,
+             A: () => At,
+             B: () => Ct,
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L12433-L12437` → after: `L12430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12430) · [Before (L12433-L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12433-L12437)

```diff
-             H: () => Lb,
-             I: () => ob,
-             Ib: () => Vb,
-             Kb: () => Kb,
-             L: () => yb,
+             J: () => ft,
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L12443` → after: `L12440-L12442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12440-L12442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12440-L12442) · [Before (L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12443)

```diff
-             e: () => cb,
+             bb: () => kt,
+             c: () => Ht,
+             cb: () => Ft,
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L12445` → after: `L12444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12444) · [Before (L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12445)

```diff
-             h: () => kb,
+             g: () => tj,
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L12453` → after: `L12452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12452) · [Before (L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12453)

```diff
-             rb: () => ub,
+             r: () => Jt,
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L12458` → after: `L12458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/main.js#L12458) · [Before (L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/main.js#L12458)

```diff
-             yb: () => Cb
+             z: () => bj
```
