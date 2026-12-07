# Changed — Bundle Modifications Report (Part 073 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `73 / 82` (**390** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 072](part-072.md) · [Part 074 →](part-074.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1188 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 1161. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12373-L12374` → after: `L12356-L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12356-L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12356-L12357) · [Before (L12373-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12373-L12374)

```diff
-     const ks = `${ss}|${Cs}`;
-     if (void 0 === (0, VC.F)(ks, ts)) throw new Error(`Custom world-gen cave decoration "${ss}" is missing directional variant "${ks}" required for wall/ceiling anchoring`)
+     const Yb = `${bb}|${Lb}`;
+     if (void 0 === (0, PL.G)(Yb, Qb)) throw new Error(`Custom world-gen cave decoration "${bb}" is missing directional variant "${Yb}" required for wall/ceiling anchoring`)
```

#### 1162. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12378` → after: `L12361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12361) · [Before (L12378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12378)

```diff
-     if (ss < 0 || ss > 1) throw new Error(`Custom world-gen cave decoration "${Cs}" ${ts} must be in [0, 1], got ${ss}`)
+     if (bb < 0 || bb > 1) throw new Error(`Custom world-gen cave decoration "${Lb}" ${Qb} must be in [0, 1], got ${bb}`)
```

#### 1163. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12382-L12388` → after: `L12365-L12371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12365-L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12365-L12371) · [Before (L12382-L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12382-L12388)

```diff
-     if (ss.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${ss.frequency}`);
-     if (void 0 === (0, VC.F)(ss.Ho, Cs)) throw new Error(`Custom world-gen biome topsoilBlock "${ss.Ho}" not found in blockMetadata`);
-     if (void 0 === (0, VC.F)(ss.Mo, Cs)) throw new Error(`Custom world-gen biome lowsoilBlock "${ss.Mo}" not found in blockMetadata`);
-     if (0 === ss.wo.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const ts of ss.wo) {
-       if (ts.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${ts.frequency}`);
-       if (void 0 === (0, VC.F)(ts.blockName, Cs)) throw new Error(`Custom world-gen biome stoneType blockName "${ts.blockName}" not found in blockMetadata`)
+     if (bb.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${bb.frequency}`);
+     if (void 0 === (0, PL.G)(bb.FY, Lb)) throw new Error(`Custom world-gen biome topsoilBlock "${bb.FY}" not found in blockMetadata`);
+     if (void 0 === (0, PL.G)(bb.wY, Lb)) throw new Error(`Custom world-gen biome lowsoilBlock "${bb.wY}" not found in blockMetadata`);
+     if (0 === bb.XY.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const Qb of bb.XY) {
+       if (Qb.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Qb.frequency}`);
+       if (void 0 === (0, PL.G)(Qb.blockName, Lb)) throw new Error(`Custom world-gen biome stoneType blockName "${Qb.blockName}" not found in blockMetadata`)
```

#### 1164. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12393-L12397` → after: `L12376-L12380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12376-L12380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12376-L12380) · [Before (L12393-L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12393-L12397)

```diff
-     if (void 0 === (0, VC.F)(ss.blockName, Cs)) throw new Error(`Custom world-gen ore blockName "${ss.blockName}" not found in blockMetadata`);
-     if (ss.radius < 0) throw new Error(`Custom world-gen ore "${ss.blockName}" radius must be >= 0, got ${ss.radius}`);
-     if (ss.vo <= 0) throw new Error(`Custom world-gen ore "${ss.blockName}" minDistBetweenDeposits must be > 0, got ${ss.vo}`);
-     if (ss.Zk > ss.Qk) throw new Error(`Custom world-gen ore "${ss.blockName}" minY (${ss.Zk}) must be <= maxY (${ss.Qk})`);
-     if (ss.Vo < 0 || ss.Vo > 1) throw new Error(`Custom world-gen ore "${ss.blockName}" spawnChance must be in [0, 1], got ${ss.Vo}`)
+     if (void 0 === (0, PL.G)(bb.blockName, Lb)) throw new Error(`Custom world-gen ore blockName "${bb.blockName}" not found in blockMetadata`);
+     if (bb.radius < 0) throw new Error(`Custom world-gen ore "${bb.blockName}" radius must be >= 0, got ${bb.radius}`);
+     if (bb.iY <= 0) throw new Error(`Custom world-gen ore "${bb.blockName}" minDistBetweenDeposits must be > 0, got ${bb.iY}`);
+     if (bb.uQ > bb.cQ) throw new Error(`Custom world-gen ore "${bb.blockName}" minY (${bb.uQ}) must be <= maxY (${bb.cQ})`);
+     if (bb.aY < 0 || bb.aY > 1) throw new Error(`Custom world-gen ore "${bb.blockName}" spawnChance must be in [0, 1], got ${bb.aY}`)
```

#### 1165. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12403-L12406` → after: `L12386-L12389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12386-L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12386-L12389) · [Before (L12403-L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12403-L12406)

```diff
-       vo: 10,
-       Zk: -98,
-       Qk: -78,
-       Vo: .4
+       iY: 10,
+       uQ: -98,
+       cQ: -78,
+       aY: .4
```

#### 1166. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12411-L12414` → after: `L12394-L12397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12394-L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12394-L12397) · [Before (L12411-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12411-L12414)

```diff
-       vo: 6,
-       Zk: -40,
-       Qk: 20,
-       Vo: .6
+       iY: 6,
+       uQ: -40,
+       cQ: 20,
+       aY: .6
```

#### 1167. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12418-L12421` → after: `L12401-L12404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12401-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12401-L12404) · [Before (L12418-L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12418-L12421)

```diff
-       vo: 10,
-       Zk: -75,
-       Qk: -55,
-       Vo: .4
+       iY: 10,
+       uQ: -75,
+       cQ: -55,
+       aY: .4
```

#### 1168. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12425` → after: `L12408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12408) · [Before (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12425)

```diff
-       Bo: null
+       xY: null
```

#### 1169. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12428` → after: `L12411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12411) · [Before (L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12428)

```diff
-     [RC]: () => ts(43263).b
+     [jL]: () => Qb(43827).b
```

#### 1170. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12452` → after: `L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12435) · [Before (L12452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12452)

```diff
-       if (!dC.includes(Cs)) throw new Error(`Invalid port offset "${ss}". Must be one of: ${dC.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!DL.includes(Lb)) throw new Error(`Invalid port offset "${bb}". Must be one of: ${DL.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 1171. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12530` → after: `L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12513) · [Before (L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12530)

```diff
-     const Cs = JC() ? jC : st;
+     const Lb = cL() ? vL : RL;
```

#### 1172. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12945` → after: `L12928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12928) · [Before (L12945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12945)

```diff
-     if (Pt.has(ss)) throw new Error(`Duplicate leave code: ${ss}`);
+     if (VQ.has(bb)) throw new Error(`Duplicate leave code: ${bb}`);
```

#### 1173. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12968` → after: `L12951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12951) · [Before (L12968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12968)

```diff
-     return ss === Cs ? Es + ks * ks <= ss * ss : ss > Cs ? Math.abs(ks) <= Cs && Es + ks * ks <= ss * ss : Es <= ss * ss && Es + ks * ks <= Cs * Cs
+     return bb === Lb ? Hb + Yb * Yb <= bb * bb : bb > Lb ? Math.abs(Yb) <= Lb && Hb + Yb * Yb <= bb * bb : Hb <= bb * bb && Hb + Yb * Yb <= Lb * Lb
```

#### 1174. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12986` → after: `L12969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12969) · [Before (L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12986)

```diff
-     const ss = Promise.all([ts.e(92), ts.e(96), ts.e(93), ts.e(97), ts.e(94), ts.e(95), ts.e(89)]).then((() => ts(43363))).then((ss => {
+     const bb = Promise.all([Qb.e(93), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(95), Qb.e(96), Qb.e(90)]).then((() => Qb(43945))).then((bb => {
```

#### 1175. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13029` → after: `L13012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13012) · [Before (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13029)

```diff
-               reason: `its memory stats trapped (${String(Cs)})`
+               reason: `its memory stats trapped (${String(Lb)})`
```

#### 1176. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13035` → after: `L13018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13018) · [Before (L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13035)

```diff
-               const ts = zs.xM();
+               const Qb = fb.vk();
```

#### 1177. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13038` → after: `L13021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13021) · [Before (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13038)

```diff
-                 return String.fromCharCode(...new Uint8Array(Bs().buffer, ss.qM(), 32))
+                 return String.fromCharCode(...new Uint8Array(Mb().buffer, bb.Rk(), 32))
```

#### 1178. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13051` → after: `L13034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13034) · [Before (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13051)

```diff
-               Ps = Ts.Zx, xs = new Uint16Array(Ps * Ps * Ps),
+               Sb = kb.aF, Fb = new Uint16Array(Sb * Sb * Sb),
```

#### 1179. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13060` → after: `L13043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13043) · [Before (L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13060)

```diff
-                           reason: `the memory ceiling was not set (${String(ks)})`
+                           reason: `the memory ceiling was not set (${String(Yb)})`
```

#### 1180. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13064` → after: `L13047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13047) · [Before (L13064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13064)

```diff
-                         zs = new(lC().hM)
+                         fb = new(zL().Zk)
```

#### 1181. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13068` → after: `L13051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13051) · [Before (L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13068)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(ks)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(Yb)})`
```

#### 1182. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13078` → after: `L13061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13061) · [Before (L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13078)

```diff
-                           reason: `${Dt} (${String(Cs)})`
+                           reason: `${AQ} (${String(Lb)})`
```

#### 1183. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13083` → after: `L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13066) · [Before (L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13083)

```diff
-                       reason: `wasm did not start (${as()})`
+                       reason: `wasm did not start (${Kb()})`
```

#### 1184. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13087` → after: `L13070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13070) · [Before (L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13087)

```diff
-                     reason: `chunk size ${Ps} is not the encoder's 32`
+                     reason: `chunk size ${Sb} is not the encoder's 32`
```

#### 1185. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13098` → after: `L13081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13081) · [Before (L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13098)

```diff
-                 hs = new GC(Ps, Os.blockMetadata, Os.itemMetadata, ss.gk, !1, ss.Uk, ss.Wk, ks, Hs)
+                 mb = new gL(Sb, rb.blockMetadata, rb.itemMetadata, bb.OQ, !1, bb.BQ, bb.tQ, Yb, Tb)
```

#### 1186. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13123` → after: `L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13106) · [Before (L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13123)

```diff
-                     const ts = ss.fM(),
+                     const Qb = bb.dk(),
```

#### 1187. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13125` → after: `L13108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13108) · [Before (L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13125)

```diff
-                       os = Cs.byteLength >= ks ? Cs : new ArrayBuffer(ks),
+                       Vb = Lb.byteLength >= Yb ? Lb : new ArrayBuffer(Yb),
```

#### 1188. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13128` → after: `L13111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13111) · [Before (L13128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13128)

```diff
-                     return Ps.set(new Uint8Array(Es, ss.qM(), ZC)), Ps.set(new Uint8Array(Es, ss.wM(), ts), ZC), {
+                     return Sb.set(new Uint8Array(Hb, bb.Rk(), qL)), Sb.set(new Uint8Array(Hb, bb.bi(), Qb), qL), {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L1-L2)

```diff
- export const id = 91;
- export const ids = [91];
+ export const id = 92;
+ export const ids = [92];
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   39039: (ss, Cs, ts) => {
+   39168: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6)

```diff
-       d: () => os
+       e: () => Vb
```

#### 4. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L44)

```diff
-           if (Cs > 0 && ts.searchParams.set("cache-bust", `${Date.now()}-${Cs}`), await this.fetchWhole(ts, ss)) return this.scriptUrl = ts, !0;
+           if (Lb > 0 && Qb.searchParams.set("cache-bust", `${Date.now()}-${Lb}`), await this.fetchWhole(Qb, bb)) return this.scriptUrl = Qb, !0;
```

#### 5. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L86)

```diff
-   57497: (ss, Cs, ts) => {
+   58247: (bb, Lb, Qb) => {
```

#### 6. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L94)

```diff
-     const ks = new(ts(39039).d)(new URL(ts.p + ts.u(90), ts.b), {
+     const Yb = new(Qb(39168).e)(new URL(Qb.p + Qb.u(91), Qb.b), {
```

## `bloxd.io` · `bundles/bloxd.io/main.css` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/main.css` (1567 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1)

#### 1. `bundles/bloxd.io/main.css` (Changed code · before: `L161-L162` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L166-L168) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L161-L162)

```diff
-     margin: 0 auto;
-     padding: 0 1rem 1.5rem;
+     margin: 0;
+     max-width: none;
+     padding: 0 max(1rem, (100% - 50rem)/2) 1.5rem;
```

#### 2. `bundles/bloxd.io/main.css` (Changed code · before: `L168-L170` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L174) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L168-L170)

```diff
-     flex-basis: 100%;
-     margin: 0 1rem 1rem;
-     min-width: 0
+     margin: 0 1rem 1rem 0
```

#### 3. `bundles/bloxd.io/main.css` (Changed code · before: `L4057` → after: `L4061-L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L4061-L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L4061-L4062) · [Before (L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L4057)

```diff
-   gap: .25rem
+   gap: .25rem;
+   position: relative
```

#### 4. `bundles/bloxd.io/main.css` (Changed code · before: `L4068-L4069` → after: `L4073-L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L4073-L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L4073-L4089) · [Before (L4068-L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L4068-L4069)

```diff
- .TopRightElements:has(.TopRightIcons.Column) .TopRightElementsLeft>.NotificationToasts {
-   margin-right: .75rem
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts {
+   align-items: flex-end;
+   display: flex;
+   flex-direction: column;
+   pointer-events: none;
+   position: absolute;
+   right: calc(max(5rem, max(28px, max(36px, 3rem) * var(--hud-menu-scale, 1))) + .75rem);
+   top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .5rem);
+   width: calc(100vw - 1rem - calc(max(5rem, max(28px, max(36px, 3rem) * var(--hud-menu-scale, 1))) + .75rem) - var(--hud-safe-left, var(--notchLeft)) - var(--hud-safe-right, var(--notchRight)))
+ }
+ 
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.UiRequests:not(:empty) {
+   margin-bottom: .5rem
+ }
+ 
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/main.css` (Changed code · before: `L4072-L4073` → after: `L4092-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R4092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L4092-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L4092-L4093) · [Before (L4072-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L4072-L4073)

```diff
- .TopRightElements:has(.TopRightIcons.Column) .TopRightElementsLeft>.NotificationToasts .NotificationToast {
-   max-width: calc(100vw - 2rem - var(--hud-safe-left, var(--notchLeft)) - var(--hud-safe-right, var(--notchRight)))
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts .NotificationToast {
+   max-width: calc(100vw - 1rem - calc(max(5rem, max(28px, max(36px, 3rem) * var(--hud-menu-scale, 1))) + .75rem) - var(--hud-safe-left, var(--notchLeft)) - var(--hud-safe-right, var(--notchRight)))
```

#### 6. `bundles/bloxd.io/main.css` (Changed code · before: `L4076-L4077` → after: `L4096-L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L4096-L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L4096-L4097) · [Before (L4076-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L4076-L4077)

```diff
- .TopRightElements:has(.TopRightIcons.Column) .TopRightElementsLeft>.NotificationToasts .NotificationToast:not(.NotificationToastMessage) {
-   min-width: min(300px + 1.5rem + 2px, 100vw - 2rem - var(--hud-safe-left, var(--notchLeft)) - var(--hud-safe-right, var(--notchRight)))
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts .NotificationToast:not(.NotificationToastMessage) {
+   min-width: min(300px + 1.5rem + 2px, calc(100vw - 1rem - calc(max(5rem, max(28px, max(36px, 3rem) * var(--hud-menu-scale, 1))) + .75rem) - var(--hud-safe-left, var(--notchLeft)) - var(--hud-safe-right, var(--notchRight))))
```

#### 7. `bundles/bloxd.io/main.css` (Changed code · before: `L7099` → after: `L7161-L7162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R7161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L7161-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L7161-L7162) · [Before (L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L7099)

```diff
-   animation: none
+   animation: none;
+   background-image: url(/static/media/candy-cane.6a2cb77dba454db36370.webp)
```

#### 8. `bundles/bloxd.io/main.css` (Changed code · before: `L7159-L7162` → after: `L7222-L7223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L7222-L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L7222-L7223) · [Before (L7159-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L7159-L7162)

```diff
- .JingleBellsPackBackground .JingleBellsPackBackgroundInner {
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .JingleBellsPackBackground.PackBackgroundSimple .JingleBellsPackBackgroundInner .JingleGarland .JingleSwag .JingleSwagGarland {
+   background-image: url(/static/media/jingle-garland.1e97cfec72bb6e69b661.webp)
```

#### 9. `bundles/bloxd.io/main.css` (Changed code · before: `L7165` → after: `L7226-L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R7226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L7226-L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L7226-L7244) · [Before (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L7165)

```diff
- .JingleBellsPackBackground .JingleBellsPackBackgroundInner:before {
+ .JingleBellsPackBackground.PackBackgroundSimple .JingleBellsPackBackgroundInner .JingleGarland .JingleSwag .JingleBow {
+   background-image: url(/static/media/jingle-bow.cd2ff75c6d839193e012.webp)
+ }
+ 
+ .JingleBellsPackBackground.PackBackgroundSimple .JingleBellsPackBackgroundInner .JingleGarland .JingleSwag .JingleSwagHang.JingleMistletoe {
+   background-image: url(/static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp)
+ }
+ 
+ .JingleBellsPackBackground.PackBackgroundSimple .JingleBellsPackBackgroundInner .JingleGarland .JingleSwag .JingleBell {
+   background-image: url(/static/media/jingle-bell.d1f586c0008cb19f7204.webp)
+ }
+ 
+ .JingleBellsPackBackground .JingleBellsPackBackgroundInner {
+   inset: 0;
+   pointer-events: none;
+   position: absolute
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/main.css` (Changed code · before: `L8709-L8717` → after: `L8808-L8817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8808-L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8808-L8817) · [Before (L8709-L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8709-L8717)

```diff
- .SocialBarContainer {
-   --collapsed-width: 5rem;
-   --docked-width: 19rem;
-   --social-bar-opacity: 0.45;
-   box-sizing: border-box;
-   height: 100%;
-   position: relative;
-   width: var(--collapsed-width);
-   z-index: 15
+ @keyframes storeSearchPulse {
+ 
+   0%,
+   to {
+     box-shadow: 0 0 0 .3rem rgba(243, 138, 182, .25)
+   }
+ 
+   50% {
+     box-shadow: 0 0 0 .7rem rgba(243, 138, 182, .45)
+   }
```

#### 11. `bundles/bloxd.io/main.css` (Changed code · before: `L8720-L8721` → after: `L8820-L8833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8820-L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8820-L8833) · [Before (L8720-L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8720-L8721)

```diff
- .SocialBarContainer .SocialBarOuter {
-   height: 100%
+ @keyframes storeNoticePop {
+   0% {
+     opacity: 0;
+     transform: scale(.9)
+   }
+ 
+   60% {
+     opacity: 1;
+     transform: scale(1.03)
+   }
+ 
+   to {
+     transform: scale(1)
+   }
```

#### 12. `bundles/bloxd.io/main.css` (Changed code · before: `L8724` → after: `L8836-L8838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8836-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8836-L8838) · [Before (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8724)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar {
+ .Store {
+   --storeGap: 1rem;
+   --storePad: 1.2rem;
```

#### 13. `bundles/bloxd.io/main.css` (Changed code · before: `L8727-L8729` → after: `L8847-L8855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8847-L8855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8847-L8855) · [Before (L8727-L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8727-L8729)

```diff
-   left: 0;
-   position: absolute;
-   width: var(--collapsed-width)
+   max-width: 130rem;
+   min-height: 0;
+   overflow-x: hidden;
+   overflow-y: auto;
+   padding: var(--storePad) calc(var(--storePad)*1.5);
+   padding-left: max(var(--storePad)*1.5, var(--notchLeft));
+   padding-right: max(var(--storePad)*1.5, var(--notchRight));
+   position: relative;
+   width: 100%
```

#### 14. `bundles/bloxd.io/main.css` (Changed code · before: `L8732-L8733` → after: `L8858-L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8858-L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8858-L8863) · [Before (L8732-L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8732-L8733)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner {
-   cursor: pointer;
+ .Store.StoreGift {
+   background: radial-gradient(circle at 100% 0, rgba(243, 138, 182, .16), transparent 45%)
+ }
+ 
+ .Store .StoreSubscribe {
+   align-items: flex-start;
```

#### 15. `bundles/bloxd.io/main.css` (Changed code · before: `L8735-L8736` → after: `L8865-L8867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8865-L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8865-L8867) · [Before (L8735-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8735-L8736)

```diff
-   justify-content: flex-end;
-   pointer-events: auto
+   flex-direction: column;
+   flex-shrink: 0;
+   gap: .5rem
```

#### 16. `bundles/bloxd.io/main.css` (Changed code · before: `L8739-L8740` → after: `L8870-L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8870-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8870-L8871) · [Before (L8739-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8739-L8740)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .SocialBarDividerContainer {
-   background-color: rgba(57, 73, 128, .4)
+ .Store .StoreSubscribe .StoreCta {
+   align-self: stretch
```

#### 17. `bundles/bloxd.io/main.css` (Changed code · before: `L8743-L8748` → after: `L8874-L8875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8874-L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8874-L8875) · [Before (L8743-L8748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8743-L8748)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .SocialBarDividerContainer .SocialBarDivider {
-   background-color: #a4a4a4;
-   height: .2rem;
-   margin-left: 10%;
-   opacity: .4;
-   width: 80%
+ .Store .StoreSubscribe .StoreCta .NewButton {
+   width: 100%
```

#### 18. `bundles/bloxd.io/main.css` (Changed code · before: `L8751-L8755` → after: `L8878-L8879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8878-L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8878-L8879) · [Before (L8751-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8751-L8755)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   width: var(--collapsed-width)
+ .Store .StoreSubscribe .StoreSubscribeCta {
+   position: relative
```

#### 19. `bundles/bloxd.io/main.css` (Changed code · before: `L8758-L8762` → after: `L8882-L8895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8882-L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8882-L8895) · [Before (L8758-L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8758-L8762)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   max-width: var(--collapsed-width)
+ .Store .StoreSubscribe .StoreSubscribeSave {
+   background-color: #1dd06d;
+   color: #1a1f2e;
+   font-size: .8rem;
+   font-weight: 800;
+   padding: .1rem .6rem;
+   pointer-events: none;
+   position: absolute;
+   right: 0;
+   text-shadow: none;
+   top: 0;
+   transform: translate(.4rem, -50%);
+   white-space: nowrap;
+   z-index: 1
```

#### 20. `bundles/bloxd.io/main.css` (Changed code · before: `L8765` → after: `L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8898) · [Before (L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8765)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection {
+ .Store .StoreSubscriptionTerms {
```

#### 21. `bundles/bloxd.io/main.css` (Changed code · before: `L8769-L8772` → after: `L8901-L8902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8901-L8902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8901-L8902) · [Before (L8769-L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8769-L8772)

```diff
-   flex-direction: row;
-   gap: .3rem;
-   justify-content: center;
-   padding: .2rem .5rem
+   flex-direction: column;
+   gap: .4rem
```

#### 22. `bundles/bloxd.io/main.css` (Changed code · before: `L8775-L8776` → after: `L8905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8905) · [Before (L8775-L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8775-L8776)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection .CondensedSectionValue {
-   align-items: flex-end;
+ .Store .StoreSubscriptionTerms .StoreSubscriptionTermsLinks {
```

#### 23. `bundles/bloxd.io/main.css` (Changed code · before: `L8778-L8780` → after: `L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8907) · [Before (L8778-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8778-L8780)

```diff
-   font-size: 1.5rem;
-   font-weight: 700;
-   justify-content: center
+   gap: 1.5rem
```

#### 24. `bundles/bloxd.io/main.css` (Changed code · before: `L8783-L8790` → after: `L8910-L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8910-L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8910-L8912) · [Before (L8783-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8783-L8790)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection .CondensedSectionIcon {
-   align-items: flex-end;
-   display: flex;
-   font-size: 1.2rem;
-   justify-content: flex-start;
-   opacity: .6;
-   padding-top: .3rem;
-   width: 50%
+ .Store .StoreSubscriptionTerms .StoreSubscriptionTermsLinks a {
+   color: #85baff;
+   position: relative
```

#### 25. `bundles/bloxd.io/main.css` (Changed code · before: `L8793-L8794` → after: `L8915-L8920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8915-L8920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8915-L8920) · [Before (L8793-L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8793-L8794)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection:first-of-type {
-   border-radius: 0 0 0 0
+ @media(pointer:coarse) {
+   .Store .StoreSubscriptionTerms .StoreSubscriptionTermsLinks a:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(1.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 26. `bundles/bloxd.io/main.css` (Changed code · before: `L8797-L8799` → after: `L8923-L8926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8923-L8926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8923-L8926) · [Before (L8797-L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8797-L8799)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection:last-of-type {
-   border-radius: 0 0 0 0;
-   padding-bottom: .5rem
+ @media(hover:hover) {
+   .Store .StoreSubscriptionTerms .StoreSubscriptionTermsLinks a:hover {
+     color: #f2f2f2
+   }
```

#### 27. `bundles/bloxd.io/main.css` (Changed code · before: `L8802-L8803` → after: `L8929-L8930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8929-L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8929-L8930) · [Before (L8802-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8802-L8803)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionParty {
-   background-color: rgba(155, 57, 213, var(--social-bar-opacity))
+ .Store .StoreSubscriptionTerms .StoreSubscriptionTermsLinks a.pad-focused {
+   color: #f2f2f2
```

#### 28. `bundles/bloxd.io/main.css` (Changed code · before: `L8806-L8808` → after: `L8933-L8936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8933-L8936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8933-L8936) · [Before (L8806-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8806-L8808)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionFriendRequests,
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionOnlineFriends {
-   background-color: rgba(57, 73, 128, .4)
+ @media(hover:none) {
+   .Store .StoreSubscriptionTerms .StoreSubscriptionTermsLinks a:active {
+     color: #f2f2f2
+   }
```

#### 29. `bundles/bloxd.io/main.css` (Changed code · before: `L8811-L8812` → after: `L8939-L8943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8939-L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8939-L8943) · [Before (L8811-L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8811-L8812)

```diff
- .SocialBarContainer.Docked {
-   width: calc(var(--docked-width) + var(--notchLeft))
+ .StoreTopRow {
+   align-items: center;
+   display: flex;
+   flex-shrink: 0;
+   gap: var(--storeGap)
```

#### 30. `bundles/bloxd.io/main.css` (Changed code · before: `L8815-L8817` → after: `L8946-L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8946-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8946-L8948) · [Before (L8815-L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8815-L8817)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar {
-   position: relative;
-   width: 100%
+ .StoreTopRow .StoreRecipientStrip {
+   flex: 1 1;
+   min-width: 0
```

#### 31. `bundles/bloxd.io/main.css` (Changed code · before: `L8820-L8822` → after: `L8951-L8957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8951-L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8951-L8957) · [Before (L8820-L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8820-L8822)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner {
-   background-color: #22283b;
-   border-radius: 0;
+ .StoreRecipientStrip {
+   --stripPad: 0.4rem;
+   --stripHeight: 4.4rem;
+   --stripBorder: 0.2rem;
+   align-items: center;
+   background-color: #2b3249;
+   border: var(--stripBorder) solid #3c4b68;
```

#### 32. `bundles/bloxd.io/main.css` (Changed code · before: `L8825-L8834` → after: `L8960-L8964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8960-L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8960-L8964) · [Before (L8825-L8834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8825-L8834)

```diff
-   flex-direction: column;
-   height: 100%;
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding-left: var(--notchLeft);
-   pointer-events: auto;
-   position: relative;
-   scrollbar-color: #3c4b68 #22283b;
-   scrollbar-width: thin;
-   z-index: 2
+   flex-shrink: 0;
+   gap: .8rem;
+   height: var(--stripHeight);
+   padding: var(--stripPad);
+   position: relative
```

#### 33. `bundles/bloxd.io/main.css` (Changed code · before: `L8837-L8839` → after: `L8967-L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8967-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8967-L8973) · [Before (L8837-L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8837-L8839)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .StoreRecipientStrip .StoreRecipientLabel {
+   color: #cfcfcf;
+   flex-shrink: 0;
+   font-size: 1.4rem;
+   font-weight: 800;
+   padding-left: .4rem;
+   white-space: nowrap
```

#### 34. `bundles/bloxd.io/main.css` (Changed code · before: `L8842-L8843` → after: `L8976-L8978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8976-L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8976-L8978) · [Before (L8842-L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8842-L8843)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner::-webkit-scrollbar-track {
-   background-color: #22283b
+ .StoreRecipientStrip.StoreRecipientStripDisabled {
+   opacity: .6;
+   pointer-events: none
```

#### 35. `bundles/bloxd.io/main.css` (Changed code · before: `L8846-L8848` → after: `L8981-L8987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8981-L8987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8981-L8987) · [Before (L8846-L8848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8846-L8848)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .StoreRecipientStrip .StoreRecipientRadios {
+   align-items: center;
+   display: flex;
+   flex: 1 1;
+   gap: .8rem;
+   height: 100%;
+   min-width: 0
```

#### 36. `bundles/bloxd.io/main.css` (Changed code · before: `L8851-L8854` → after: `L8990-L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8990-L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8990-L8991) · [Before (L8851-L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8851-L8854)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .PartyInformationMembers .ProfilePreview,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .PlayerRows .ProfilePreview,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsPlaceholderRow {
-   background-color: rgba(57, 73, 128, .4)
+ .StoreRecipientStrip.StoreRecipientStripNoChips .StoreRecipientRadios {
+   flex: 0 0 auto
```

#### 37. `bundles/bloxd.io/main.css` (Changed code · before: `L8857-L8861` → after: `L8994-L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8994-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8994-L8996) · [Before (L8857-L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8857-L8861)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection {
-   box-sizing: border-box;
-   width: 100%
+ .StoreRecipientStrip.StoreRecipientStripNoChips .StoreRecipientSearch {
+   flex: 1 1;
+   max-width: 36rem
```

#### 38. `bundles/bloxd.io/main.css` (Changed code · before: `L8864-L8870` → after: `L8999-L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R8999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L8999-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L8999-L9000) · [Before (L8864-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8864-L8870)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarPeople,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarSection,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarPeople,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarSection,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarPeople,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarSection {
-   border-top: .1rem solid hsla(0, 0%, 95%, .1)
+ .StoreRecipientStrip [role=radio] {
+   cursor: pointer
```

#### 39. `bundles/bloxd.io/main.css` (Changed code · before: `L8873-L8879` → after: `L9003-L9005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9003-L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9003-L9005) · [Before (L8873-L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8873-L8879)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarPeople>.SocialBarSection:first-child,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarSection,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarPeople>.SocialBarSection:first-child,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarSection,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarPeople>.SocialBarSection:first-child,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarSection {
-   padding-top: .9rem
+ .StoreRecipientStrip [role=radio]:focus-visible {
+   outline: .3rem solid #fff;
+   outline-offset: -.3rem
```

#### 40. `bundles/bloxd.io/main.css` (Changed code · before: `L8882` → after: `L9008-L9013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9008-L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9008-L9013) · [Before (L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8882)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople {
+ .StoreRecipientStrip .StoreRecipientMe {
+   align-items: center;
+   background-color: rgba(57, 73, 128, .4);
+   border: .2rem solid #3c4b68;
+   box-sizing: border-box;
+   color: #cfcfcf;
```

#### 41. `bundles/bloxd.io/main.css` (Changed code · before: `L8884-L8890` → after: `L9015-L9022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9015-L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9015-L9022) · [Before (L8884-L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8884-L8890)

```diff
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 13.1rem;
-   overflow-x: hidden;
-   overflow-y: auto;
-   scrollbar-color: #3c4b68 #22283b;
-   scrollbar-width: thin
+   flex-shrink: 0;
+   font-size: 1.6rem;
+   font-weight: 800;
+   gap: .6rem;
+   height: 100%;
+   padding: 0 1.6rem;
+   transition: background-color .15s;
+   white-space: nowrap
```

#### 42. `bundles/bloxd.io/main.css` (Changed code · before: `L8893-L8895` → after: `L9025-L9028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9025-L9028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9025-L9028) · [Before (L8893-L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8893-L8895)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ @media(hover:hover) {
+   .StoreRecipientStrip .StoreRecipientMe:not(.StoreRecipientChecked):hover {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 43. `bundles/bloxd.io/main.css` (Changed code · before: `L8898-L8899` → after: `L9031-L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9031-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9031-L9032) · [Before (L8898-L8899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8898-L8899)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar-track {
-   background-color: #22283b
+ .StoreRecipientStrip .StoreRecipientMe:not(.StoreRecipientChecked).pad-focused {
+   border-color: rgba(255, 185, 20, .6)
```

#### 44. `bundles/bloxd.io/main.css` (Changed code · before: `L8902-L8904` → after: `L9035-L9038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9035-L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9035-L9038) · [Before (L8902-L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8902-L8904)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ @media(hover:none) {
+   .StoreRecipientStrip .StoreRecipientMe:not(.StoreRecipientChecked):active {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 45. `bundles/bloxd.io/main.css` (Changed code · before: `L8907-L8909` → after: `L9041-L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9041-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9041-L9043) · [Before (L8907-L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8907-L8909)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection {
-   flex: 0 0 auto;
-   padding-bottom: .9rem
+ .StoreRecipientStrip .StoreRecipientMe.StoreRecipientChecked {
+   border-color: #ffb914;
+   color: #ffb914
```

#### 46. `bundles/bloxd.io/main.css` (Changed code · before: `L8912-L8913` → after: `L9046-L9059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9046-L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9046-L9059) · [Before (L8912-L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8912-L8913)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarFooter {
-   margin-top: auto
+ .StoreRecipientStrip .StoreRecipientChips {
+   --headRoom: 0.8rem;
+   --scrollbarRoom: 0.6rem;
+   display: flex;
+   flex: 1 1;
+   gap: 0 .6rem;
+   height: calc(100% + var(--scrollbarRoom));
+   margin: calc(var(--headRoom)*-1) 0 calc(var(--scrollbarRoom)*-1);
+   min-width: 0;
+   overflow-x: auto;
+   overflow-y: hidden;
+   padding-top: var(--headRoom);
+   scrollbar-color: #3c4b68 transparent;
+   scrollbar-width: thin
```

#### 47. `bundles/bloxd.io/main.css` (Changed code · before: `L8916-L8918` → after: `L9062-L9064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9062-L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9062-L9064) · [Before (L8916-L8918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8916-L8918)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork {
-   background-color: rgba(29, 208, 109, .1);
-   border-left: .2rem solid #1dd06d
+ .StoreRecipientStrip .StoreRecipientChips::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 48. `bundles/bloxd.io/main.css` (Changed code · before: `L8921-L8922` → after: `L9067-L9068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9067-L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9067-L9068) · [Before (L8921-L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8921-L8922)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork .SocialSectionTitle {
-   color: #36e785
+ .StoreRecipientStrip .StoreRecipientChips::-webkit-scrollbar-track {
+   background-color: transparent
```

#### 49. `bundles/bloxd.io/main.css` (Changed code · before: `L8925-L8926` → after: `L9071-L9073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9071-L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9071-L9073) · [Before (L8925-L8926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8925-L8926)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork .SocialSectionTitleLabel .svg-inline--fa {
-   margin-right: .3rem
+ .StoreRecipientStrip .StoreRecipientChips::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 50. `bundles/bloxd.io/main.css` (Changed code · before: `L8929` → after: `L9076-L9078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9076-L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9076-L9078) · [Before (L8929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8929)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarRecentPlayers .PlayerRows {
+ .StoreRecipientStrip .StoreRecipientChip {
+   background-color: rgba(57, 73, 128, .4);
+   border: .2rem solid #3c4b68;
```

#### 51. `bundles/bloxd.io/main.css` (Changed code · before: `L8931` → after: `L9080-L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9080-L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9080-L9084) · [Before (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8931)

```diff
-   padding: 0 .5rem
+   display: flex;
+   flex-shrink: 0;
+   font-size: 1.2rem;
+   height: calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2);
+   max-width: min(18rem, 100%)
```

#### 52. `bundles/bloxd.io/main.css` (Changed code · before: `L8934-L8939` → after: `L9087-L9091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9087-L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9087-L9091) · [Before (L8934-L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8934-L8939)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .TitleContainer {
-   align-items: flex-start;
-   box-sizing: border-box;
-   flex: 0 0 auto;
-   font-size: 2.6rem;
-   padding: calc(1rem + var(--notchTop)) .5rem .3rem .5rem
+ .StoreRecipientStrip .StoreRecipientChip .ProfilePreview {
+   align-items: center;
+   flex: 1 1 auto;
+   font-size: inherit;
+   padding: 0 .6rem 0 .4rem
```

#### 53. `bundles/bloxd.io/main.css` (Changed code · before: `L8942-L8946` → after: `L9094-L9095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9094-L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9094-L9095) · [Before (L8942-L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8942-L8946)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop {
-   align-items: flex-start;
-   display: flex;
-   gap: .5rem;
-   justify-content: space-between
+ .StoreRecipientStrip .StoreRecipientChip .ProfilePreview .ProfilePreviewLeft {
+   transform: translateY(-.15em)
```

#### 54. `bundles/bloxd.io/main.css` (Changed code · before: `L8949-L8952` → after: `L9098-L9099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9098-L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9098-L9099) · [Before (L8949-L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8949-L8952)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop .TitleContainer {
-   flex: 0 1 auto;
-   min-width: 0;
-   padding-right: .4rem
+ .StoreRecipientStrip .StoreRecipientChip .ProfilePreview .ProfilePicture {
+   font-size: .75em
```

#### 55. `bundles/bloxd.io/main.css` (Changed code · before: `L8955-L8956` → after: `L9102-L9103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9102-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9102-L9103) · [Before (L8955-L8956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8955-L8956)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop .NotificationBellContainer {
-   padding: calc(1.3rem + var(--notchTop)) .5rem 0 0
+ .StoreRecipientStrip .StoreRecipientChip .ProfilePreview .ProfilePreviewTrailing {
+   padding-left: .4rem
```

#### 56. `bundles/bloxd.io/main.css` (Changed code · before: `L8959-L8960` → after: `L9106-L9109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9106-L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9106-L9109) · [Before (L8959-L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8959-L8960)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialSectionTitle {
-   padding: 0 .5rem .4rem
+ @media(hover:hover) {
+   .StoreRecipientStrip .StoreRecipientChip:not(.StoreRecipientChecked):hover {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 57. `bundles/bloxd.io/main.css` (Changed code · before: `L8963-L8964` → after: `L9112-L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9112-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9112-L9113) · [Before (L8963-L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8963-L8964)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .OwnProfilePreview {
-   flex: 0 0 auto
+ .StoreRecipientStrip .StoreRecipientChip:not(.StoreRecipientChecked).pad-focused {
+   border-color: rgba(255, 185, 20, .6)
```

#### 58. `bundles/bloxd.io/main.css` (Changed code · before: `L8967-L8968` → after: `L9116-L9119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9116-L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9116-L9119) · [Before (L8967-L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8967-L8968)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .OwnProfilePreview:has(+.SocialBarWallet) {
-   padding-bottom: 0
+ @media(hover:none) {
+   .StoreRecipientStrip .StoreRecipientChip:not(.StoreRecipientChecked):active {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 59. `bundles/bloxd.io/main.css` (Changed code · before: `L8971-L8976` → after: `L9122-L9135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9122-L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9122-L9135) · [Before (L8971-L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8971-L8976)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet {
-   background: none;
-   background-color: rgba(57, 73, 128, .4);
-   border: none;
-   border-radius: 0;
-   box-sizing: content-box;
+ .StoreRecipientStrip .StoreRecipientChip.StoreRecipientChecked {
+   border-color: #ffb914
+ }
+ 
+ .StoreRecipientStrip .StoreRecipientLoader {
+   flex-shrink: 0;
+   font-size: 1.4rem;
+   width: 1em
+ }
+ 
+ .StoreRecipientStrip .StoreRecipientSearch {
+   align-items: center;
+   background-color: #22283b;
+   border: .2rem solid #3c4b68;
```

#### 60. `bundles/bloxd.io/main.css` (Changed code · before: `L8978-L8979` → after: `L9137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9137) · [Before (L8978-L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8978-L8979)

```diff
-   color: inherit;
-   cursor: pointer;
+   cursor: text;
```

#### 61. `bundles/bloxd.io/main.css` (Changed code · before: `L8981-L8989` → after: `L9139-L9143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9139-L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9139-L9143) · [Before (L8981-L8989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8981-L8989)

```diff
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0 .5rem .8rem;
-   padding: 0 .8rem;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit;
-   width: calc(100% - 1rem)
+   flex: 0 0 24rem;
+   gap: .5rem;
+   height: 100%;
+   min-width: 0;
+   padding: 0 .8rem
```

#### 62. `bundles/bloxd.io/main.css` (Changed code · before: `L8993-L8994` → after: `L9147-L9148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9147-L9148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9147-L9148) · [Before (L8993-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8993-L8994)

```diff
-   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet:hover {
-     background-color: rgba(57, 73, 128, .6)
+   .StoreRecipientStrip .StoreRecipientSearch:not(.StoreRecipientChecked):not(.StoreRecipientSearchError):hover {
+     border-color: rgba(255, 185, 20, .6)
```

#### 63. `bundles/bloxd.io/main.css` (Changed code · before: `L8998-L8999` → after: `L9152-L9153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9152-L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9152-L9153) · [Before (L8998-L8999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L8998-L8999)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .StoreRecipientStrip .StoreRecipientSearch:not(.StoreRecipientChecked):not(.StoreRecipientSearchError).pad-focused {
+   border-color: rgba(255, 185, 20, .6)
```

#### 64. `bundles/bloxd.io/main.css` (Changed code · before: `L9003-L9004` → after: `L9157-L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9157-L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9157-L9158) · [Before (L9003-L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9003-L9004)

```diff
-   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet:active {
-     background-color: rgba(57, 73, 128, .6)
+   .StoreRecipientStrip .StoreRecipientSearch:not(.StoreRecipientChecked):not(.StoreRecipientSearchError):active {
+     border-color: rgba(255, 185, 20, .6)
```

#### 65. `bundles/bloxd.io/main.css` (Changed code · before: `L9008-L9010` → after: `L9162-L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9162-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9162-L9165) · [Before (L9008-L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9008-L9010)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet[data-pressing] {
-   background-color: #3c4b68;
-   transition: none
+ .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientSearchIcon {
+   color: rgba(255, 185, 20, .6);
+   flex-shrink: 0;
+   font-size: 1.4rem
```

#### 66. `bundles/bloxd.io/main.css` (Changed code · before: `L9013` → after: `L9168-L9172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9168-L9172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9168-L9172) · [Before (L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9013)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet .StoreWallet {
+ .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientSearchInput {
+   background: transparent;
+   border: none;
+   box-shadow: none;
+   color: #fff;
```

#### 67. `bundles/bloxd.io/main.css` (Changed code · before: `L9015` → after: `L9174-L9178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9174-L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9174-L9178) · [Before (L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9015)

```diff
-   justify-content: space-between
+   font-size: 1.5rem;
+   height: 100%;
+   min-width: 0;
+   padding: 0;
+   text-align: left
```

#### 68. `bundles/bloxd.io/main.css` (Changed code · before: `L9018-L9019` → after: `L9181-L9182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9181-L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9181-L9182) · [Before (L9018-L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9018-L9019)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentity {
-   padding-bottom: 0
+ .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientSearchInput::placeholder {
+   color: #a4a4a4
```

#### 69. `bundles/bloxd.io/main.css` (Changed code · before: `L9022-L9026` → after: `L9185-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9185-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9185-L9189) · [Before (L9022-L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9022-L9026)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection {
-   display: flex;
-   flex: 0 0 auto;
-   flex-direction: column;
-   width: 100%
+ .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientClear {
+   cursor: pointer;
+   flex-shrink: 0;
+   font-size: 1.4rem;
+   padding: .3rem
```

#### 70. `bundles/bloxd.io/main.css` (Changed code · before: `L9029-L9030` → after: `L9192-L9193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9192-L9193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9192-L9193) · [Before (L9029-L9030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9029-L9030)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection .PartyBar {
-   padding: 0 .5rem
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientChecked {
+   border-color: #ffb914
```

#### 71. `bundles/bloxd.io/main.css` (Changed code · before: `L9033-L9035` → after: `L9196-L9199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9196-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9196-L9199) · [Before (L9033-L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9033-L9035)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) {
-   background-color: rgba(155, 57, 213, .1);
-   border-left: .2rem solid #9b39d5
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientSearchError {
+   background: #22283b;
+   border-color: #e34f4f;
+   color: #fff
```

#### 72. `bundles/bloxd.io/main.css` (Changed code · before: `L9038-L9039` → after: `L9202-L9204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9202-L9204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9202-L9204) · [Before (L9038-L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9038-L9039)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) .SocialSectionTitle {
-   color: #d49cf9
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientSearchError .StoreRecipientSearchIcon,
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientSearchError .StoreRecipientSearchInput {
+   color: #fff
```

#### 73. `bundles/bloxd.io/main.css` (Changed code · before: `L9042-L9043` → after: `L9207-L9208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9207-L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9207-L9208) · [Before (L9042-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9042-L9043)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) .PartyInformationMembers {
-   max-height: none
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientSearchPulse {
+   animation: storeSearchPulse .5s ease-in-out 3
```

#### 74. `bundles/bloxd.io/main.css` (Changed code · before: `L9046-L9047` → after: `L9211-L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9211-L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9211-L9216) · [Before (L9046-L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9046-L9047)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody {
-   align-items: flex-start;
+ .StoreRecipientStrip .StoreRecipientPopover {
+   animation: storeNoticePop .25s ease-out;
+   background-color: #22283b;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
```

#### 75. `bundles/bloxd.io/main.css` (Changed code · before: `L9049-L9052` → after: `L9218-L9227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9218-L9227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9218-L9227) · [Before (L9049-L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9049-L9052)

```diff
-   display: flex;
-   flex: 0 0 auto;
-   flex-direction: column;
-   width: 100%
+   color: #fc6464;
+   font-size: 1.3rem;
+   font-weight: 800;
+   max-width: min(36rem, 100%);
+   padding: .6rem 1rem;
+   pointer-events: none;
+   position: absolute;
+   right: 0;
+   top: calc(100% + .6rem);
+   z-index: 1
```

#### 76. `bundles/bloxd.io/main.css` (Changed code · before: `L9055-L9060` → after: `L9230-L9232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9230-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9230-L9232) · [Before (L9055-L9060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9055-L9060)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer {
-   align-items: center;
-   display: flex;
-   justify-content: center;
-   padding-bottom: .5rem;
-   width: 100%
+ .StoreRecipientStrip .StoreRecipientPopover.StoreRecipientPopoverSoft {
+   border-color: #ffb914;
+   color: #fcd373
```

#### 77. `bundles/bloxd.io/main.css` (Changed code · before: `L9063-L9069` → after: `L9235-L9240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9235-L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9235-L9240) · [Before (L9063-L9069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9063-L9069)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer .SocialBarHiddenLocationWarning {
-   align-items: stretch;
-   background-color: rgba(255, 185, 20, .4);
-   border-radius: 0;
-   display: flex;
-   justify-content: center;
-   max-width: 100%
+ .StoreRecipientAvatar {
+   flex-shrink: 0;
+   font-size: 1.87rem;
+   height: 2.8rem;
+   position: relative;
+   width: 2.8rem
```

#### 78. `bundles/bloxd.io/main.css` (Changed code · before: `L9072-L9074` → after: `L9243-L9255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9243-L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9243-L9255) · [Before (L9072-L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9072-L9074)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer .SocialBarHiddenLocationWarning .SocialBarHiddenLocationWarningIcon {
-   align-items: center;
-   background-color: rgba(255, 185, 20, .4);
+ .StoreNotice {
+   animation: storeNoticePop .35s ease-out;
+   flex-shrink: 0;
+   font-size: 1.5rem;
+   font-weight: 800;
+   padding: .5rem 1rem;
+   position: relative;
+   text-align: center
+ }
+ 
+ .StoreNotice.StoreNoticeGiftSent {
+   background: linear-gradient(90deg, #f8b8d3, #f38ab6, #f8b8d3);
+   border: 1px solid #0f0f0f;
```

#### 79. `bundles/bloxd.io/main.css` (Changed code · before: `L9076-L9078` → after: `L9257-L9259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9257-L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9257-L9259) · [Before (L9076-L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9076-L9078)

```diff
-   display: flex;
-   justify-content: center;
-   padding: .5rem 1rem
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #4a0634;
+   cursor: pointer
```

#### 80. `bundles/bloxd.io/main.css` (Changed code · before: `L9081-L9083` → after: `L9262-L9264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9262-L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9262-L9264) · [Before (L9081-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9081-L9083)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer .SocialBarHiddenLocationWarning .SocialBarHiddenLocationWarningText {
-   min-width: 0;
-   padding: .3rem .5rem
+ .StoreNotice.StoreNoticeError {
+   background-color: rgba(227, 79, 79, .25);
+   border: .2rem solid #e34f4f
```

#### 81. `bundles/bloxd.io/main.css` (Changed code · before: `L9086-L9089` → after: `L9267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9267) · [Before (L9086-L9089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9086-L9089)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarLoadingContainer {
-   align-items: center;
-   display: flex;
-   font-size: 2rem;
+ .Store.StoreDailyDropOnly {
```

#### 82. `bundles/bloxd.io/main.css` (Changed code · before: `L9091-L9092` → after: `L9269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9269) · [Before (L9091-L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9091-L9092)

```diff
-   padding: 1rem 0;
-   width: 100%
+   padding: var(--storePad)
```

#### 83. `bundles/bloxd.io/main.css` (Changed code · before: `L9095-L9098` → after: `L9272-L9277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9272-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9272-L9277) · [Before (L9095-L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9095-L9098)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarEmpty {
-   font-size: 1.1rem;
-   opacity: .5;
-   padding: .3rem .5rem
+ .Store.StoreDailyDropOnly .StoreDailyDropOnlyTile {
+   align-self: center;
+   display: flex;
+   flex-direction: column;
+   flex-shrink: 0;
+   width: min(26rem, 100%)
```

#### 84. `bundles/bloxd.io/main.css` (Changed code · before: `L9101-L9105` → after: `L9280-L9286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9280-L9286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9280-L9286) · [Before (L9101-L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9101-L9105)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarNetworkPlayers {
-   box-sizing: border-box;
-   flex: 0 0 auto;
-   padding: 0 .5rem;
-   width: 100%
+ .StorePackGrid {
+   grid-gap: var(--storeGap);
+   display: grid;
+   flex-shrink: 0;
+   gap: var(--storeGap);
+   grid-auto-rows: 22rem;
+   grid-template-columns: repeat(auto-fit, minmax(19rem, 1fr))
```

#### 85. `bundles/bloxd.io/main.css` (Changed code · before: `L9108-L9109` → after: `L9289-L9290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9289-L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9289-L9290) · [Before (L9108-L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9108-L9109)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsHeader {
-   padding-bottom: 0
+ .StoreTile:focus-visible {
+   outline: none
```

#### 86. `bundles/bloxd.io/main.css` (Changed code · before: `L9112-L9113` → after: `L9293-L9300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9293-L9300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9293-L9300) · [Before (L9112-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9112-L9113)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsHeader.SocialBarFriendsHeaderAlone {
-   padding-bottom: .9rem
+ .StoreTile:focus-visible:after {
+   border: .4rem solid #fff;
+   box-shadow: inset 0 0 0 .3rem rgba(0, 0, 0, .7), 0 0 0 .2rem rgba(0, 0, 0, .7);
+   content: "";
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 5
```

#### 87. `bundles/bloxd.io/main.css` (Changed code · before: `L9116-L9117` → after: `L9303-L9314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9303-L9314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9303-L9314) · [Before (L9116-L9117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9116-L9117)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends {
-   flex: 0 0 auto;
+ .StoreTile {
+   background-color: #2b3249;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   cursor: pointer;
+   display: flex;
+   flex-direction: column;
+   isolation: isolate;
+   justify-content: flex-end;
+   min-height: 0;
+   min-width: 0;
```

#### 88. `bundles/bloxd.io/main.css` (Changed code · before: `L9119` → after: `L9316-L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9316-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9316-L9317) · [Before (L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9119)

```diff
-   padding: .5rem
+   position: relative;
+   transition: border-color .15s, transform .15s
```

#### 89. `bundles/bloxd.io/main.css` (Changed code · before: `L9122-L9127` → after: `L9320-L9327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9320-L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9320-L9327) · [Before (L9122-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9122-L9127)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends .SocialBarFriendsEmptyButton {
-   align-items: center;
-   display: flex;
-   font-size: 1rem;
-   gap: .4rem;
-   padding: .4rem 1rem
+ @media(hover:hover) {
+   .StoreTile:hover {
+     border-color: #ffb914
+   }
+ 
+   .StoreTile:hover .StorePackCharacter {
+     translate: 0 -.4rem
+   }
```

#### 90. `bundles/bloxd.io/main.css` (Changed code · before: `L9130-L9144` → after: `L9330-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9330-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9330-L9331) · [Before (L9130-L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9130-L9144)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsAddOnly {
-   display: flex;
-   justify-content: center
- }
- 
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsAddOnly .SocialBarFriendsAddButtons {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem
- }
- 
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty {
-   align-content: start;
-   display: grid
+ .StoreTile.pad-focused {
+   border-color: #ffb914
```

#### 91. `bundles/bloxd.io/main.css` (Changed code · before: `L9147-L9149` → after: `L9334-L9335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9334-L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9334-L9335) · [Before (L9147-L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9147-L9149)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows {
-   grid-area: 1/1
+ .StoreTile.pad-focused .StorePackCharacter {
+   translate: 0 -.4rem
```

#### 92. `bundles/bloxd.io/main.css` (Changed code · before: `L9152-L9157` → after: `L9338-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9338-L9339) · [Before (L9152-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9152-L9157)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, .6), transparent);
-   mask-image: linear-gradient(180deg, rgba(0, 0, 0, .6), transparent)
+ .StoreTile.StoreTileGift {
+   border-color: rgba(243, 138, 182, .6)
```

#### 93. `bundles/bloxd.io/main.css` (Changed code · before: `L9160-L9167` → after: `L9342-L9345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9342-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9342-L9345) · [Before (L9160-L9167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9160-L9167)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow {
-   align-items: center;
-   border-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   gap: .6rem;
-   height: 2.7rem;
-   padding: 0 .5rem
+ @media(hover:hover) {
+   .StoreTile.StoreTileGift:hover {
+     border-color: #f38ab6
+   }
```

#### 94. `bundles/bloxd.io/main.css` (Changed code · before: `L9170-L9174` → after: `L9348-L9349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9348-L9349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9348-L9349) · [Before (L9170-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9170-L9174)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderAvatar {
-   background-color: hsla(0, 0%, 95%, .12);
-   flex: 0 0 auto;
-   height: 1.8rem;
-   width: 1.8rem
+ .StoreTile.StoreTileGift.pad-focused {
+   border-color: #f38ab6
```

#### 95. `bundles/bloxd.io/main.css` (Changed code · before: `L9177-L9181` → after: `L9352-L9353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9352-L9353) · [Before (L9177-L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9177-L9181)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines {
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
-   gap: .35rem
+ .StoreTile .PackBackground {
+   z-index: 0
```

#### 96. `bundles/bloxd.io/main.css` (Changed code · before: `L9184-L9187` → after: `L9356-L9362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9356-L9362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9356-L9362) · [Before (L9184-L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9184-L9187)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines .SocialBarFriendsPlaceholderLine {
-   background-color: hsla(0, 0%, 95%, .12);
-   height: .5rem;
-   width: 55%
+ .StoreTile .StoreTileScrim {
+   background: linear-gradient(180deg, transparent, rgba(34, 40, 59, .8) 45%, rgba(34, 40, 59, .96));
+   height: 70%;
+   inset: auto 0 0 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 2
```

#### 97. `bundles/bloxd.io/main.css` (Changed code · before: `L9190-L9191` → after: `L9365-L9373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9365-L9373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9365-L9373) · [Before (L9190-L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9190-L9191)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines .SocialBarFriendsPlaceholderLine+.SocialBarFriendsPlaceholderLine {
-   width: 35%
+ .StoreTile .StoreGiftRibbon {
+   background: linear-gradient(45deg, transparent 58%, #b64e6a 0, #b64e6a 61%, #f38ab6 0, #f8b8d3 77%, #b64e6a 0, #b64e6a 80%, transparent 0);
+   height: 4.5rem;
+   pointer-events: none;
+   position: absolute;
+   right: 0;
+   top: 0;
+   width: 4.5rem;
+   z-index: 1
```

#### 98. `bundles/bloxd.io/main.css` (Changed code · before: `L9194-L9196` → after: `L9376-L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9376-L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9376-L9377) · [Before (L9194-L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9194-L9196)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage {
-   align-items: stretch;
-   align-self: center;
+ .StoreTile .StoreTileContent {
+   align-items: flex-start;
```

#### 99. `bundles/bloxd.io/main.css` (Changed code · before: `L9199-L9200` → after: `L9380-L9382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9380-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9380-L9382) · [Before (L9199-L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9199-L9200)

```diff
-   gap: .6rem;
-   padding: .5rem;
+   gap: .5rem;
+   min-width: 0;
+   padding: 1.2rem;
```

#### 100. `bundles/bloxd.io/main.css` (Changed code · before: `L9202` → after: `L9384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9384) · [Before (L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9202)

```diff
-   text-align: center
+   z-index: 3
```

#### 101. `bundles/bloxd.io/main.css` (Changed code · before: `L9205-L9207` → after: `L9387-L9390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9387-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9387-L9390) · [Before (L9205-L9207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9205-L9207)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage .SocialBarFriendsEmptyText {
-   color: #cfcfcf;
-   font-size: 1rem
+ .StoreTile .StoreTilePitch {
+   color: #fde9b5;
+   font-size: 1.5rem;
+   font-weight: 800
```

#### 102. `bundles/bloxd.io/main.css` (Changed code · before: `L9210-L9214` → after: `L9393-L9396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9393-L9396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9393-L9396) · [Before (L9210-L9214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9210-L9214)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter {
-   box-sizing: border-box;
-   flex: 0 0 auto;
-   padding-bottom: calc(.8rem + var(--notchBottom));
-   width: 100%
+ .StoreTile .StoreTileMeta {
+   color: #f2f2f2;
+   font-size: 1.3rem;
+   font-weight: 800
```

#### 103. `bundles/bloxd.io/main.css` (Changed code · before: `L9217-L9219` → after: `L9399-L9400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9399-L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9399-L9400) · [Before (L9217-L9219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9217-L9219)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions {
-   flex: 0 0 auto;
-   width: 100%
+ .StoreTile .StoreTileMeta .StoreTileOwned {
+   color: #36e785
```

#### 104. `bundles/bloxd.io/main.css` (Changed code · before: `L9222-L9224` → after: `L9403-L9404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9403-L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9403-L9404) · [Before (L9222-L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9222-L9224)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner {
-   align-items: stretch;
-   box-sizing: border-box;
+ .StoreTile .StoreTileActions {
+   align-items: center;
```

#### 105. `bundles/bloxd.io/main.css` (Changed code · before: `L9226-L9229` → after: `L9406-L9408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9406-L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9406-L9408) · [Before (L9226-L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9226-L9229)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   padding: 0 .5rem .6rem;
-   width: 100%
+   flex-wrap: wrap;
+   gap: .6rem 1.2rem;
+   max-width: 100%
```

#### 106. `bundles/bloxd.io/main.css` (Changed code · before: `L9232-L9234` → after: `L9411-L9414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9411-L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9411-L9414) · [Before (L9232-L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9232-L9234)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner.SocialBarActionsDisabled {
-   filter: brightness(50%);
-   pointer-events: none
+ .StoreTileNote {
+   color: #fde9b5;
+   font-size: 1.25rem;
+   font-weight: 800
```

#### 107. `bundles/bloxd.io/main.css` (Changed code · before: `L9237-L9242` → after: `L9417-L9418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9417-L9418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9417-L9418) · [Before (L9237-L9242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9237-L9242)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow {
-   align-items: stretch;
-   display: flex;
-   gap: .5rem;
-   min-width: 0;
-   position: relative
+ .StoreTileNote.StoreTileNoteGift {
+   color: #f8b8d3
```

#### 108. `bundles/bloxd.io/main.css` (Changed code · before: `L9245-L9250` → after: `L9421-L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9421-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9421-L9422) · [Before (L9245-L9250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9245-L9250)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarShopDealTag {
-   bottom: calc(100% - .6rem);
-   pointer-events: none;
-   position: absolute;
-   right: 0;
-   z-index: 2
+ .StoreTileNote.StoreTileNoteError {
+   color: #ff8a80
```

#### 109. `bundles/bloxd.io/main.css` (Changed code · before: `L9253-L9257` → after: `L9425-L9434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9425-L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9425-L9434) · [Before (L9253-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9253-L9257)

```diff
- @supports(overflow-x:clip) {
-   @media(pointer:coarse) {
-     .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow:not(:empty) {
-       margin-bottom: max(0px, (44px - 2.4rem)/2 - .5rem)
-     }
+ .StoreTileNote.StoreManageSubscription {
+   color: #85baff;
+   position: relative
+ }
+ 
+ @media(pointer:coarse) {
+   .StoreTileNote.StoreManageSubscription:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 110. `bundles/bloxd.io/main.css` (Changed code · before: `L9261-L9265` → after: `L9438-L9441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9438-L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9438-L9441) · [Before (L9261-L9265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9261-L9265)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarActionButton {
-   flex: 1 1;
-   font-size: 1rem;
-   min-width: 0;
-   position: relative
+ @media(hover:hover) {
+   .StoreTileNote.StoreManageSubscription:hover {
+     color: #f2f2f2
+   }
```

#### 111. `bundles/bloxd.io/main.css` (Changed code · before: `L9268-L9274` → after: `L9444-L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9444-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9444-L9446) · [Before (L9268-L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9268-L9274)

```diff
- @supports(overflow-x:clip) {
-   @media(pointer:coarse) {
-     .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarActionButton:before {
-       content: "";
-       inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-       position: absolute
-     }
+ .StoreTileNote.StoreManageSubscription.pad-focused {
+   color: #f2f2f2
+ }
```

#### 112. `bundles/bloxd.io/main.css` (Changed code · before: `L9276-L9278` → after: `L9448-L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9448-L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9448-L9450) · [Before (L9276-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9276-L9278)

```diff
-     .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarActionButton {
-       overflow-x: clip
-     }
+ @media(hover:none) {
+   .StoreTileNote.StoreManageSubscription:active {
+     color: #f2f2f2
```

#### 113. `bundles/bloxd.io/main.css` (Changed code · before: `L9282-L9291` → after: `L9454-L9459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9454-L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9454-L9459) · [Before (L9282-L9291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9282-L9291)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionButton {
-   align-items: center;
-   box-shadow: none;
-   box-sizing: border-box;
-   display: flex;
-   font-size: 1.2rem;
-   gap: .5rem;
-   height: 2.4rem;
-   justify-content: center;
-   overflow-x: hidden;
+ .StoreTileTitle {
+   font-size: 2.4rem;
+   font-weight: 900;
+   line-height: 1.3;
+   max-width: 100%;
+   overflow: hidden;
```

#### 114. `bundles/bloxd.io/main.css` (Changed code · before: `L9296-L9303` → after: `L9465-L9469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9465-L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9465-L9469) · [Before (L9296-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9296-L9303)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopDot {
-   background-color: #e34f4f;
-   height: .6rem;
-   pointer-events: none;
-   position: absolute;
-   right: .3rem;
-   top: .3rem;
-   width: .6rem
+ .StoreSuperRankTitle {
+   align-items: center;
+   color: #fcd373;
+   display: inline-flex;
+   gap: .5rem
```

#### 115. `bundles/bloxd.io/main.css` (Changed code · before: `L9306-L9308` → after: `L9472-L9481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9472-L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9472-L9481) · [Before (L9306-L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9306-L9308)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopDot.SocialBarShopDotLow {
-   bottom: .3rem;
-   top: auto
+ .StoreChip {
+   font-size: 1.15rem;
+   font-weight: 900;
+   letter-spacing: .04em;
+   max-width: 100%;
+   overflow: hidden;
+   padding: .2rem .6rem;
+   text-overflow: ellipsis;
+   text-transform: uppercase;
+   white-space: nowrap
```

#### 116. `bundles/bloxd.io/main.css` (Changed code · before: `L9311-L9313` → after: `L9484-L9489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9484-L9489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9484-L9489) · [Before (L9311-L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9311-L9313)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow.SocialBarActionsRowDeal .SocialBarActionButton {
-   height: auto;
-   min-height: 3.1rem
+ .StoreChip.StoreChipGift {
+   text-wrap: balance;
+   background-color: #f38ab6;
+   color: #4a0634;
+   line-height: 1.25;
+   white-space: normal
```

#### 117. `bundles/bloxd.io/main.css` (Changed code · before: `L9316-L9321` → after: `L9492-L9493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9492-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9492-L9493) · [Before (L9316-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9316-L9321)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopLabel {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: .1rem;
-   line-height: 1.1;
+ .StoreCta {
+   max-width: 100%;
```

#### 118. `bundles/bloxd.io/main.css` (Changed code · before: `L9325-L9334` → after: `L9497-L9498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9497-L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9497-L9498) · [Before (L9325-L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9325-L9334)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopLabel .SocialBarShopLine {
-   align-items: center;
-   display: flex;
-   gap: .5rem
- }
- 
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow {
-   display: flex;
-   justify-content: flex-end;
-   margin-top: .3rem
+ .StoreCta.StoreCtaHighlight {
+   animation: loginResumeHighlight .8s ease-in-out 3
```

#### 119. `bundles/bloxd.io/main.css` (Changed code · before: `L9337-L9341` → after: `L9501-L9502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9501-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9501-L9502) · [Before (L9337-L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9337-L9341)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow .SocialBarDealChipButton {
-   background: none;
-   border: none;
-   cursor: pointer;
-   padding: 0
+ .StoreCta.StoreCtaLabelFirst .NewButton .ButtonBody {
+   flex-direction: row
```

#### 120. `bundles/bloxd.io/main.css` (Changed code · before: `L9344-L9349` → after: `L9505-L9506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9505-L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9505-L9506) · [Before (L9344-L9349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9344-L9349)

```diff
- @media(pointer:coarse) {
-   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow .SocialBarDealChipButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StoreCta.StoreCtaLabelFirst .NewButton .ButtonBody .StoreCtaPrice {
+   order: 0
```

#### 121. `bundles/bloxd.io/main.css` (Changed code · before: `L9352-L9353` → after: `L9509-L9510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9509-L9510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9509-L9510) · [Before (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9352-L9353)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .HomeLinkButtons {
-   padding: 0 .5rem
+ .StoreCta.StoreCtaLabelFirst .NewButton .ButtonBody .StoreCtaIcon {
+   flex-shrink: 0
```

#### 122. `bundles/bloxd.io/main.css` (Changed code · before: `L9356-L9359` → after: `L9513-L9516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9513-L9516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9513-L9516) · [Before (L9356-L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9356-L9359)

```diff
- .OwnProfilePreview {
-   gap: .5rem;
-   padding: .8rem .5rem;
-   width: 100%
+ .StoreCta .NewButton {
+   font-size: 1.5rem;
+   font-weight: 800;
+   max-width: 100%
```

#### 123. `bundles/bloxd.io/main.css` (Changed code · before: `L9362-L9364` → after: `L9519-L9520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9519-L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9519-L9520) · [Before (L9362-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9362-L9364)

```diff
- .OwnProfilePreview,
- .OwnProfilePreview .OwnProfilePreviewCard {
-   align-items: stretch;
+ .StoreCta .NewButton .ButtonBody {
+   align-items: center;
```

#### 124. `bundles/bloxd.io/main.css` (Changed code · before: `L9367` → after: `L9523-L9532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9523-L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9523-L9532) · [Before (L9367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9367)

```diff
-   flex-direction: column
+   flex-direction: row-reverse;
+   flex-wrap: wrap;
+   gap: 1rem .5rem;
+   height: calc(1.3em + 1rem);
+   justify-content: center;
+   line-height: 1.3;
+   min-width: 0;
+   overflow: hidden;
+   padding: .5rem 1.2rem;
+   white-space: nowrap
```

#### 125. `bundles/bloxd.io/main.css` (Changed code · before: `L9370-L9374` → after: `L9535-L9536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9535-L9536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9535-L9536) · [Before (L9370-L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9370-L9374)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard {
-   background-color: rgba(57, 73, 128, .4);
-   border: .2rem solid hsla(0, 0%, 95%, .2);
-   border-radius: 0;
-   cursor: pointer;
+ .StoreCta .StoreCtaLabel {
+   max-width: 100%;
```

#### 126. `bundles/bloxd.io/main.css` (Changed code · before: `L9376` → after: `L9538-L9540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9538-L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9538-L9540) · [Before (L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9376)

```diff
-   transition: background-color .2s
+   overflow: hidden;
+   padding: 2px;
+   text-overflow: ellipsis
```

#### 127. `bundles/bloxd.io/main.css` (Changed code · before: `L9379-L9386` → after: `L9543-L9550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9543-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9543-L9550) · [Before (L9379-L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9379-L9386)

```diff
- @media(hover:hover) {
-   .OwnProfilePreview .OwnProfilePreviewCard:hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
- 
-   .OwnProfilePreview .OwnProfilePreviewCard:hover .OwnProfilePreviewSettings {
-     color: #f2f2f2
-   }
+ .StoreCta .StoreCtaLabelPending {
+   background-color: rgba(26, 31, 46, .3);
+   display: inline-block;
+   height: .8em;
+   overflow: hidden;
+   position: relative;
+   vertical-align: middle;
+   width: 3em
```

#### 128. `bundles/bloxd.io/main.css` (Changed code · before: `L9389-L9390` → after: `L9553-L9562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9553-L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9553-L9562) · [Before (L9389-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9389-L9390)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .StoreCta .StoreCtaLabelPending:after {
+   animation: loadingShimmer 1.8s ease-in-out infinite;
+   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+   content: "";
+   height: 100%;
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   width: 300%
```

#### 129. `bundles/bloxd.io/main.css` (Changed code · before: `L9393-L9394` → after: `L9565-L9567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9565-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9565-L9567) · [Before (L9393-L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9393-L9394)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard.pad-focused .OwnProfilePreviewSettings {
-   color: #f2f2f2
+ .StoreCta .StoreCtaLabelPending[data-off-screen]:after,
+ html[data-app-covered] .WholeAppWrapper .StoreCta .StoreCtaLabelPending:after {
+   animation-play-state: paused
```

#### 130. `bundles/bloxd.io/main.css` (Changed code · before: `L9397-L9399` → after: `L9570-L9574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9570-L9574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9570-L9574) · [Before (L9397-L9399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9397-L9399)

```diff
- @media(hover:none) {
-   .OwnProfilePreview .OwnProfilePreviewCard:active {
-     background-color: rgba(57, 73, 128, .6)
+ @media(prefers-reduced-motion:reduce) {
+   .StoreCta .StoreCtaLabelPending {
+     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+     background-repeat: no-repeat;
+     background-size: 300% 100%
```

#### 131. `bundles/bloxd.io/main.css` (Changed code · before: `L9402-L9403` → after: `L9577-L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9577-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9577-L9578) · [Before (L9402-L9403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9402-L9403)

```diff
-   .OwnProfilePreview .OwnProfilePreviewCard:active .OwnProfilePreviewSettings {
-     color: #f2f2f2
+   .StoreCta .StoreCtaLabelPending:after {
+     display: none
```

#### 132. `bundles/bloxd.io/main.css` (Changed code · before: `L9407-L9409` → after: `L9582-L9584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9582-L9584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9582-L9584) · [Before (L9407-L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9407-L9409)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard[data-pressing] {
-   border-color: #ffb914;
-   transition: none
+ .StoreCta .StoreCtaPrice {
+   flex-shrink: 0;
+   order: -1
```

#### 133. `bundles/bloxd.io/main.css` (Changed code · before: `L9412-L9414` → after: `L9587-L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9587-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9587-L9591) · [Before (L9412-L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9412-L9414)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard[data-pressing] .ProfilePreview .OwnProfilePreviewSettings {
-   color: #ffb914;
-   transition: none
+ .StoreCta .StoreCtaLead,
+ .StoreCta .StoreCtaPrice {
+   align-items: center;
+   display: flex;
+   gap: .5rem
```

#### 134. `bundles/bloxd.io/main.css` (Changed code · before: `L9417-L9421` → after: `L9594-L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9594-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9594-L9598) · [Before (L9417-L9421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9417-L9421)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview {
-   background-color: transparent;
-   cursor: inherit;
-   font-size: 1.2rem;
-   min-width: 0
+ .StoreSuperRankTile {
+   background: radial-gradient(circle at 78% 40%, rgba(255, 214, 102, .5), transparent 55%), linear-gradient(135deg, #3d2a00, #6e4800 50%, #745309);
+   border-color: #b6830e;
+   flex-shrink: 0;
+   height: 19rem
```

#### 135. `bundles/bloxd.io/main.css` (Changed code · before: `L9424-L9427` → after: `L9601-L9615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9601-L9615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9601-L9615) · [Before (L9424-L9427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9424-L9427)

```diff
- @media(hover:hover) {
-   .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview:hover {
-     background-color: transparent
-   }
+ .StoreSuperRankTile .StoreSuperRankArt {
+   -ms-interpolation-mode: nearest-neighbor;
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: contain;
+   bottom: 4%;
+   filter: drop-shadow(0 .4rem .4rem rgba(0, 0, 0, .4));
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   position: absolute;
+   right: 3%;
+   top: 8%;
+   width: 38%
```

#### 136. `bundles/bloxd.io/main.css` (Changed code · before: `L9430-L9431` → after: `L9618-L9619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9618-L9619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9618-L9619) · [Before (L9430-L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9430-L9431)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview.pad-focused {
-   background-color: transparent
+ .StoreSuperRankTile .StoreTileContent {
+   max-width: 62%
```

#### 137. `bundles/bloxd.io/main.css` (Changed code · before: `L9434-L9437` → after: `L9622-L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9622-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9622-L9623) · [Before (L9434-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9434-L9437)

```diff
- @media(hover:none) {
-   .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview:active {
-     background-color: transparent
-   }
+ .StoreSuperRankTile .StoreTileTitle {
+   font-size: 3rem
```

#### 138. `bundles/bloxd.io/main.css` (Changed code · before: `L9440-L9441` → after: `L9626-L9635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9626-L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9626-L9635) · [Before (L9440-L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9440-L9441)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .ProfilePreviewStatusDot {
-   display: none
+ .StorePerks {
+   grid-gap: .4rem 2rem;
+   display: grid;
+   font-size: 1.5rem;
+   font-weight: 800;
+   gap: .4rem 2rem;
+   grid-template-columns: repeat(2, max-content);
+   list-style: none;
+   margin: 0;
+   padding: 0
```

#### 139. `bundles/bloxd.io/main.css` (Changed code · before: `L9444` → after: `L9638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9638) · [Before (L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9444)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .OwnProfilePreviewSettings {
+ .StorePerks li {
```

#### 140. `bundles/bloxd.io/main.css` (Changed code · before: `L9448-L9451` → after: `L9641-L9642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9641-L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9641-L9642) · [Before (L9448-L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9448-L9451)

```diff
-   font-size: 1.3rem;
-   justify-content: center;
-   padding: 0 .7rem;
-   transition: color .2s
+   gap: .5rem;
+   white-space: nowrap
```

#### 141. `bundles/bloxd.io/main.css` (Changed code · before: `L9454-L9459` → after: `L9645-L9646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9645-L9646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9645-L9646) · [Before (L9454-L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9454-L9459)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .OwnProfilePreviewLoginWarning {
-   align-items: center;
-   background-color: rgba(255, 185, 20, .3);
-   border-top: .2rem solid hsla(0, 0%, 95%, .2);
-   display: flex;
-   min-width: 0
+ .StorePerks li svg {
+   color: #36e785
```

#### 142. `bundles/bloxd.io/main.css` (Changed code · before: `L9462-L9464` → after: `L9649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9649) · [Before (L9462-L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9462-L9464)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .OwnProfilePreviewLoginWarning .OwnProfilePreviewLoginWarningIcon {
-   align-items: center;
-   color: #fcd373;
+ .StoreSuperRankMeterArea {
```

#### 143. `bundles/bloxd.io/main.css` (Changed code · before: `L9466-L9469` → after: `L9651-L9653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9651-L9653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9651-L9653) · [Before (L9466-L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9466-L9469)

```diff
-   flex-shrink: 0;
-   font-size: 1.1rem;
-   justify-content: center;
-   padding: .4rem .6rem
+   flex-direction: column;
+   gap: .3rem;
+   width: min(100%, 24rem)
```

#### 144. `bundles/bloxd.io/main.css` (Changed code · before: `L9472-L9476` → after: `L9656-L9660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9656-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9656-L9660) · [Before (L9472-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9472-L9476)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .OwnProfilePreviewLoginWarning .OwnProfilePreviewLoginWarningText {
-   font-size: 1rem;
-   line-height: 1.2;
-   min-width: 0;
-   padding: .4rem .6rem .4rem 0
+ .StoreSuperRankMeterArea .StoreSuperRankDaysLeft {
+   color: #fff3c4;
+   font-size: 1.5rem;
+   font-weight: 800;
+   line-height: 1.2
```

#### 145. `bundles/bloxd.io/main.css` (Changed code · before: `L9479-L9480` → after: `L9663-L9666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9663-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9663-L9666) · [Before (L9479-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9479-L9480)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading {
-   pointer-events: none
+ .StoreSuperRankMeterArea .StoreSuperRankMeter {
+   background-color: rgba(0, 0, 0, .4);
+   height: .8rem;
+   overflow: hidden
```

#### 146. `bundles/bloxd.io/main.css` (Changed code · before: `L9483-L9484` → after: `L9669-L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9669-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9669-L9672) · [Before (L9483-L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9483-L9484)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewCard {
-   cursor: default
+ .StoreSuperRankMeterArea .StoreSuperRankMeter i {
+   background: linear-gradient(90deg, #fcd373, #ffb914);
+   display: block;
+   height: 100%
```

#### 147. `bundles/bloxd.io/main.css` (Changed code · before: `L9487-L9488` → after: `L9675-L9693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9675-L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9675-L9693) · [Before (L9487-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9487-L9488)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonRow {
-   align-items: center;
+ .StoreSuperRankMeterArea.StoreSuperRankMeterUrgent .StoreSuperRankDaysLeft {
+   color: #ffd2d2
+ }
+ 
+ .StoreSuperRankMeterArea.StoreSuperRankMeterUrgent .StoreSuperRankMeter i {
+   background: linear-gradient(90deg, #fc6464, #e34f4f)
+ }
+ 
+ .StoreSuperRankTile.StoreSuperRankTileUrgent {
+   border-color: #fc6464
+ }
+ 
+ .StoreSuperRankTile.StoreSuperRankTileUrgent .StoreSuperRankEnding {
+   color: #ffe1e1;
+   max-width: 40rem
+ }
+ ... (3 more added lines; see GitHub link above)
```

#### 148. `bundles/bloxd.io/main.css` (Changed code · before: `L9490-L9492` → after: `L9695-L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9695-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9695-L9699) · [Before (L9490-L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9490-L9492)

```diff
-   gap: .6rem;
-   min-height: 3.24rem;
-   padding: 0 .7rem
+   inset: .4rem .4rem 0 .4rem;
+   justify-content: center;
+   pointer-events: none;
+   position: absolute;
+   z-index: 1
```

#### 149. `bundles/bloxd.io/main.css` (Changed code · before: `L9495-L9500` → after: `L9702-L9707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9702-L9707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9702-L9707) · [Before (L9495-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9495-L9500)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonAvatar,
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonName,
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonSettings {
-   animation: ownProfilePreviewSkeletonPulse 1.5s ease-in-out infinite alternate;
-   background-color: hsla(0, 0%, 95%, .15);
-   border-radius: 0
+ .StorePackTile .StorePackCharacters .StorePackCharacter {
+   aspect-ratio: 1/2;
+   flex: 0 1 auto;
+   height: 75%;
+   margin-left: -1.5rem;
+   min-width: 0
```

#### 150. `bundles/bloxd.io/main.css` (Changed code · before: `L9503` → after: `L9710-L9712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9710-L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9710-L9712) · [Before (L9503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9503)

```diff
- @media(prefers-reduced-motion:reduce) {
+ .StorePackTile .StorePackCharacters .StorePackCharacter:first-child {
+   margin-left: 0
+ }
```

#### 151. `bundles/bloxd.io/main.css` (Changed code · before: `L9505-L9509` → after: `L9714-L9723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9714-L9723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9714-L9723) · [Before (L9505-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9505-L9509)

```diff
-   .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonAvatar,
-   .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonName,
-   .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonSettings {
-     animation: none
-   }
+ .StorePackTile .StorePackCharacters .StorePackCharacter {
+   -ms-interpolation-mode: nearest-neighbor;
+   background-position: top;
+   background-repeat: no-repeat;
+   background-size: contain;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   transition: translate .15s
```

#### 152. `bundles/bloxd.io/main.css` (Changed code · before: `L9512-L9514` → after: `L9726-L9727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9726-L9727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9726-L9727) · [Before (L9512-L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9512-L9514)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonAvatar {
-   flex: 0 0 2.4rem;
-   height: 2.4rem
+ .StorePackTile.StorePackTileUncommon {
+   border-color: rgba(29, 208, 109, .6)
```

#### 153. `bundles/bloxd.io/main.css` (Changed code · before: `L9517-L9519` → after: `L9730-L9731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9730-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9730-L9731) · [Before (L9517-L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9517-L9519)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonName {
-   height: 1rem;
-   width: 45%
+ .StorePackTile.StorePackTileRare {
+   border-color: rgba(79, 148, 241, .6)
```

#### 154. `bundles/bloxd.io/main.css` (Changed code · before: `L9522-L9525` → after: `L9734-L9735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9734-L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9734-L9735) · [Before (L9522-L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9522-L9525)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonSettings {
-   flex: 0 0 1.3rem;
-   height: 1.3rem;
-   margin-left: auto
+ .StorePackTile.StorePackTileEpic {
+   border-color: rgba(173, 80, 227, .7)
```

#### 155. `bundles/bloxd.io/main.css` (Changed code · before: `L9528-L9530` → after: `L9738-L9745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9738-L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9738-L9745) · [Before (L9528-L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9528-L9530)

```diff
- @keyframes ownProfilePreviewSkeletonPulse {
-   0% {
-     opacity: .45
+ @supports(overflow-clip-margin:1px) {
+ 
+   .StorePackTile.StorePackTileLegendary:not(.StoreTileGift),
+   .StorePackTile.StorePackTileMythic:not(.StoreTileGift),
+   .StorePackTile.StorePackTileUltra:not(.StoreTileGift) {
+     overflow-clip-margin: 1px;
+     border-color: #5f4178;
+     overflow: clip
```

#### 156. `bundles/bloxd.io/main.css` (Changed code · before: `L9533-L9534` → after: `L9748-L9759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9748-L9759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9748-L9759) · [Before (L9533-L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9533-L9534)

```diff
-   to {
-     opacity: 1
+   .StorePackTile.StorePackTileLegendary:not(.StoreTileGift):not(:focus-visible):after,
+   .StorePackTile.StorePackTileLegendary:not(.StoreTileGift):not(:focus-visible):before,
+   .StorePackTile.StorePackTileMythic:not(.StoreTileGift):not(:focus-visible):after,
+   .StorePackTile.StorePackTileMythic:not(.StoreTileGift):not(:focus-visible):before,
+   .StorePackTile.StorePackTileUltra:not(.StoreTileGift):not(:focus-visible):after,
+   .StorePackTile.StorePackTileUltra:not(.StoreTileGift):not(:focus-visible):before {
+     animation: premiumBorderSecond 4s linear infinite;
+     content: "";
+     inset: 0;
+     outline: 1px solid #325a5f;
+     pointer-events: none;
+     position: absolute
```

#### 157. `bundles/bloxd.io/main.css` (Changed code · before: `L9538-L9548` → after: `L9762-L9780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9762-L9780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9762-L9780) · [Before (L9538-L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9538-L9548)

```diff
- .ProfilePreview {
-   align-items: stretch;
-   border-radius: 0;
-   cursor: pointer;
-   display: flex;
-   font-size: 1rem;
-   justify-content: flex-start;
-   min-width: 0;
-   overflow: visible;
-   position: relative;
-   transition: opacity .3s
+   .StorePackTile.StorePackTileLegendary:not(.StoreTileGift):not(:focus-visible):after,
+   .StorePackTile.StorePackTileMythic:not(.StoreTileGift):not(:focus-visible):after,
+   .StorePackTile.StorePackTileUltra:not(.StoreTileGift):not(:focus-visible):after {
+     animation-name: premiumBorderThird;
+     outline-color: #ffb914
+   }
+ 
+   .StorePackTile.StorePackTileLegendary:not(.StoreTileGift):focus-visible,
+   .StorePackTile.StorePackTileMythic:not(.StoreTileGift):focus-visible,
+   .StorePackTile.StorePackTileUltra:not(.StoreTileGift):focus-visible {
+     animation: premiumBorderCycle 4s linear infinite;
+     overflow: hidden
+   }
+ 
+   .StorePackTile.StorePackTileLegendary:not(.StoreTileGift) .StorePackCharacters,
+   .StorePackTile.StorePackTileMythic:not(.StoreTileGift) .StorePackCharacters,
+ ... (3 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/main.css` (Changed code · before: `L9551-L9553` → after: `L9783-L9788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9783-L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9783-L9788) · [Before (L9551-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9551-L9553)

```diff
- @media(hover:hover) {
-   .ProfilePreview:hover {
-     background-color: rgba(57, 73, 128, .6)
+ @supports not (overflow-clip-margin:1px) {
+ 
+   .StorePackTile.StorePackTileLegendary:not(.StoreTileGift),
+   .StorePackTile.StorePackTileMythic:not(.StoreTileGift),
+   .StorePackTile.StorePackTileUltra:not(.StoreTileGift) {
+     animation: premiumBorderCycle 4s linear infinite
```

#### 159. `bundles/bloxd.io/main.css` (Changed code · before: `L9557-L9558` → after: `L9792-L9793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9792-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9792-L9793) · [Before (L9557-L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9557-L9558)

```diff
- .ProfilePreview.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .StorePackTile .StoreTileTitle {
+   text-shadow: -2px -2px 0 #22283b, -2px -1px 0 #22283b, -2px 0 0 #22283b, -2px 1px 0 #22283b, -2px 2px 0 #22283b, -1px -2px 0 #22283b, -1px -1px 0 #22283b, -1px 0 0 #22283b, -1px 1px 0 #22283b, -1px 2px 0 #22283b, 0 -2px 0 #22283b, 0 -1px 0 #22283b, 0 0 0 #22283b, 0 1px 0 #22283 … [truncated]
```

#### 160. `bundles/bloxd.io/main.css` (Changed code · before: `L9561-L9564` → after: `L9796-L9798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9796-L9798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9796-L9798) · [Before (L9561-L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9561-L9564)

```diff
- @media(hover:none) {
-   .ProfilePreview:active {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .StorePackTile .StoreTileTitle .svg-inline--fa,
+ .StorePackTile .StoreTileTitle.svg-inline--fa {
+   paint-order: stroke fill
```

#### 161. `bundles/bloxd.io/main.css` (Changed code · before: `L9567-L9574` → after: `L9801-L9806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9801-L9806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9801-L9806) · [Before (L9567-L9574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9567-L9574)

```diff
- .ProfilePreview .ProfilePreviewBackground {
-   border-radius: inherit;
-   font-size: .5em;
-   inset: 0;
-   opacity: .6;
-   pointer-events: none;
-   position: absolute;
-   z-index: 0
+ .StorePackTile .StoreTileTitle .svg-inline--fa path:only-of-type,
+ .StorePackTile .StoreTileTitle.svg-inline--fa path:only-of-type {
+   stroke: #22283b;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 4px;
+   stroke-linejoin: round
```

#### 162. `bundles/bloxd.io/main.css` (Changed code · before: `L9577-L9583` → after: `L9809-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9809-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9809-L9813) · [Before (L9577-L9583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9577-L9583)

```diff
- .ProfilePreview .ProfilePreviewBackground:after {
-   background-color: rgba(0, 0, 0, .5);
-   border-radius: inherit;
-   content: "";
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .StorePackTile.StorePackTileOwned .PackBackground,
+ .StorePackTile.StorePackTileOwned .StorePackCharacters,
+ .StorePackTile.StorePackTileRecipientOwns .PackBackground,
+ .StorePackTile.StorePackTileRecipientOwns .StorePackCharacters {
+   filter: saturate(.45) brightness(.7)
```

#### 163. `bundles/bloxd.io/main.css` (Changed code · before: `L9586-L9595` → after: `L9816-L9818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9816-L9818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9816-L9818) · [Before (L9586-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9586-L9595)

```diff
- .ProfilePreview .ProfilePreviewLeft {
-   border-radius: 0;
-   box-sizing: border-box;
-   flex-shrink: 0;
-   height: 2.7em;
-   pointer-events: none;
-   position: relative;
-   transform: translateY(-.5em);
-   width: 2.7em;
-   z-index: 1
+ .StoreDetailView {
+   max-width: none;
+   padding: 0
```

#### 164. `bundles/bloxd.io/main.css` (Changed code · before: `L9598-L9607` → after: `L9821-L9823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9821-L9823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9821-L9823) · [Before (L9598-L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9598-L9607)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFPHat {
-   align-items: flex-end;
-   display: flex;
-   height: auto;
-   justify-content: center;
-   left: 0;
-   position: absolute;
-   top: .3em;
-   transform: translateY(calc(-100% + .15em));
-   width: 100%
+ .StoreDetailView.StoreGift .StoreSuperRankDetail .StoreDetailHeader {
+   background: linear-gradient(90deg, rgba(243, 138, 182, .6), rgba(243, 138, 182, .2));
+   border-bottom: .2rem solid #f38ab6
```

#### 165. `bundles/bloxd.io/main.css` (Changed code · before: `L9610-L9614` → after: `L9826-L9831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9826-L9831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9826-L9831) · [Before (L9610-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9610-L9614)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFP {
-   align-items: center;
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: contain;
+ .StoreDetailView.StoreGift .StoreSuperRankDetail .StoreSuperRankDetailBody {
+   background: radial-gradient(circle at 100% 0, rgba(243, 138, 182, .22), transparent 55%)
+ }
+ 
+ .StoreSuperRankDetail {
+   background: radial-gradient(circle at 78% 40%, rgba(255, 214, 102, .5), transparent 55%), linear-gradient(135deg, #3d2a00, #6e4800 50%, #745309);
```

#### 166. `bundles/bloxd.io/main.css` (Changed code · before: `L9616` → after: `L9833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9833) · [Before (L9616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9616)

```diff
-   font-size: 1.8em;
+   flex-direction: column;
```

#### 167. `bundles/bloxd.io/main.css` (Changed code · before: `L9618` → after: `L9835-L9836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9835-L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9835-L9836) · [Before (L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9618)

```diff
-   justify-content: center;
+   min-height: 0;
+   overflow: hidden;
```

#### 168. `bundles/bloxd.io/main.css` (Changed code · before: `L9622-L9624` → after: `L9840-L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9840-L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9840-L9848) · [Before (L9622-L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9622-L9624)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFP .svg-inline--fa {
-   color: #cfcfcf;
-   font-size: .83em
+ .StoreSuperRankDetail .StoreDetailHeader {
+   grid-gap: 2rem;
+   align-items: center;
+   background-color: rgba(48, 58, 89, .35);
+   display: grid;
+   flex-shrink: 0;
+   gap: 2rem;
+   grid-template-columns: 1fr auto 1fr;
+   padding: .6rem 1rem
```

#### 169. `bundles/bloxd.io/main.css` (Changed code · before: `L9627-L9628` → after: `L9851-L9854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9851-L9854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9851-L9854) · [Before (L9627-L9628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9627-L9628)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFP .ProfilePicture {
-   z-index: 1
+ .StoreSuperRankDetail .StoreDetailHeader .StoreDetailBackButton {
+   font-size: 2rem;
+   justify-self: flex-start;
+   position: relative
```

#### 170. `bundles/bloxd.io/main.css` (Changed code · before: `L9631-L9634` → after: `L9857-L9926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9857-L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9857-L9926) · [Before (L9631-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9631-L9634)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewStatusDot {
-   border: .2em solid #394980;
-   bottom: 0;
-   height: .6em;
+ @media(pointer:coarse) {
+   .StoreSuperRankDetail .StoreDetailHeader .StoreDetailBackButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
+ }
+ 
+ .StoreSuperRankDetail .StoreDetailHeader .StoreDetailRecipient {
+   background-color: #f38ab6;
+   color: #4a0634;
+   font-size: 1.6rem;
+   font-weight: 900;
+   justify-self: flex-end;
+   min-width: 0;
+   overflow: hidden;
+ ... (54 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/main.css` (Changed code · before: `L9636-L9638` → after: `L9928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9928) · [Before (L9636-L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9636-L9638)

```diff
-   right: -.3em;
-   width: .6em;
-   z-index: 2
+   width: 100%
```

#### 172. `bundles/bloxd.io/main.css` (Changed code · before: `L9641` → after: `L9931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9931) · [Before (L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9641)

```diff
- .ProfilePreview .ProfilePreviewTrailing {
+ .StoreSuperRankDetail .StoreSuperRankVideo .StoreSuperRankPlay {
```

#### 173. `bundles/bloxd.io/main.css` (Changed code · before: `L9644-L9647` → after: `L9934-L9937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9934-L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9934-L9937) · [Before (L9644-L9647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9644-L9647)

```diff
-   flex-shrink: 0;
-   margin-left: auto;
-   position: relative;
-   z-index: 1
+   font-size: 2rem;
+   inset: 0;
+   justify-content: center;
+   position: absolute
```

#### 174. `bundles/bloxd.io/main.css` (Changed code · before: `L9650` → after: `L9940-L9953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9940-L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9940-L9953) · [Before (L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9650)

```diff
- .ProfilePreview .ProfilePreviewRight {
+ .StoreSuperRankDetail .StoreSuperRankVideo .StoreSuperRankPlay .NewButton {
+   overflow: visible
+ }
+ 
+ @media(pointer:coarse) {
+   .StoreSuperRankDetail .StoreSuperRankVideo .StoreSuperRankPlay .NewButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
+ }
+ 
+ .StoreSuperRankDetail .StoreSuperRankDetailSide {
+   align-items: flex-start;
```

#### 175. `bundles/bloxd.io/main.css` (Changed code · before: `L9653-L9658` → after: `L9956-L9959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9956-L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9956-L9959) · [Before (L9653-L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9653-L9658)

```diff
-   justify-content: space-around;
-   min-width: 0;
-   padding: 0 .5em;
-   pointer-events: none;
-   position: relative;
-   z-index: 1
+   gap: 1.5rem;
+   justify-content: center;
+   max-height: 100%;
+   min-width: 0
```

#### 176. `bundles/bloxd.io/main.css` (Changed code · before: `L9661-L9663` → after: `L9962-L9964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9962-L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9962-L9964) · [Before (L9661-L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9661-L9663)

```diff
- .ProfilePreview .ProfilePreviewRight .ProfilePreviewName {
-   font-size: 1em;
-   font-weight: 700
+ .StoreSuperRankDetail .StoreSuperRankDetailTable {
+   font-size: 1rem;
+   min-height: 0
```

#### 177. `bundles/bloxd.io/main.css` (Changed code · before: `L9666-L9671` → after: `L9967-L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9967-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9967-L9969) · [Before (L9666-L9671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9666-L9671)

```diff
- .ProfilePreview .ProfilePreviewRight .ProfilePreviewStatus {
-   font-size: .8em;
-   font-weight: 700;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .StoreCompact {
+   --storeGap: 0.6rem;
+   --storePad: 0.6rem
```

#### 178. `bundles/bloxd.io/main.css` (Changed code · before: `L9674-L9676` → after: `L9972-L9973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9972-L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9972-L9973) · [Before (L9674-L9676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9674-L9676)

```diff
- .ProfilePreview .ProfilePreviewRight .ProfilePreviewRightError {
-   color: #cfcfcf;
-   font-size: 1em
+ .StoreCompact .StoreRecipientStrip {
+   --stripHeight: 4.6rem
```

#### 179. `bundles/bloxd.io/main.css` (Changed code · before: `L9679-L9680` → after: `L9976-L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9976-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9976-L9978) · [Before (L9679-L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9679-L9680)

```diff
- .ProfilePreview.IsHomeScreen .ProfilePreviewLeft .ProfilePreviewStatusDot {
-   background-color: #4f94f1
+ .StoreCompact .StoreRecipientStrip .StoreRecipientMe,
+ .StoreCompact .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientSearchInput {
+   font-size: 1.5rem
```

#### 180. `bundles/bloxd.io/main.css` (Changed code · before: `L9683-L9684` → after: `L9981-L9983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9981-L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9981-L9983) · [Before (L9683-L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9683-L9684)

```diff
- .ProfilePreview.IsHomeScreen .ProfilePreviewStatus {
-   color: #4f94f1
+ .StoreCompact .StoreNotice {
+   font-size: 1.5rem;
+   padding: .3rem 1rem
```

#### 181. `bundles/bloxd.io/main.css` (Changed code · before: `L9687-L9689` → after: `L9986-L9989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9986-L9989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9986-L9989) · [Before (L9687-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9687-L9689)

```diff
- .ProfilePreview.IsInMatch .ProfilePreviewLeft .ProfilePreviewStatusDot,
- .ProfilePreview.IsPlaying .ProfilePreviewLeft .ProfilePreviewStatusDot {
-   background-color: #1dd06d
+ .StoreCompact .StoreChip,
+ .StoreCompact .StoreTile .StoreTileMeta,
+ .StoreCompact .StoreTileNote {
+   font-size: 1.5rem
```

#### 182. `bundles/bloxd.io/main.css` (Changed code · before: `L9692-L9693` → after: `L9992-L9994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9992-L9994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9992-L9994) · [Before (L9692-L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9692-L9693)

```diff
- .ProfilePreview.IsPlaying .ProfilePreviewStatus {
-   color: #1dd06d
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailBody {
+   gap: 2rem;
+   padding: .8rem 1.5rem
```

#### 183. `bundles/bloxd.io/main.css` (Changed code · before: `L9696-L9697` → after: `L9997-L9998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R9997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L9997-L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L9997-L9998) · [Before (L9696-L9697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9696-L9697)

```diff
- .ProfilePreview.IsInMatch .ProfilePreviewStatus {
-   color: #cfcfcf
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailSide {
+   gap: .8rem
```

#### 184. `bundles/bloxd.io/main.css` (Changed code · before: `L9700-L9701` → after: `L10001-L10002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10001-L10002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10001-L10002) · [Before (L9700-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9700-L9701)

```diff
- .ProfilePreview.IsOffline .ProfilePreviewLeft {
-   filter: brightness(60%)
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailTable {
+   font-size: 1.1rem
```

#### 185. `bundles/bloxd.io/main.css` (Changed code · before: `L9704-L9705` → after: `L10005-L10006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10005-L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10005-L10006) · [Before (L9704-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9704-L9705)

```diff
- .ProfilePreview.IsOffline .ProfilePreviewLeft .ProfilePreviewStatusDot {
-   background-color: #838383
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailTable .SuperRankPerksTable .TableTitle {
+   height: 3.2em
```

#### 186. `bundles/bloxd.io/main.css` (Changed code · before: `L9708-L9709` → after: `L10009-L10010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10009-L10010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10009-L10010) · [Before (L9708-L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9708-L9709)

```diff
- .ProfilePreview.IsOffline .ProfilePreviewLeft .ProfilePreviewStatus {
-   color: #a4a4a4
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailTable .SuperRankPerksTable .Perk {
+   padding: .2em .8em
```

#### 187. `bundles/bloxd.io/main.css` (Changed code · before: `L9712-L9713` → after: `L10013-L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10013-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10013-L10014) · [Before (L9712-L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9712-L9713)

```diff
- .ProfilePreview.IsOffline .ProfilePreviewRight {
-   filter: brightness(60%)
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailTable .SuperRankPerksTable tr:last-of-type .PerkContainer {
+   height: auto
```

#### 188. `bundles/bloxd.io/main.css` (Changed code · before: `L9716-L9724` → after: `L10017-L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10017-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10017-L10018) · [Before (L9716-L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9716-L9724)

```diff
- .PartyBar {
-   align-items: stretch;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   min-width: 0;
-   position: relative;
-   width: 100%
+ .StoreCompact .StoreSuperRankTile .StoreTilePitch {
+   display: none
```

#### 189. `bundles/bloxd.io/main.css` (Changed code · before: `L9727-L9740` → after: `L10021-L10023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10021-L10023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10021-L10023) · [Before (L9727-L9740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9727-L9740)

```diff
- .PartyBar .PartyBarOverlay {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .75);
-   display: flex;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   opacity: 1;
-   position: absolute;
-   text-align: center;
-   top: 0;
-   transition: opacity .3s;
-   width: 100%;
-   z-index: 3
+ .StoreCompact .StorePackGrid {
+   grid-auto-rows: 18rem;
+   grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr))
```

#### 190. `bundles/bloxd.io/main.css` (Changed code · before: `L9743-L9745` → after: `L10026-L10028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10026-L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10026-L10028) · [Before (L9743-L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9743-L9745)

```diff
- .PartyBar .PartyBarOverlay.PartyBarOverlayJoinOrCreate {
-   opacity: 0;
-   pointer-events: none
+ .StoreCompact .StoreTile .StoreTileContent {
+   gap: .4rem;
+   padding: .8rem
```

#### 191. `bundles/bloxd.io/main.css` (Changed code · before: `L9748-L9749` → after: `L10031-L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10031-L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10031-L10032) · [Before (L9748-L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9748-L9749)

```diff
- .PartyBar .PartyBarOverlay.PartyBarOverlayLoading {
-   font-size: 1rem
+ .StoreCompact .StoreTile .StoreTileTitle {
+   font-size: 2rem
```

#### 192. `bundles/bloxd.io/main.css` (Changed code · before: `L9752-L9757` → after: `L10035-L10036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10035-L10036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10035-L10036) · [Before (L9752-L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9752-L9757)

```diff
- .PartyBar .PartyBarOverlay.PartyBarOverlayError {
-   align-items: center;
-   color: #ff8a80;
-   font-size: 1.2rem;
-   font-weight: 700;
-   gap: .5rem
+ .StoreCompact .StoreSuperRankTile {
+   height: 17rem
```

#### 193. `bundles/bloxd.io/main.css` (Changed code · before: `L9760-L9762` → after: `L10039-L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10039-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10039-L10040) · [Before (L9760-L9762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9760-L9762)

```diff
- .PartyBar .PartyBarOverlay.PartyBarOverlayShowParty {
-   opacity: 0;
-   pointer-events: none
+ .StoreCompact .StoreSuperRankTile .StoreTileTitle {
+   font-size: 2.4rem
```

#### 194. `bundles/bloxd.io/main.css` (Changed code · before: `L9765-L9766` → after: `L10043-L10045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10043-L10045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10043-L10045) · [Before (L9765-L9766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9765-L9766)

```diff
- .PartyBar .PartyJoinCreate {
-   flex-direction: column
+ .StoreCompact .StorePackTile .StorePackCharacters .StorePackCharacter {
+   height: 60%;
+   margin-left: -1.2rem
```

#### 195. `bundles/bloxd.io/main.css` (Changed code · before: `L9769-L9774` → after: `L10048-L10049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10048-L10049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10048-L10049) · [Before (L9769-L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9769-L9774)

```diff
- .PartyBar .PartyJoinCreate,
- .PartyBar .PartyJoinCreate .PartyCodeEntryRow {
-   align-items: stretch;
-   display: flex;
-   gap: .5rem;
-   min-width: 0
+ .StoreCompact .StorePackTile .StorePackCharacters .StorePackCharacter:first-child {
+   margin-left: 0
```

#### 196. `bundles/bloxd.io/main.css` (Changed code · before: `L9777-L9782` → after: `L10052-L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10052-L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10052-L10053) · [Before (L9777-L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9777-L9782)

```diff
- .PartyBar .PartyJoinCreate .PartyCodeEntryRow .PartyCodeEntry {
-   align-items: stretch;
-   display: flex;
-   flex: 1 1 auto;
-   height: 2.4rem;
-   min-width: 0
+ .StoreCompact .StoreCta .NewButton {
+   font-size: 1.5rem
```

#### 197. `bundles/bloxd.io/main.css` (Changed code · before: `L9785-L9790` → after: `L10056-L10057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10056-L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10056-L10057) · [Before (L9785-L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9785-L9790)

```diff
- @media(pointer:coarse) {
-   .PartyBar .PartyJoinCreate .PartyCodeEntryRow .PartyCodeEntry {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StoreCompact .StoreCta .NewButton .ButtonBody {
+   padding: .4rem .8rem
```

#### 198. `bundles/bloxd.io/main.css` (Changed code · before: `L9793-L9804` → after: `L10060-L10061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10060-L10061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10060-L10061) · [Before (L9793-L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9793-L9804)

```diff
- .PartyBar .PartyJoinCreate .PartyCodeEntryRow .PartyCodeEntry .JoinPartyHashtag {
-   align-items: center;
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-bottom-left-radius: 0;
-   border-right: none;
-   border-top-left-radius: 0;
-   color: #cfcfcf;
-   display: flex;
-   font-size: 1.4rem;
-   justify-content: center;
-   padding: 0 .2rem 0 .6rem
+ .StoreSuperRankTileWithChip .StoreTilePitch {
+   display: none
```

#### 199. `bundles/bloxd.io/main.css` (Changed code · before: `L9807-L9815` → after: `L10064-L10066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10064-L10066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10064-L10066) · [Before (L9807-L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9807-L9815)

```diff
- .PartyBar .PartyJoinCreate .PartyCodeEntryRow .PartyCodeEntry .JoinPartyInput {
-   border-bottom-left-radius: 0;
-   border-left: none;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   flex-grow: 1;
-   font-size: 1.2rem;
-   min-width: 0;
-   text-align: left
+ .StorePortrait {
+   --storeGap: 0.8rem;
+   --storePad: 0.8rem
```

#### 200. `bundles/bloxd.io/main.css` (Changed code · before: `L9818-L9830` → after: `L10069-L10071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10069-L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10069-L10071) · [Before (L9818-L9830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9818-L9830)

```diff
- .PartyBar .PartyJoinCreate .PartyCodeEntryRow .JoinPartyButton {
-   align-items: center;
-   box-shadow: none;
-   box-sizing: border-box;
-   display: flex;
-   flex: 0 0 auto;
-   font-size: 1.2rem;
-   height: 2.4rem;
-   justify-content: center;
-   min-width: 0;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .StorePortrait .StoreTopRow {
+   flex-wrap: wrap;
+   justify-content: flex-end
```

#### 201. `bundles/bloxd.io/main.css` (Changed code · before: `L9833-L9838` → after: `L10074-L10075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10074-L10075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10074-L10075) · [Before (L9833-L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9833-L9838)

```diff
- @media(pointer:coarse) {
-   .PartyBar .PartyJoinCreate .PartyCodeEntryRow .JoinPartyButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StorePortrait .StoreTopRow .StoreRecipientStrip {
+   flex-basis: 100%
```

#### 202. `bundles/bloxd.io/main.css` (Changed code · before: `L9841-L9853` → after: `L10078-L10086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10078-L10086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10078-L10086) · [Before (L9841-L9853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9841-L9853)

```diff
- .PartyBar .PartyJoinCreate .CreatePartyButton {
-   align-items: center;
-   box-shadow: none;
-   box-sizing: border-box;
-   display: flex;
-   font-size: 1.2rem;
-   height: 2.4rem;
-   justify-content: center;
-   min-width: 0;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   width: 100%
+ .StorePortrait .StoreRecipientStrip {
+   --stripRow: 3.6rem;
+   grid-gap: .6rem;
+   display: grid;
+   gap: .6rem;
+   grid-auto-rows: var(--stripRow);
+   grid-template-columns: auto minmax(0, 1fr);
+   grid-template-rows: auto;
+   height: auto
```

#### 203. `bundles/bloxd.io/main.css` (Changed code · before: `L9856-L9861` → after: `L10089-L10091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10089-L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10089-L10091) · [Before (L9856-L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9856-L9861)

```diff
- @media(pointer:coarse) {
-   .PartyBar .PartyJoinCreate .CreatePartyButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StorePortrait .StoreRecipientStrip .StoreRecipientLabel {
+   grid-column: 1/-1;
+   padding-left: 0
```

#### 204. `bundles/bloxd.io/main.css` (Changed code · before: `L9864-L9869` → after: `L10094-L10095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10094-L10095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10094-L10095) · [Before (L9864-L9869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9864-L9869)

```diff
- .PartyBar .PartyInformation {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   min-width: 0
+ .StorePortrait .StoreRecipientStrip .StoreRecipientRadios {
+   display: contents
```

#### 205. `bundles/bloxd.io/main.css` (Changed code · before: `L9872-L9877` → after: `L10098-L10104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10098-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10098-L10104) · [Before (L9872-L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9872-L9877)

```diff
- .PartyBar .PartyInformation .PartyInformationHeader {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   gap: .5rem;
-   min-width: 0
+ .StorePortrait .StoreRecipientStrip .StoreRecipientMe {
+   font-size: 1.5rem;
+   grid-column: 1;
+   grid-row: 2;
+   justify-content: center;
+   padding: 0;
+   width: 7rem
```

#### 206. `bundles/bloxd.io/main.css` (Changed code · before: `L9880-L9884` → after: `L10107-L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10107-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10107-L10111) · [Before (L9880-L9884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9880-L9884)

```diff
- .PartyBar .PartyInformation .PartyInformationHeader .PartyInformationIcon {
-   align-items: center;
-   display: flex;
-   font-size: 1.4rem;
-   gap: .5rem
+ .StorePortrait .StoreRecipientStrip .StoreRecipientSearch,
+ .StorePortrait .StoreRecipientStrip.StoreRecipientStripNoChips .StoreRecipientSearch {
+   grid-column: 2;
+   grid-row: 2;
+   max-width: none
```

#### 207. `bundles/bloxd.io/main.css` (Changed code · before: `L9887-L9891` → after: `L10114-L10116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10114-L10116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10114-L10116) · [Before (L9887-L9891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9887-L9891)

```diff
- .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode {
-   align-items: center;
-   cursor: pointer;
-   display: flex;
-   font-size: 1.4rem
+ .StorePortrait .StoreRecipientStrip .StoreRecipientChips {
+   grid-column: 1/-1;
+   grid-row: 3
```

#### 208. `bundles/bloxd.io/main.css` (Changed code · before: `L9894-L9897` → after: `L10119-L10121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10119-L10121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10119-L10121) · [Before (L9894-L9897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9894-L9897)

```diff
- @media(hover:hover) {
-   .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode:hover .PartyCode {
-     color: #ffb914
-   }
+ .StorePortrait .StoreRecipientStrip .StoreRecipientChip {
+   font-size: 1.1rem;
+   height: var(--stripRow)
```

#### 209. `bundles/bloxd.io/main.css` (Changed code · before: `L9900-L9901` → after: `L10124-L10126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10124-L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10124-L10126) · [Before (L9900-L9901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9900-L9901)

```diff
- .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode.pad-focused .PartyCode {
-   color: #ffb914
+ .StorePortrait .StorePackGrid {
+   grid-auto-rows: 13rem;
+   grid-template-columns: minmax(0, 1fr)
```

#### 210. `bundles/bloxd.io/main.css` (Changed code · before: `L9904-L9907` → after: `L10129-L10131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10129-L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10129-L10131) · [Before (L9904-L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9904-L9907)

```diff
- @media(hover:none) {
-   .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode:active .PartyCode {
-     color: #ffb914
-   }
+ .StorePortrait .StoreTile .StoreTileContent {
+   gap: .3rem;
+   padding: .8rem 1rem
```

#### 211. `bundles/bloxd.io/main.css` (Changed code · before: `L9910-L9911` → after: `L10134-L10135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10134-L10135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10134-L10135) · [Before (L9910-L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9910-L9911)

```diff
- .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode .PartyCodeHashtag {
-   opacity: .8
+ .StorePortrait .StoreTile .StoreTileTitle {
+   font-size: 2rem
```

#### 212. `bundles/bloxd.io/main.css` (Changed code · before: `L9914-L9916` → after: `L10138-L10139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10138-L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10138-L10139) · [Before (L9914-L9916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9914-L9916)

```diff
- .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode .PartyCode {
-   color: #fff;
-   transition: color .2s
+ .StorePortrait .StoreSuperRankTile {
+   height: 22rem
```

#### 213. `bundles/bloxd.io/main.css` (Changed code · before: `L9919-L9921` → after: `L10142-L10143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10142-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10142-L10143) · [Before (L9919-L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9919-L9921)

```diff
- .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCodeTooltip {
-   text-align: center;
-   width: 9rem
+ .StorePortrait .StoreSuperRankTile .StoreTileTitle {
+   font-size: 2.4rem
```

#### 214. `bundles/bloxd.io/main.css` (Changed code · before: `L9924-L9940` → after: `L10146-L10147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10146-L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10146-L10147) · [Before (L9924-L9940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9924-L9940)

```diff
- .PartyBar .PartyInformation .PartyInformationHeader .LeavePartyButton {
-   align-items: center;
-   box-shadow: none;
-   box-sizing: border-box;
-   cursor: pointer;
-   display: flex;
-   flex-shrink: 1;
-   font-size: 1.2rem;
-   gap: .4rem;
-   height: 2.4rem;
-   justify-content: center;
-   margin-left: auto;
-   min-width: 0;
-   opacity: 1;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
- ... (1 more removed lines; see GitHub link above)
+ .StorePortrait .StoreSuperRankTile .StoreTileContent {
+   max-width: 68%
```

#### 215. `bundles/bloxd.io/main.css` (Changed code · before: `L9943-L9950` → after: `L10150-L10151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10150-L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10150-L10151) · [Before (L9943-L9950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9943-L9950)

```diff
- .PartyBar .PartyInformation .PartyInformationMembers {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   max-height: 14rem;
-   min-width: 0;
-   overflow-y: auto;
-   scrollbar-width: thin
+ .StorePortrait .StoreSuperRankTile .StoreSuperRankArt {
+   width: 32%
```

#### 216. `bundles/bloxd.io/main.css` (Changed code · before: `L9953-L9954` → after: `L10154-L10155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10154-L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10154-L10155) · [Before (L9953-L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9953-L9954)

```diff
- .PartyBar .PartyInformation .PartyInformationMembers .PartyLeader {
-   position: relative
+ .StorePortrait .StoreSuperRankTileGiftReady .StoreTileContent {
+   max-width: none
```

#### 217. `bundles/bloxd.io/main.css` (Changed code · before: `L9957-L9959` → after: `L10158-L10159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10158-L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10158-L10159) · [Before (L9957-L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9957-L9959)

```diff
- .PartyBar .PartyInformation .PartyInformationMembers .PartyLeader .ProfilePreviewLeft .ProfilePreviewPFPHat {
-   color: #ffb914;
-   font-size: 1rem
+ .StorePortrait .StoreSuperRankTileGiftReady .StoreSuperRankArt {
+   display: none
```

#### 218. `bundles/bloxd.io/main.css` (Changed code · before: `L9962-L9964` → after: `L10162-L10164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10162-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10162-L10164) · [Before (L9962-L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9962-L9964)

```diff
- .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview {
-   background-color: rgba(57, 73, 128, .4);
-   flex-grow: 1
+ .StorePortrait .StoreSuperRankTileGiftReady .StorePerks {
+   column-gap: 1rem;
+   grid-template-columns: repeat(2, max-content)
```

#### 219. `bundles/bloxd.io/main.css` (Changed code · before: `L9967-L9970` → after: `L10167-L10168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10167-L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10167-L10168) · [Before (L9967-L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9967-L9970)

```diff
- @media(hover:hover) {
-   .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview:hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .StorePortrait.StoreGift .StoreSuperRankTile:not(.StoreSuperRankTileGiftReady) .StorePerks {
+   display: none
```

#### 220. `bundles/bloxd.io/main.css` (Changed code · before: `L9973-L9974` → after: `L10171-L10172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10171-L10172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10171-L10172) · [Before (L9973-L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9973-L9974)

```diff
- .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .StorePortrait .StoreChip {
+   font-size: 1.1rem
```

#### 221. `bundles/bloxd.io/main.css` (Changed code · before: `L9977-L9980` → after: `L10175-L10178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10175-L10178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10175-L10178) · [Before (L9977-L9980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9977-L9980)

```diff
- @media(hover:none) {
-   .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview:active {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .StorePortrait .StorePerks {
+   font-size: 1.35rem;
+   gap: .2rem;
+   grid-template-columns: max-content
```

#### 222. `bundles/bloxd.io/main.css` (Changed code · before: `L9983-L9985` → after: `L10181-L10182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10181-L10182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10181-L10182) · [Before (L9983-L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9983-L9985)

```diff
- .PartyBar .PartyInformation .PartyInformationMembers .PlayerRow {
-   display: flex;
-   min-width: 0
+ .StorePortrait .StorePackTile {
+   align-items: flex-end
```

#### 223. `bundles/bloxd.io/main.css` (Changed code · before: `L9988-L9993` → after: `L10185-L10188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10185-L10188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10185-L10188) · [Before (L9988-L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9988-L9993)

```diff
- .PartyJoinLocation {
-   align-items: stretch;
-   border-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   justify-content: center
+ .StorePortrait .StorePackTile .StorePackCharacters {
+   inset: .4rem auto 0 .4rem;
+   justify-content: flex-start;
+   width: 42%
```

#### 224. `bundles/bloxd.io/main.css` (Changed code · before: `L9996-L10006` → after: `L10191-L10194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10191-L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10191-L10194) · [Before (L9996-L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L9996-L10006)

```diff
- .PartyJoinLocation .PartyJoinLocationText {
-   align-items: center;
-   background-color: rgba(155, 57, 213, .45);
-   border-bottom-left-radius: 0;
-   border-right: none;
-   border-top-left-radius: 0;
-   display: flex;
-   overflow-x: hidden;
-   padding: .4rem .8rem;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .StorePortrait .StorePackTile .StorePackCharacters .StorePackCharacter {
+   height: 140%;
+   margin-left: 0;
+   margin-right: -2.5rem
```

#### 225. `bundles/bloxd.io/main.css` (Changed code · before: `L10009-L10016` → after: `L10197-L10201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10197-L10201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10197-L10201) · [Before (L10009-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10009-L10016)

```diff
- .PartyJoinLocation .PartyJoinLocationButton {
-   align-items: center;
-   border: none;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   display: flex;
-   justify-content: center
+ .StorePortrait .StorePackTile .StoreTileScrim {
+   background: linear-gradient(90deg, transparent, rgba(34, 40, 59, .9) 35%);
+   height: 100%;
+   inset: 0 0 0 auto;
+   width: 70%
```

#### 226. `bundles/bloxd.io/main.css` (Changed code · before: `L10019-L10020` → after: `L10204-L10206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10204-L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10204-L10206) · [Before (L10019-L10020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10019-L10020)

```diff
- .PartyJoinLocation .PartyJoinLocationButton .ButtonBody {
-   padding: 0 1rem
+ .StorePortrait .StorePackTile .StoreTileContent {
+   box-sizing: border-box;
+   width: 58%
```

#### 227. `bundles/bloxd.io/main.css` (Changed code · before: `L10023-L10024` → after: `L10209-L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10209-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10209-L10210) · [Before (L10023-L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10023-L10024)

```diff
- .PartyJoinLocation.InGame .PartyJoinLocationText {
-   color: #1dd06d
+ .StorePortrait .StoreCta .NewButton {
+   font-size: 1.35rem
```

#### 228. `bundles/bloxd.io/main.css` (Changed code · before: `L10027-L10031` → after: `L10213-L10214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10213-L10214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10213-L10214) · [Before (L10027-L10031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10027-L10031)

```diff
- .PlayerRows {
-   min-width: 0;
-   position: relative;
-   width: 100%;
-   z-index: 0
+ .StorePortrait .StoreCta .NewButton .ButtonBody {
+   padding: .4rem .8rem
```

#### 229. `bundles/bloxd.io/main.css` (Changed code · before: `L10034-L10041` → after: `L10217-L10218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10217-L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10217-L10218) · [Before (L10034-L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10034-L10041)

```diff
- .PlayerRows,
- .PlayerRows .SocialBarFriendsLazy,
- .PlayerRows .SocialMenuFriendsLazy,
- .PlayerRows .SocialMenuRecentPlayersLazy,
- .PlayerRows .SocialMenuRequestsLazy {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ .StorePortrait .StoreSuperRankDetail .StoreDetailHeader {
+   gap: .4rem 1.2rem
```

#### 230. `bundles/bloxd.io/main.css` (Changed code · before: `L10044-L10050` → after: `L10221-L10223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10221-L10223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10221-L10223) · [Before (L10044-L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10044-L10050)

```diff
- .PlayerRows .SocialBarFriendsLazy .LazyLoadedItemWrapper,
- .PlayerRows .SocialMenuFriendsLazy .LazyLoadedItemWrapper,
- .PlayerRows .SocialMenuRecentPlayersLazy .LazyLoadedItemWrapper,
- .PlayerRows .SocialMenuRequestsLazy .LazyLoadedItemWrapper {
-   display: flex;
-   flex-shrink: 0;
-   min-height: 2.7rem
+ .StorePortrait .StoreSuperRankDetail .StoreDetailHeader .StoreDetailBackButton,
+ .StorePortrait .StoreSuperRankDetail .StoreDetailHeader .StoreTileTitle {
+   font-size: 1.8rem
```

#### 231. `bundles/bloxd.io/main.css` (Changed code · before: `L10053-L10060` → after: `L10226-L10227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10226-L10227) · [Before (L10053-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10053-L10060)

```diff
- @media(pointer:coarse) {
- 
-   .PlayerRows .SocialBarFriendsLazy .LazyLoadedItemWrapper,
-   .PlayerRows .SocialMenuFriendsLazy .LazyLoadedItemWrapper,
-   .PlayerRows .SocialMenuRecentPlayersLazy .LazyLoadedItemWrapper,
-   .PlayerRows .SocialMenuRequestsLazy .LazyLoadedItemWrapper {
-     min-height: 44px
-   }
+ .StorePortrait .StoreSuperRankDetail .StoreDetailHeader .StoreDetailRecipient {
+   max-width: 100%
```

#### 232. `bundles/bloxd.io/main.css` (Changed code · before: `L10063` → after: `L10230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10230) · [Before (L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10063)

```diff
- .PlayerRows .PlayerRow {
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailBody {
```

#### 233. `bundles/bloxd.io/main.css` (Changed code · before: `L10065` → after: `L10232-L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10232-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10232-L10233) · [Before (L10065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10065)

```diff
-   display: flex;
+   flex-direction: column;
+   gap: 1.2rem;
```

#### 234. `bundles/bloxd.io/main.css` (Changed code · before: `L10067-L10068` → after: `L10235-L10236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10235-L10236) · [Before (L10067-L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10067-L10068)

```diff
-   min-width: 0;
-   width: 100%
+   overflow-y: auto;
+   padding: 1rem
```

#### 235. `bundles/bloxd.io/main.css` (Changed code · before: `L10071-L10076` → after: `L10239-L10240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10239-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10239-L10240) · [Before (L10071-L10076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10071-L10076)

```diff
- @media(pointer:coarse) {
-   .PlayerRows .PlayerRow {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankVideo {
+   height: 15rem
```

#### 236. `bundles/bloxd.io/main.css` (Changed code · before: `L10079-L10081` → after: `L10243-L10244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10243-L10244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10243-L10244) · [Before (L10079-L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10079-L10081)

```diff
- .PlayerRows .PlayerRow .ProfilePreview {
-   flex-grow: 1;
-   min-width: 0
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankVideo .StoreSuperRankPlay {
+   font-size: 1.5rem
```

#### 237. `bundles/bloxd.io/main.css` (Changed code · before: `L10084` → after: `L10247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10247) · [Before (L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10084)

```diff
- .PlayerRows .PlayerRow .PlayerRowActions {
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailSide {
```

#### 238. `bundles/bloxd.io/main.css` (Changed code · before: `L10089-L10090` → after: `L10250-L10252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10250-L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10250-L10252) · [Before (L10089-L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10089-L10090)

```diff
-   gap: .4rem;
-   justify-content: flex-end
+   max-height: none;
+   overflow-y: visible;
+   width: 100%
```

#### 239. `bundles/bloxd.io/main.css` (Changed code · before: `L10093-L10096` → after: `L10255-L10257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10255-L10257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10255-L10257) · [Before (L10093-L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10093-L10096)

```diff
- @media(pointer:coarse) {
-   .PlayerRows .PlayerRow .PlayerRowActions {
-     gap: 8px
-   }
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailTable {
+   font-size: .9rem;
+   width: 100%
```

#### 240. `bundles/bloxd.io/main.css` (Changed code · before: `L10099-L10100` → after: `L10260-L10261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10260-L10261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10260-L10261) · [Before (L10099-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10099-L10100)

```diff
- .PlayerRows .PlayerRow .PlayerRowActions .FriendRequestButton {
-   font-size: 1.1rem
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailTable .SuperRankPerksTable th {
+   min-width: 0
```

#### 241. `bundles/bloxd.io/main.css` (Changed code · before: `L10103-L10108` → after: `L10264-L10265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10264-L10265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10264-L10265) · [Before (L10103-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10103-L10108)

```diff
- @media(pointer:coarse) {
-   .PlayerRows .PlayerRow .PlayerRowActions .FriendRequestButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StorePortrait .StoreSuperRankDetail .StoreTileActions {
+   align-items: center
```

#### 242. `bundles/bloxd.io/main.css` (Changed code · before: `L10111-L10112` → after: `L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10268) · [Before (L10111-L10112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10111-L10112)

```diff
- .PlayerRows .PlayerRow .PlayerRowActions .FriendRequestButton .ButtonBody {
-   align-items: center;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup {
```

#### 243. `bundles/bloxd.io/main.css` (Changed code · before: `L10114-L10123` → after: `L10270-L10271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10270-L10271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10270-L10271) · [Before (L10114-L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10114-L10123)

```diff
-   display: flex;
-   justify-content: center;
-   min-width: 1.8em;
-   padding: .4em
- }
- 
- .PlayerRows .PlayerRow .PlayerRowActions .JoinFriendButton {
-   align-self: stretch;
-   box-shadow: none;
-   font-size: 1.1rem
+   max-height: 100%;
+   overflow-y: auto
```

#### 244. `bundles/bloxd.io/main.css` (Changed code · before: `L10126-L10127` → after: `L10274-L10275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10274-L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10274-L10275) · [Before (L10126-L10127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10126-L10127)

```diff
- @media(pointer:coarse) {
-   .PlayerRows .PlayerRow .PlayerRowActions .JoinFriendButton {
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup {
```

#### 245. `bundles/bloxd.io/main.css` (Changed code · before: `L10129-L10130` → after: `L10277-L10278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10277-L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10277-L10278) · [Before (L10129-L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10129-L10130)

```diff
-     min-height: 44px;
-     min-width: 44px
+     max-width: none;
+     width: calc(100vw - 2rem)
```

#### 246. `bundles/bloxd.io/main.css` (Changed code · before: `L10134-L10137` → after: `L10282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10282) · [Before (L10134-L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10134-L10137)

```diff
- .SocialSectionTitle {
-   align-items: baseline;
-   box-sizing: border-box;
-   color: #a4a4a4;
+ .PremiumCurrencyPurchase {
```

#### 247. `bundles/bloxd.io/main.css` (Changed code · before: `L10139-L10161` → after: `L10284-L10287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10284-L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10284-L10287) · [Before (L10139-L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10139-L10161)

```diff
-   flex: 0 0 auto;
-   font-size: 1rem;
-   font-weight: 700;
-   gap: .5rem;
-   letter-spacing: .06em;
-   position: relative;
-   text-transform: uppercase;
-   width: 100%;
-   z-index: 1
- }
- 
- .SocialSectionTitle.SocialSectionTitleClickable {
-   cursor: pointer
- }
- 
- @media(hover:hover) {
- ... (7 more removed lines; see GitHub link above)
+   flex-direction: column;
+   gap: 1rem;
+   max-width: 100%;
+   width: 40rem
```

#### 248. `bundles/bloxd.io/main.css` (Changed code · before: `L10164-L10167` → after: `L10290-L10293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10290-L10293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10290-L10293) · [Before (L10164-L10167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10164-L10167)

```diff
- @media(hover:none) {
-   .SocialSectionTitle.SocialSectionTitleClickable:active {
-     color: #f2f2f2
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTitle {
+   font-size: 2rem;
+   overflow-wrap: anywhere;
+   text-align: center
```

#### 249. `bundles/bloxd.io/main.css` (Changed code · before: `L10170-L10172` → after: `L10296-L10297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10296-L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10296-L10297) · [Before (L10170-L10172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10170-L10172)

```diff
- .SocialSectionTitle.SocialSectionTitleClickable[data-pressing] {
-   color: #ffb914;
-   transition: none
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTitle.PremiumCurrencyPurchaseTitleGift {
+   color: #85baff
```

#### 250. `bundles/bloxd.io/main.css` (Changed code · before: `L10175-L10179` → after: `L10300-L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10300-L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10300-L10306) · [Before (L10175-L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10175-L10179)

```diff
- .SocialSectionTitle .SocialSectionTitleLabel {
-   min-width: 0;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseCard {
+   align-items: center;
+   background: #3c4b68;
+   display: flex;
+   gap: 1.2rem;
+   min-height: 6.4rem;
+   padding: .8rem
```

#### 251. `bundles/bloxd.io/main.css` (Changed code · before: `L10182-L10183` → after: `L10309-L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10309-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10309-L10311) · [Before (L10182-L10183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10182-L10183)

```diff
- .SocialSectionTitle:has(.SocialSectionTitlePills) {
-   align-items: center
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseArt {
+   height: 6.4rem;
+   width: 6.4rem
```

#### 252. `bundles/bloxd.io/main.css` (Changed code · before: `L10186-L10187` → after: `L10314-L10316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10314-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10314-L10316) · [Before (L10186-L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10186-L10187)

```diff
- .SocialSectionTitle .SocialSectionTitlePills {
-   align-items: center;
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon {
+   align-items: flex-end;
+   background: #394980;
```

#### 253. `bundles/bloxd.io/main.css` (Changed code · before: `L10190-L10196` → after: `L10319-L10323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10319-L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10319-L10323) · [Before (L10190-L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10190-L10196)

```diff
-   gap: .4rem;
-   min-height: 1.6rem
- }
- 
- .SocialSectionTitle .SocialSectionTitleMeta {
-   flex-shrink: 0;
-   margin-left: auto
+   height: 6.4rem;
+   justify-content: center;
+   overflow: hidden;
+   position: relative;
+   width: 6.4rem
```

#### 254. `bundles/bloxd.io/main.css` (Changed code · before: `L10199-L10202` → after: `L10326-L10328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10326-L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10326-L10328) · [Before (L10199-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10199-L10202)

```diff
- .SocialSectionTitle .SocialSectionTitleMeta .svg-inline--fa {
-   font-size: .8em;
-   margin-left: .2rem;
-   transform: rotate(90deg)
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.PremiumCurrencyPurchaseIconGems {
+   align-items: center;
+   background: none
```

#### 255. `bundles/bloxd.io/main.css` (Changed code · before: `L10205-L10207` → after: `L10331-L10333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10331-L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10331-L10333) · [Before (L10205-L10207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10205-L10207)

```diff
- .SocialSectionTitle .SocialSectionTitleMeta .SocialSectionTitleLimit {
-   color: #fcd373;
-   margin-left: .4rem
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.PremiumCurrencyPurchaseIconGems .PremiumCurrencyIcon {
+   height: 5rem;
+   width: 5rem
```

#### 256. `bundles/bloxd.io/main.css` (Changed code · before: `L10210-L10211` → after: `L10336-L10338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10336-L10338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10336-L10338) · [Before (L10210-L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10210-L10211)

```diff
- .CopyFriendLink {
-   align-items: stretch;
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseCardText {
+   align-items: flex-start;
+   color: #cfcfcf;
```

#### 257. `bundles/bloxd.io/main.css` (Changed code · before: `L10214-L10215` → after: `L10342-L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10342-L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10342-L10345) · [Before (L10214-L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10214-L10215)

```diff
-   gap: .5rem;
-   min-width: 0
+   font-size: 1.4rem;
+   gap: .2rem;
+   min-width: 0;
+   text-align: left
```

#### 258. `bundles/bloxd.io/main.css` (Changed code · before: `L10218` → after: `L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10348) · [Before (L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10218)

```diff
- .CopyFriendLink .CopyFriendLinkButton {
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseCardText b {
```

#### 259. `bundles/bloxd.io/main.css` (Changed code · before: `L10220-L10223` → after: `L10350-L10352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10350-L10352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10350-L10352) · [Before (L10220-L10223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10220-L10223)

```diff
-   font-size: 1rem;
-   min-width: 0;
-   overflow-x: hidden;
-   padding: .4rem 1rem;
+   font-size: 1.8rem;
+   max-width: 100%;
+   overflow: hidden;
```

#### 260. `bundles/bloxd.io/main.css` (Changed code · before: `L10228-L10231` → after: `L10357-L10364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10357-L10364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10357-L10364) · [Before (L10228-L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10228-L10231)

```diff
- .CopyFriendLink .CopyFriendLinkFallback {
-   display: flex;
-   flex-direction: column;
-   gap: .3rem;
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchasePerks {
+   justify-content: flex-start
+ }
+ 
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBanner {
+   font-size: 1.5rem;
+   font-weight: 800;
+   padding: .6rem 1rem;
```

#### 261. `bundles/bloxd.io/main.css` (Changed code · before: `L10235-L10237` → after: `L10368-L10371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10368-L10371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10368-L10371) · [Before (L10235-L10237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10235-L10237)

```diff
- .CopyFriendLink .CopyFriendLinkFallback .CopyFriendLinkFallbackText {
-   color: #cfcfcf;
-   font-size: .9rem
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBanner.PremiumCurrencyPurchaseBannerWarning {
+   background: rgba(255, 185, 20, .15);
+   border: .1rem solid #ffb914;
+   color: #fcd373
```

#### 262. `bundles/bloxd.io/main.css` (Changed code · before: `L10240-L10250` → after: `L10374-L10376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10374-L10376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10374-L10376) · [Before (L10240-L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10240-L10250)

```diff
- .CopyFriendLink .CopyFriendLinkFallback .CopyFriendLinkField {
-   background-color: #22283b;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-sizing: border-box;
-   color: #fff;
-   font-size: .9rem;
-   padding: .3rem .5rem;
-   -webkit-user-select: all;
-   user-select: all;
-   width: 100%
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBonus {
+   color: #1dd06d;
+   white-space: nowrap
```

#### 263. `bundles/bloxd.io/main.css` (Changed code · before: `L10253-L10257` → after: `L10379-L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10379-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10379-L10380) · [Before (L10253-L10257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10253-L10257)

```diff
- .PromptGenericPopup.FriendLinkPopup {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   max-width: min(90vw, 36rem)
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass {
+   min-height: 0
```

#### 264. `bundles/bloxd.io/main.css` (Changed code · before: `L10260-L10266` → after: `L10383-L10384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10383-L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10383-L10384) · [Before (L10260-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10260-L10266)

```diff
- .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer {
-   align-items: center;
-   display: flex;
-   justify-content: center;
-   margin-bottom: 1rem;
-   max-width: 100%;
-   min-height: 5rem
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass .PremiumCurrencyPurchaseCardText b {
+   white-space: normal
```

#### 265. `bundles/bloxd.io/main.css` (Changed code · before: `L10269-L10273` → after: `L10387-L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10387-L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10387-L10389) · [Before (L10269-L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10269-L10273)

```diff
- .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreview {
-   cursor: default;
-   font-size: 2rem;
-   max-width: 100%;
-   padding: .4em .5em .2em
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass .PremiumCurrencyPurchaseBlockPassButton {
+   flex-shrink: 0;
+   font-size: 1.6rem
```

#### 266. `bundles/bloxd.io/main.css` (Changed code · before: `L10276-L10278` → after: `L10392-L10396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10392-L10396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10392-L10396) · [Before (L10276-L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10276-L10278)

```diff
- @media(hover:hover) {
-   .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreview:hover {
-     background-color: transparent
+ @media(pointer:coarse) {
+   .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass .PremiumCurrencyPurchaseBlockPassButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 267. `bundles/bloxd.io/main.css` (Changed code · before: `L10282-L10283` → after: `L10400-L10401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10400-L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10400-L10401) · [Before (L10282-L10283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10282-L10283)

```diff
- .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreview.pad-focused {
-   background-color: transparent
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUpLoading {
+   justify-content: center
```

#### 268. `bundles/bloxd.io/main.css` (Changed code · before: `L10286-L10289` → after: `L10404-L10405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10404-L10405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10404-L10405) · [Before (L10286-L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10286-L10289)

```diff
- @media(hover:none) {
-   .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreview:active {
-     background-color: transparent
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp {
+   flex-wrap: wrap
```

#### 269. `bundles/bloxd.io/main.css` (Changed code · before: `L10292-L10293` → after: `L10408-L10409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10408-L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10408-L10409) · [Before (L10292-L10293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10292-L10293)

```diff
- .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreviewStatusDot {
-   display: none
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp .PremiumCurrencyPurchaseCardText {
+   flex-basis: auto
```

#### 270. `bundles/bloxd.io/main.css` (Changed code · before: `L10296-L10302` → after: `L10412-L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10412-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10412-L10414) · [Before (L10296-L10302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10296-L10302)

```diff
- .LeftGamePromptCard {
-   background-color: rgba(255, 185, 20, .1);
-   border-left: .2rem solid #ffb914;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp .PremiumCurrencyPurchaseTopUpNeed {
+   min-width: 100%;
+   width: 0
```

#### 271. `bundles/bloxd.io/main.css` (Changed code · before: `L10305-L10310` → after: `L10417-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10417-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10417-L10420) · [Before (L10305-L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10305-L10310)

```diff
- .LeftGamePromptCard .LeftGamePromptCardHeader {
-   align-items: center;
-   display: flex;
-   gap: .5rem;
-   justify-content: space-between;
-   padding: 0 .5rem
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp .PremiumCurrencyPurchaseTopUpButton {
+   flex-shrink: 0;
+   font-size: 1.6rem;
+   margin-left: auto
```

#### 272. `bundles/bloxd.io/main.css` (Changed code · before: `L10313-L10317` → after: `L10423-L10425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10423-L10425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10423-L10425) · [Before (L10313-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10313-L10317)

```diff
- .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardTitle {
-   color: #fcd373;
-   font-size: 1.1rem;
-   font-weight: 700;
-   min-width: 0
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseNotice {
+   font-size: 1.4rem;
+   text-align: inherit
```

#### 273. `bundles/bloxd.io/main.css` (Changed code · before: `L10320-L10322` → after: `L10428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10428) · [Before (L10320-L10322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10320-L10322)

```diff
- .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss {
-   align-items: center;
-   cursor: pointer;
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseButtons {
```

#### 274. `bundles/bloxd.io/main.css` (Changed code · before: `L10324-L10329` → after: `L10430-L10433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10430-L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10430-L10433) · [Before (L10324-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10324-L10329)

```diff
-   flex-shrink: 0;
-   font-size: 1.1rem;
-   height: 1.6rem;
-   justify-content: center;
-   opacity: .6;
-   width: 1.6rem
+   font-size: 1.8rem;
+   gap: 1rem;
+   justify-content: space-between;
+   margin-top: .4rem
```

#### 275. `bundles/bloxd.io/main.css` (Changed code · before: `L10332-L10335` → after: `L10436-L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10436-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10436-L10442) · [Before (L10332-L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10332-L10335)

```diff
- @media(hover:hover) {
-   .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss:hover {
-     opacity: 1
-   }
+ .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons {
+   background: #303a59;
+   bottom: -1.5rem;
+   margin: 0 -1.5rem -1.5rem;
+   padding: 1rem 1.5rem 1.5rem;
+   position: sticky;
+   z-index: 1
```

#### 276. `bundles/bloxd.io/main.css` (Changed code · before: `L10338-L10339` → after: `L10445-L10446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10445-L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10445-L10446) · [Before (L10338-L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10338-L10339)

```diff
- .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss.pad-focused {
-   opacity: 1
+ .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons>.GoldButton {
+   flex-grow: 1
```

#### 277. `bundles/bloxd.io/main.css` (Changed code · before: `L10342-L10344` → after: `L10449-L10451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10449-L10451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10449-L10451) · [Before (L10342-L10344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10342-L10344)

```diff
- @media(hover:none) {
-   .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss:active {
-     opacity: 1
+ @media(orientation:portrait)and (max-width:600px) {
+   .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons {
+     flex-wrap: wrap
```

#### 278. `bundles/bloxd.io/main.css` (Changed code · before: `L10348-L10351` → after: `L10454-L10457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10454-L10457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10454-L10457) · [Before (L10348-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10348-L10351)

```diff
- .LeftGamePromptCard .PlayerRows {
-   box-sizing: border-box;
-   padding: 0 .5rem
- }
+   .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons>.GoldButton {
+     flex-basis: 100%;
+     order: -1
+   }
```

#### 279. `bundles/bloxd.io/main.css` (Changed code · before: `L10353-L10354` → after: `L10459-L10461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10459-L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10459-L10461) · [Before (L10353-L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10353-L10354)

```diff
- .LeftGamePromptCard .PlayerRows .ProfilePreview {
-   background-color: rgba(57, 73, 128, .35)
+   .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons>:not(.GoldButton) {
+     flex: 1 1
+   }
```

#### 280. `bundles/bloxd.io/main.css` (Changed code · before: `L10357-L10362` → after: `L10464-L10467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10464-L10467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10464-L10467) · [Before (L10357-L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10357-L10362)

```diff
- .LeftGamePromptCard.LeftGamePromptCardInFlow {
-   background-color: #22283b;
-   border-radius: 0;
-   margin-bottom: 1rem;
-   padding: .6rem 0;
-   width: 100%
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBuy {
+   align-items: center;
+   display: flex;
+   gap: .6rem
```

#### 281. `bundles/bloxd.io/main.css` (Changed code · before: `L10365-L10367` → after: `L10470-L10471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10470-L10471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10470-L10471) · [Before (L10365-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10365-L10367)

```diff
- .LeftGamePromptCard.LeftGamePromptCardInFlow .PlayerRows {
-   display: grid;
-   grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr))
+ .MiddleScreenPopupBackground .MiddleScreenPopup.BuyOrGiftPopup .PremiumCurrencyPurchase {
+   width: 46rem
```

#### 282. `bundles/bloxd.io/main.css` (Changed code · before: `L10370-L10372` → after: `L10474-L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10474-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10474-L10478) · [Before (L10370-L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10370-L10372)

```diff
- .GameBackgroundScreen.ReportBackgroundScreen {
-   background-color: rgba(26, 31, 46, .6);
-   z-index: 17
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip {
+   --chipHeight: calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2);
+   flex-wrap: wrap;
+   height: auto;
+   row-gap: .6rem
```

#### 283. `bundles/bloxd.io/main.css` (Changed code · before: `L10375-L10383` → after: `L10481-L10482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10481-L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10481-L10482) · [Before (L10375-L10383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10375-L10383)

```diff
- .GameBackgroundScreen.ReportBackgroundScreen .ReportPanel {
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   color: #fff;
-   max-width: 80vw;
-   padding: 1.5rem;
-   text-align: center
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientLabel {
+   display: none
```

#### 284. `bundles/bloxd.io/main.css` (Changed code · before: `L10386-L10393` → after: `L10485-L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10485-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10485-L10487) · [Before (L10386-L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10386-L10393)

```diff
- .PromptGenericPopup.ReportCard {
-   display: flex;
-   flex-direction: column;
-   font-size: 1.25rem;
-   max-height: calc(100vh - 5rem);
-   max-height: calc(100dvh - 5rem);
-   max-width: none;
-   width: min(50rem, 80vw)
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientRadios {
+   flex: 1 1 100%;
+   height: var(--chipHeight)
```

#### 285. `bundles/bloxd.io/main.css` (Changed code · before: `L10396-L10397` → after: `L10490-L10494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10490-L10494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10490-L10494) · [Before (L10396-L10397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10396-L10397)

```diff
- .PromptGenericPopup.ReportCard>* {
-   flex-shrink: 0
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientSearch,
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripNoChips .StoreRecipientSearch {
+   flex: 1 1 100%;
+   height: var(--chipHeight);
+   max-width: none
```

#### 286. `bundles/bloxd.io/main.css` (Changed code · before: `L10400-L10408` → after: `L10497-L10501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10497-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10497-L10501) · [Before (L10400-L10408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10400-L10408)

```diff
- .PromptGenericPopup.ReportCard .PromptGenericPopupSubtitle {
-   -webkit-box-orient: vertical;
-   -webkit-line-clamp: 2;
-   display: -webkit-box;
-   margin-bottom: 1rem;
-   overflow: hidden;
-   overflow-wrap: anywhere;
-   padding-bottom: 0
- }
+ @media(pointer:coarse) {
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip {
+     --chipHeight: max(calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2), 44px);
+     row-gap: 1rem
+   }
```

#### 287. `bundles/bloxd.io/main.css` (Changed code · before: `L10410-L10414` → after: `L10503-L10506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10503-L10506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10503-L10506) · [Before (L10410-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10410-L10414)

```diff
- .PromptGenericPopup.ReportCard .ReportCardReasons {
-   flex-shrink: 1;
-   min-height: 0;
-   overflow-y: auto
- }
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientChip,
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientMe {
+     height: var(--chipHeight)
+   }
```

#### 288. `bundles/bloxd.io/main.css` (Changed code · before: `L10416-L10423` → after: `L10508-L10516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10508-L10516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10508-L10516) · [Before (L10416-L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10416-L10423)

```diff
- .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReasonColumns {
-   column-count: 2;
-   column-gap: 1.5rem;
-   margin: 0 auto;
-   max-width: 100%;
-   text-align: left;
-   width: -moz-fit-content;
-   width: fit-content
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientClear {
+     position: relative
+   }
+ 
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientClear:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 289. `bundles/bloxd.io/main.css` (Changed code · before: `L10426-L10427` → after: `L10519-L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10519-L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10519-L10521) · [Before (L10426-L10427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10426-L10427)

```diff
- .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReasonColumns.OneColumn {
-   columns: auto
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
+   position: static;
+   scroll-margin-bottom: 9rem
```

#### 290. `bundles/bloxd.io/main.css` (Changed code · before: `L10431-L10432` → after: `L10525-L10526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10525-L10526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10525-L10526) · [Before (L10431-L10432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10431-L10432)

```diff
-   .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReasonColumns {
-     columns: auto
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
+     scroll-margin-bottom: 12rem
```

#### 291. `bundles/bloxd.io/main.css` (Changed code · before: `L10436-L10444` → after: `L10530-L10533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10530-L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10530-L10533) · [Before (L10436-L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10436-L10444)

```diff
- .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReason {
-   align-items: flex-start;
-   break-inside: avoid;
-   cursor: pointer;
-   display: flex;
-   gap: .75rem;
-   line-height: 1.3;
-   padding: .375rem 0;
-   page-break-inside: avoid
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
+   animation: none;
+   flex: 1 1 100%;
+   max-width: none
```

#### 292. `bundles/bloxd.io/main.css` (Changed code · before: `L10447-L10453` → after: `L10536-L10539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10536-L10539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10536-L10539) · [Before (L10447-L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10447-L10453)

```diff
- .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReason input {
-   accent-color: #ffb914;
-   flex-shrink: 0;
-   font-size: inherit;
-   height: 1em;
-   margin: .15em 0 0;
-   width: 1em
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftBlocked,
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftError {
+   font-size: 1.4rem;
+   text-align: center
```

#### 293. `bundles/bloxd.io/main.css` (Changed code · before: `L10456-L10465` → after: `L10542-L10543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10542-L10543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10542-L10543) · [Before (L10456-L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10456-L10465)

```diff
- .PromptGenericPopup.ReportCard .ReportCardDetails {
-   box-sizing: border-box;
-   font-size: inherit;
-   height: calc(4.5em + 1rem + 2px);
-   line-height: 1.5;
-   margin-top: 1rem;
-   padding: .5rem;
-   resize: none;
-   text-align: left;
-   width: 100%
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftBlocked {
+   color: #cfcfcf
```

#### 294. `bundles/bloxd.io/main.css` (Changed code · before: `L10468-L10471` → after: `L10546-L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10546-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10546-L10547) · [Before (L10468-L10471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10468-L10471)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .PromptGenericPopup.ReportCard .ReportCardDetails {
-     height: calc(3em + 1rem + 2px)
-   }
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftError {
+   color: #ff8a80
```

#### 295. `bundles/bloxd.io/main.css` (Changed code · before: `L10474-L10477` → after: `L10550-L10552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10550-L10552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10550-L10552) · [Before (L10474-L10477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10474-L10477)

```diff
- .PromptGenericPopup.ReportCard .ReportCardNote,
- .PromptGenericPopup.ReportKeyBox .ReportCardNote {
-   color: #fcd373;
-   padding-top: 1rem
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftUngiftable {
+   color: #cfcfcf;
+   font-weight: 600
```

#### 296. `bundles/bloxd.io/main.css` (Changed code · before: `L10480-L10485` → after: `L10555-L10556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10555-L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10555-L10556) · [Before (L10480-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10480-L10485)

```diff
- .PromptGenericPopup.ReportKeyBox .ReportKeyRow {
-   align-items: center;
-   display: flex;
-   font-size: 1.25rem;
-   gap: 1.5rem;
-   justify-content: center
+ .PremiumCurrencyPurchase.BuyOrGift .HyperRankTilePerks {
+   grid-template-columns: repeat(2, minmax(0, 1fr))
```

#### 297. `bundles/bloxd.io/main.css` (Changed code · before: `L10488-L10496` → after: `L10559-L10561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10559-L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10559-L10561) · [Before (L10488-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10488-L10496)

```diff
- .PromptGenericPopup.ReportKeyBox .ReportKeyRow .ReportKeyInner {
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   overflow-x: auto;
-   padding: .5rem;
-   -webkit-user-select: all;
-   user-select: all;
-   white-space: nowrap
+ .PremiumCurrencyPurchase.BuyOrGift .HyperRankTilePerks li {
+   text-align: start;
+   white-space: normal
```

#### 298. `bundles/bloxd.io/main.css` (Changed code · before: `L10499-L10500` → after: `L10564-L10566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10564-L10566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10564-L10566) · [Before (L10499-L10500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10499-L10500)

```diff
- .PromptGenericPopup.ReportKeyBox .ReportKeyRow .ReportKeyCopyButton .ButtonBody {
-   padding: .75rem 1.5rem
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftUpgradeText {
+   font-size: 1.5rem;
+   text-align: center
```

#### 299. `bundles/bloxd.io/main.css` (Changed code · before: `L10503-L10504` → after: `L10569-L10574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10569-L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10569-L10574) · [Before (L10503-L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10503-L10504)

```diff
- .PurchaseProtectionPopupScreen>.MiddleScreenPopupBackground {
-   container: purchaseProtectionScreen/size
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSent {
+   color: #85baff;
+   font-size: 2rem;
+   overflow-wrap: anywhere;
+   padding: 2rem 0;
+   text-align: center
```

#### 300. `bundles/bloxd.io/main.css` (Changed code · before: `L10507-L10509` → after: `L10577-L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10577-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10577-L10578) · [Before (L10507-L10509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10507-L10509)

```diff
- .PurchaseProtectionPopup {
-   max-width: calc(100vw - 2rem);
-   width: 30rem
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSent+.PremiumCurrencyPurchaseButtons {
+   justify-content: center
```

#### 301. `bundles/bloxd.io/main.css` (Changed code · before: `L10512-L10513` → after: `L10581-L10595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10581-L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10581-L10595) · [Before (L10512-L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10512-L10513)

```diff
- .PurchaseProtectionPopup .PurchaseProtectionPopupInner {
-   --columnGap: 1.25rem;
+ @media(pointer:coarse) {
+   .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons>* {
+     min-height: 44px
+   }
+ }
+ 
+ .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons.BuyOrGiftCancelOnly {
+   justify-content: center
+ }
+ 
+ .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons.BuyOrGiftCancelOnly>.RedButton {
+   flex: 0 1 auto
+ }
+ 
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe {
```

#### 302. `bundles/bloxd.io/main.css` (Changed code · before: `L10517-L10518` → after: `L10599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10599) · [Before (L10517-L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10517-L10518)

```diff
-   gap: var(--columnGap);
-   text-align: center
+   gap: .6rem
```

#### 303. `bundles/bloxd.io/main.css` (Changed code · before: `L10521-L10524` → after: `L10602-L10604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10602-L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10602-L10604) · [Before (L10521-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10521-L10524)

```diff
- @container purchaseProtectionScreen (max-height: 50rem) {
-   .PurchaseProtectionPopup .PurchaseProtectionPopupInner {
-     --columnGap: 0.75rem
-   }
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .BuyOrGiftSubscribeButton {
+   width: 100%
+ }
```

#### 304. `bundles/bloxd.io/main.css` (Changed code · before: `L10526-L10528` → after: `L10606-L10607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10606-L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10606-L10607) · [Before (L10526-L10528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10526-L10528)

```diff
-   .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchasedItemTile {
-     --pictureHeight: 5rem
-   }
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .NewButton .ButtonBody {
+   height: auto
```

#### 305. `bundles/bloxd.io/main.css` (Changed code · before: `L10531-L10533` → after: `L10610-L10615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10610-L10615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10610-L10615) · [Before (L10531-L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10531-L10533)

```diff
- @container purchaseProtectionScreen (max-height: 45rem) {
-   .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchasedItemTile {
-     display: none
+ @media(pointer:coarse) {
+ 
+   .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .BuyOrGiftSubscribeButton,
+   .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .BuyOrGiftSubscribeRestore,
+   .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .PremiumCurrencyPurchaseButtons>* {
+     min-height: 44px
```

#### 306. `bundles/bloxd.io/main.css` (Changed code · before: `L10537-L10541` → after: `L10619-L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10619-L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10619-L10624) · [Before (L10537-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10537-L10541)

```diff
- @supports not (container-type:size) {
-   @media(max-height:700px) {
-     .PurchaseProtectionPopup .PurchaseProtectionPopupInner {
-       --columnGap: 0.75rem
-     }
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .PremiumCurrencyPurchaseButtons {
+   background: none;
+   margin: 0;
+   padding: 0;
+   position: static
+ }
```

#### 307. `bundles/bloxd.io/main.css` (Changed code · before: `L10543-L10545` → after: `L10626-L10629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10626-L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10626-L10629) · [Before (L10543-L10545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10543-L10545)

```diff
-     .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchasedItemTile {
-       --pictureHeight: 5rem
-     }
+ @media(orientation:portrait)and (max-width:600px) {
+   .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .PremiumCurrencyPurchaseButtons {
+     align-items: stretch;
+     flex-direction: column-reverse
```

#### 308. `bundles/bloxd.io/main.css` (Changed code · before: `L10549-L10550` → after: `L10632-L10634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10632-L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10632-L10634) · [Before (L10549-L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10549-L10550)

```diff
- .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchaseProtectionPopupTitle {
-   font-size: 2rem
+   .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .PremiumCurrencyPurchaseButtons>* {
+     flex: 0 0 auto
+   }
```

#### 309. `bundles/bloxd.io/main.css` (Changed code · before: `L10553-L10554` → after: `L10637-L10645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10637-L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10637-L10645) · [Before (L10553-L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10553-L10554)

```diff
- .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchaseProtectionPopupBody {
-   font-size: 1.25rem
+ .PremiumCurrencyProductArt {
+   container-type: size;
+   align-items: flex-end;
+   background: #394980;
+   display: flex;
+   flex-shrink: 0;
+   justify-content: center;
+   overflow: hidden;
+   position: relative
```

#### 310. `bundles/bloxd.io/main.css` (Changed code · before: `L10557-L10562` → after: `L10648-L10650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10648-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10648-L10650) · [Before (L10557-L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10557-L10562)

```diff
- @media(pointer:coarse) {
-   .PurchaseProtectionPopup .PurchaseProtectionPopupInner>.TextLinkButton:before {
-     content: "";
-     inset: max(-1*var(--columnGap), min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2) max(-1*1rem, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * var(--columnGap), min(0px, (100% - 44px)/2))));
-     position: absolute
-   }
+ .PremiumCurrencyProductArt .PackBackground {
+   inset: 0;
+   position: absolute
```

#### 311. `bundles/bloxd.io/main.css` (Changed code · before: `L10565-L10567` → after: `L10653-L10660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10653-L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10653-L10660) · [Before (L10565-L10567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10565-L10567)

```diff
- .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchaseProtectionPopupRefused {
-   color: #ff8a80;
-   font-size: 1.2rem
+ .PremiumCurrencyProductArt img {
+   -ms-interpolation-mode: nearest-neighbor;
+   height: 92%;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   position: relative
```

#### 312. `bundles/bloxd.io/main.css` (Changed code · before: `L10570-L10571` → after: `L10663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10663) · [Before (L10570-L10571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10570-L10571)

```diff
- .PurchasedItemTile {
-   --pictureHeight: 8rem;
+ .PremiumCurrencyProductArt>.fa-shirt {
```

#### 313. `bundles/bloxd.io/main.css` (Changed code · before: `L10573-L10574` → after: `L10665-L10667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10665-L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10665-L10667) · [Before (L10573-L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10573-L10574)

```diff
-   box-sizing: border-box;
-   width: min(100%, 14rem)
+   color: #ffb914;
+   height: 50%;
+   width: 50%
```

#### 314. `bundles/bloxd.io/main.css` (Changed code · before: `L10577-L10578` → after: `L10670-L10671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10670-L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10670-L10671) · [Before (L10577-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10577-L10578)

```diff
- .PurchasedItemTile.PremiumCurrencyBundle .PremiumCurrencyBundlePile {
-   height: var(--pictureHeight)
+ .PremiumCurrencyProductArt.PremiumCurrencyProductArtRank {
+   align-items: center
```

#### 315. `bundles/bloxd.io/main.css` (Changed code · before: `L10581-L10590` → after: `L10674-L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10674-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10674-L10675) · [Before (L10581-L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10581-L10590)

```diff
- .PurchasedItemTile.PurchasedItemTileHyperRank {
-   align-items: center;
-   background: radial-gradient(circle at 78% 42%, #2e80ee, transparent 50%), linear-gradient(135deg, #1a1f2e, #222a9f 58%, #2671d7);
-   border: 1px solid #4f94f1;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   padding: .8rem .6rem .6rem
+ .PremiumCurrencyProductArt.PremiumCurrencyProductArtRank img {
+   height: 80%
```

#### 316. `bundles/bloxd.io/main.css` (Changed code · before: `L10593-L10597` → after: `L10678-L10679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10678-L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10678-L10679) · [Before (L10593-L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10593-L10597)

```diff
- .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName {
-   color: #fff;
-   font-size: 1.4rem;
-   font-weight: 900;
-   text-shadow: -2px -2px 0 #1a1f2e, -2px -1px 0 #1a1f2e, -2px 0 0 #1a1f2e, -2px 1px 0 #1a1f2e, -2px 2px 0 #1a1f2e, -1px -2px 0 #1a1f2e, -1px -1px 0 #1a1f2e, -1px 0 0 #1a1f2e, -1px 1px 0 #1a1f2e, -1px 2px 0 #1a1f2e, 0 -2px 0 #1a1f2e, 0 -1px 0 #1a1f2e, 0 0 0 #1a1f2e, 0 1px 0 #1a1f2 … [truncated]
+ .PremiumCurrencyProductArt.PremiumCurrencyProductArtSuper {
+   background: radial-gradient(circle at 78% 40%, rgba(255, 214, 102, .5), transparent 55%), linear-gradient(135deg, #3d2a00, #6e4800 50%, #745309)
```

#### 317. `bundles/bloxd.io/main.css` (Changed code · before: `L10600-L10603` → after: `L10682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10682) · [Before (L10600-L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10600-L10603)

```diff
- .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName .svg-inline--fa,
- .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName.svg-inline--fa {
-   paint-order: stroke fill
- }
+ @keyframes buyButtonPulse {
```

#### 318. `bundles/bloxd.io/main.css` (Changed code · before: `L10605-L10611` → after: `L10684-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10684-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10684-L10687) · [Before (L10605-L10611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10605-L10611)

```diff
- .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName .svg-inline--fa path:only-of-type,
- .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName.svg-inline--fa path:only-of-type {
-   stroke: #1a1f2e;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 4px;
-   stroke-linejoin: round
- }
+   0%,
+   to {
+     transform: scale(1)
+   }
```

#### 319. `bundles/bloxd.io/main.css` (Changed code · before: `L10613-L10615` → after: `L10689-L10691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10689-L10691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10689-L10691) · [Before (L10613-L10615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10613-L10615)

```diff
- .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileStage {
-   height: var(--pictureHeight);
-   width: 100%
+   50% {
+     transform: scale(1.05)
+   }
```

#### 320. `bundles/bloxd.io/main.css` (Changed code · before: `L10618-L10621` → after: `L10694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10694) · [Before (L10618-L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10618-L10621)

```diff
- .PremiumCurrencyBundle {
-   --pileGlow: rgba(243, 138, 182, .18);
-   --rays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-71 -71 142 142%27><defs><radialGradient id=%27l%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%27100%27><stop offset=%27.15%27 stop-color=%27rgb%28124,131,251%29%27 stop … [truncated]
-   --rayTurn: 60s;
+ .CosmeticShopContainer {
```

#### 321. `bundles/bloxd.io/main.css` (Changed code · before: `L10623-L10626` → after: `L10696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10696) · [Before (L10623-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10623-L10626)

```diff
-   background: radial-gradient(circle at 50% 52%, #545efa, #463bd9 45%, #222a9f);
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #fff;
```

#### 322. `bundles/bloxd.io/main.css` (Changed code · before: `L10629-L10659` → after: `L10700-L10701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10700-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10700-L10701) · [Before (L10629-L10659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10629-L10659)

```diff
-   gap: .6rem;
-   isolation: isolate;
-   overflow: hidden;
-   padding: .8rem .6rem .6rem;
-   position: relative
- }
- 
- .PremiumCurrencyBundle:before {
-   animation: premiumCurrencyBundleRays var(--rayTurn) linear infinite;
-   aspect-ratio: 1;
-   background: var(--rays) center/100% 100%;
-   content: "";
-   left: 50%;
-   pointer-events: none;
-   position: absolute;
-   top: 52%;
- ... (15 more removed lines; see GitHub link above)
+   gap: 1rem;
+   height: 100%;
```

#### 323. `bundles/bloxd.io/main.css` (Changed code · before: `L10661-L10680` → after: `L10703-L10704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10703-L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10703-L10704) · [Before (L10661-L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10661-L10680)

```diff
-   text-shadow: -1px -1px 0 #1a1f2e, -1px 0 0 #1a1f2e, -1px 1px 0 #1a1f2e, 0 -1px 0 #1a1f2e, 0 0 0 #1a1f2e, 0 1px 0 #1a1f2e, 1px -1px 0 #1a1f2e, 1px 0 0 #1a1f2e, 1px 1px 0 #1a1f2e
- }
- 
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow .svg-inline--fa,
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow .svg-inline--fa path:only-of-type,
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow.svg-inline--fa path:only-of-type {
-   stroke: #1a1f2e;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
- }
- 
- ... (4 more removed lines; see GitHub link above)
+   overflow: hidden;
+   width: 100%
```

#### 324. `bundles/bloxd.io/main.css` (Changed code · before: `L10683-L10685` → after: `L10707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10707) · [Before (L10683-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10683-L10685)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow .PremiumCurrencyBundleUsualAmount {
-   color: #cfcfcf;
-   font-size: 1rem;
+ .CosmeticPackPrice {
```

#### 325. `bundles/bloxd.io/main.css` (Changed code · before: `L10689` → after: `L10711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10711) · [Before (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10689)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundlePile {
+ .CosmeticShopSuperRankPromo {
```

#### 326. `bundles/bloxd.io/main.css` (Changed code · before: `L10691` → after: `L10713-L10716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10713-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10713-L10716) · [Before (L10691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10691)

```diff
-   background: radial-gradient(closest-side, var(--pileGlow), transparent);
+   background: #3c4b68;
+   border: 1px solid #ffb914;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
```

#### 327. `bundles/bloxd.io/main.css` (Changed code · before: `L10693` → after: `L10718-L10720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10718-L10720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10718-L10720) · [Before (L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10693)

```diff
-   height: 8rem;
+   flex-shrink: 0;
+   font-size: 1.8rem;
+   gap: .8rem;
```

#### 328. `bundles/bloxd.io/main.css` (Changed code · before: `L10695-L10696` → after: `L10722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10722) · [Before (L10695-L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10695-L10696)

```diff
-   position: relative;
-   width: 100%
+   padding: .6rem 2rem
```

#### 329. `bundles/bloxd.io/main.css` (Changed code · before: `L10699-L10702` → after: `L10725-L10726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10725-L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10725-L10726) · [Before (L10699-L10702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10699-L10702)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundlePile img {
-   max-height: 100%;
-   max-width: 100%;
-   object-fit: contain
+ .CosmeticShopSuperRankPromo .CosmeticShopSuperRankPromoIcon {
+   color: #ffb914
```

#### 330. `bundles/bloxd.io/main.css` (Changed code · before: `L10705-L10709` → after: `L10729-L10733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10729-L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10729-L10733) · [Before (L10705-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10705-L10709)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundlePile .PremiumCurrencyBundleBonus {
-   background-color: #1dd06d;
-   bottom: 0;
-   color: #1a1f2e;
-   font-size: .8rem;
+ .CosmeticShopSuperRankPromo .CosmeticShopSuperRankPromoText {
+   -webkit-background-clip: text;
+   background-clip: text;
+   background-image: linear-gradient(140deg, #ffb914 40%, #fcd373);
+   color: transparent;
```

#### 331. `bundles/bloxd.io/main.css` (Changed code · before: `L10716-L10721` → after: `L10738-L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10738-L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10738-L10744) · [Before (L10716-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10716-L10721)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundlePile .PremiumCurrencyBundleHeldBonus {
-   font-size: .6rem;
-   left: .3rem;
-   max-width: 100%;
-   position: absolute;
-   top: .3rem
+ .CosmeticShopBanner {
+   background: #3c4b68;
+   border: .3rem solid #0f0f0f;
+   border-image: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 1;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   flex-shrink: 0
```

#### 332. `bundles/bloxd.io/main.css` (Changed code · before: `L10724-L10728` → after: `L10747-L10754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10747-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10747-L10754) · [Before (L10724-L10728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10724-L10728)

```diff
- .PremiumCurrencyBundle.PremiumCurrencyBundleTier3,
- .PremiumCurrencyBundle.PremiumCurrencyBundleTier4 {
-   --pileGlow: rgba(243, 138, 182, .28);
-   --rays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-71 -71 142 142%27><defs><radialGradient id=%27l%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%27100%27><stop offset=%27.15%27 stop-color=%27rgb%28143,150,252%29%27 stop … [truncated]
-   --rayTurn: 40s
+ .CosmeticShopBanner .CosmeticShopBannerHeader {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   font-size: 1.8rem;
+   gap: .8rem;
+   justify-content: center;
+   padding: .6rem 2rem
```

#### 333. `bundles/bloxd.io/main.css` (Changed code · before: `L10731-L10735` → after: `L10757-L10761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10757-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10757-L10761) · [Before (L10731-L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10731-L10735)

```diff
- .PremiumCurrencyBundle.PremiumCurrencyBundleTier5,
- .PremiumCurrencyBundle.PremiumCurrencyBundleTier6 {
-   --pileGlow: rgba(243, 138, 182, .4);
-   --rays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-71 -71 142 142%27><defs><radialGradient id=%27l%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%27100%27><stop offset=%27.15%27 stop-color=%27rgb%28255,185,20%29%27 stop- … [truncated]
-   --rayTurn: 25s
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerIcon {
+   background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d);
+   background-clip: text;
+   -webkit-background-clip: text;
+   color: transparent
```

#### 334. `bundles/bloxd.io/main.css` (Changed code · before: `L10738-L10741` → after: `L10764-L10767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10764-L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10764-L10767) · [Before (L10738-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10738-L10741)

```diff
- @keyframes premiumCurrencyBundleRays {
-   to {
-     transform: translate(-50%, -50%) rotate(1turn)
-   }
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerSubtitle,
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerTitle,
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
+   font-weight: 800
```

#### 335. `bundles/bloxd.io/main.css` (Changed code · before: `L10744-L10752` → after: `L10770-L10771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10770-L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10770-L10771) · [Before (L10744-L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10744-L10752)

```diff
- .SeasonPassTicket {
-   display: flex;
-   filter: drop-shadow(.12em 0 0 #0f0f0f) drop-shadow(-.12em 0 0 #0f0f0f) drop-shadow(0 .12em 0 #0f0f0f) drop-shadow(0 -.12em 0 #0f0f0f) drop-shadow(.25em .4em 0 rgba(26, 31, 46, .6));
-   font-weight: 900;
-   height: 5em;
-   line-height: 1;
-   position: relative;
-   rotate: var(--ticketTilt);
-   text-transform: uppercase
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
+   color: #ffb914
```

#### 336. `bundles/bloxd.io/main.css` (Changed code · before: `L10755` → after: `L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10774) · [Before (L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10755)

```diff
- .SeasonPassTicket .SeasonPassTicketStub {
+ .CosmeticShopBanner .CosmeticShopBannerContent {
```

#### 337. `bundles/bloxd.io/main.css` (Changed code · before: `L10762-L10763` → after: `L10778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10778) · [Before (L10762-L10763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10762-L10763)

```diff
-   flex: none;
-   font-size: 1em;
+   font-size: 1.4rem;
```

#### 338. `bundles/bloxd.io/main.css` (Changed code · before: `L10765` → after: `L10780-L10781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10780-L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10780-L10781) · [Before (L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10765)

```diff
-   width: 3.3em
+   padding: .4rem 2rem .6rem;
+   text-align: center
```

#### 339. `bundles/bloxd.io/main.css` (Changed code · before: `L10768-L10769` → after: `L10784-L10785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10784-L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10784-L10785) · [Before (L10768-L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10768-L10769)

```diff
- .SeasonPassTicket .SeasonPassTicketStub .HyperRankLogo {
-   height: 2.5em
+ .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentText {
+   max-width: 70rem
```

#### 340. `bundles/bloxd.io/main.css` (Changed code · before: `L10772-L10774` → after: `L10788-L10792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10788-L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10788-L10792) · [Before (L10772-L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10772-L10774)

```diff
- .SeasonPassTicket .SeasonPassTicketStub svg {
-   filter: drop-shadow(0 .06em 0 #0f0f0f);
-   font-size: 2em
+ .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentLink {
+   color: #ffb914;
+   font-weight: 800;
+   text-decoration: underline;
+   white-space: nowrap
```

#### 341. `bundles/bloxd.io/main.css` (Changed code · before: `L10777-L10781` → after: `L10795-L10806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10795-L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10795-L10806) · [Before (L10777-L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10777-L10781)

```diff
- .SeasonPassTicket .SeasonPassTicketBody {
-   align-items: center;
-   background: var(--ticketFill);
-   box-shadow: inset 0 .3em 0 var(--ticketLight), inset 0 -.4em 0 rgba(26, 31, 46, .6);
-   clip-path: polygon(0 0, calc(100% - .4em) 0, calc(100% - .4em) .4em, 100% .4em, 100% calc(50% - .6em), calc(100% - .4em) calc(50% - .6em), calc(100% - .4em) calc(50% + .6em), 100% calc(50% + .6em), 100% calc(100% - .4em), calc(100% - .4em) calc(100% - .4em), calc(100% - .4em) 1 … [truncated]
+ @media(hover:hover) {
+   .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentLink:hover {
+     color: #fcd373
+   }
+ }
+ 
+ .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentLink.pad-focused {
+   color: #fcd373
+ }
+ 
+ .CosmeticPackOwned {
+   background-color: #ffb914;
```

#### 342. `bundles/bloxd.io/main.css` (Changed code · before: `L10783-L10790` → after: `L10808-L10810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10808-L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10808-L10810) · [Before (L10783-L10790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10783-L10790)

```diff
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
-   gap: .15em;
-   justify-content: center;
-   overflow: hidden;
-   position: relative;
-   text-shadow: -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0f, 1px -1px 0 #0f0f0f, 1px 0 0 #0f0f0f, 1px 1px 0 #0f0f0f
+   font-size: 1.2rem;
+   padding: .1rem .5rem .2rem;
+   text-shadow: -1px -1px 0 #303a59, -1px 0 0 #303a59, -1px 1px 0 #303a59, 0 -1px 0 #303a59, 0 0 0 #303a59, 0 1px 0 #303a59, 1px -1px 0 #303a59, 1px 0 0 #303a59, 1px 1px 0 #303a59
```

#### 343. `bundles/bloxd.io/main.css` (Changed code · before: `L10793-L10794` → after: `L10813-L10814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10813-L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10813-L10814) · [Before (L10793-L10794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10793-L10794)

```diff
- .SeasonPassTicket .SeasonPassTicketBody .svg-inline--fa,
- .SeasonPassTicket .SeasonPassTicketBody.svg-inline--fa {
+ .CosmeticPackOwned .svg-inline--fa,
+ .CosmeticPackOwned.svg-inline--fa {
```

#### 344. `bundles/bloxd.io/main.css` (Changed code · before: `L10798-L10800` → after: `L10818-L10820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10818-L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10818-L10820) · [Before (L10798-L10800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10798-L10800)

```diff
- .SeasonPassTicket .SeasonPassTicketBody .svg-inline--fa path:only-of-type,
- .SeasonPassTicket .SeasonPassTicketBody.svg-inline--fa path:only-of-type {
-   stroke: #0f0f0f;
+ .CosmeticPackOwned .svg-inline--fa path:only-of-type,
+ .CosmeticPackOwned.svg-inline--fa path:only-of-type {
+   stroke: #303a59;
```

#### 345. `bundles/bloxd.io/main.css` (Changed code · before: `L10806-L10817` → after: `L10826-L10831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10826-L10831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10826-L10831) · [Before (L10806-L10817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10806-L10817)

```diff
- .SeasonPassTicket .SeasonPassTicketBody:after {
-   background: linear-gradient(105deg, transparent 38%, var(--ticketShine) 44% 50%, transparent 56%);
-   content: "";
-   inset: 0;
-   position: absolute
- }
- 
- .SeasonPassTicket .SeasonPassTicketBody .SeasonPassTicketPass {
-   color: var(--ticketPassInk);
-   font-size: .75em;
-   letter-spacing: .3em;
-   padding-left: .3em
+ .CosmeticPackItemCount {
+   border: .2rem solid #ffb914;
+   color: #ffb914;
+   font-size: 1.2rem;
+   font-weight: 800;
+   padding: 0 .3rem .2rem
```

#### 346. `bundles/bloxd.io/main.css` (Changed code · before: `L10820-L10821` → after: `L10834-L10842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10834-L10842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10834-L10842) · [Before (L10820-L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10820-L10821)

```diff
- .SeasonPassTicket .SeasonPassTicketBody .SeasonPassTicketName {
-   font-size: 1.85em
+ .CosmeticShopDetail {
+   background-color: #303a59;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.4rem;
+   height: 100%;
+   overflow: hidden;
+   position: relative;
+   width: 100%
```

#### 347. `bundles/bloxd.io/main.css` (Changed code · before: `L10824-L10825` → after: `L10845-L10846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10845-L10846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10845-L10846) · [Before (L10824-L10825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10824-L10825)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact {
-   height: 4.5em
+ .CosmeticShopDetail>:not(.PackBackground) {
+   position: relative
```

#### 348. `bundles/bloxd.io/main.css` (Changed code · before: `L10828-L10829` → after: `L10849-L10856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10849-L10856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10849-L10856) · [Before (L10828-L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10828-L10829)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketStub {
-   width: 3em
+ .CosmeticShopDetail .CosmeticShopDetailHeader {
+   align-items: center;
+   background-color: #394980;
+   display: flex;
+   flex-shrink: 0;
+   gap: 1rem;
+   padding: .6rem 1rem;
+   z-index: 1
```

#### 349. `bundles/bloxd.io/main.css` (Changed code · before: `L10832-L10833` → after: `L10859-L10860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10859-L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10859-L10860) · [Before (L10832-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10832-L10833)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketStub .HyperRankLogo {
-   height: 2.2em
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailHeaderSide {
+   width: 15rem
```

#### 350. `bundles/bloxd.io/main.css` (Changed code · before: `L10836-L10837` → after: `L10863-L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10863-L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10863-L10865) · [Before (L10836-L10837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10836-L10837)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketStub svg {
-   font-size: 1.8em
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailBackButton {
+   font-size: 2rem;
+   position: relative
```

#### 351. `bundles/bloxd.io/main.css` (Changed code · before: `L10840-L10841` → after: `L10868-L10873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10868-L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10868-L10873) · [Before (L10840-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10840-L10841)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketBody {
-   padding: 0 .7em
+ @media(pointer:coarse) {
+   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailBackButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 352. `bundles/bloxd.io/main.css` (Changed code · before: `L10844-L10848` → after: `L10876-L10881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10876-L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10876-L10881) · [Before (L10844-L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10844-L10848)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketBody .SeasonPassTicketPass {
-   font-size: 1.25em;
-   letter-spacing: .08em;
-   padding-left: 0;
-   white-space: nowrap
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea {
+   align-items: center;
+   display: flex;
+   flex-grow: 1;
+   gap: 1rem;
+   justify-content: center
```

#### 353. `bundles/bloxd.io/main.css` (Changed code · before: `L10851-L10852` → after: `L10884-L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10884-L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10884-L10888) · [Before (L10851-L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10851-L10852)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketBody .SeasonPassTicketName {
-   font-size: 2em
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticShopDetailTitle {
+   color: #ffb914;
+   font-size: 3rem;
+   font-weight: 800;
+   text-align: center
```

#### 354. `bundles/bloxd.io/main.css` (Changed code · before: `L10855-L10861` → after: `L10891-L10893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10891-L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10891-L10893) · [Before (L10855-L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10855-L10861)

```diff
- .SeasonPassTicket.SeasonPassTicket-hyper {
-   --ticketTilt: -5deg;
-   --ticketStub: linear-gradient(#fff, #cee3ff);
-   --ticketFill: linear-gradient(135deg, #4f94f1, #2e80ee 45%, #463bd9);
-   --ticketLight: rgba(133, 186, 255, .6);
-   --ticketShine: rgba(133, 186, 255, .5);
-   --ticketPassInk: #3fd2f2
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticShopDetailTier {
+   font-size: 1.5rem;
+   margin-top: .3rem
```

#### 355. `bundles/bloxd.io/main.css` (Changed code · before: `L10864-L10870` → after: `L10896-L10897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10896-L10897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10896-L10897) · [Before (L10864-L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10864-L10870)

```diff
- .SeasonPassTicket.SeasonPassTicket-free {
-   --ticketTilt: -3deg;
-   --ticketStub: linear-gradient(#1dd06d, #07940e);
-   --ticketFill: linear-gradient(135deg, #36e785, #1dd06d);
-   --ticketLight: hsla(99, 58%, 71%, .6);
-   --ticketShine: hsla(99, 58%, 71%, .5);
-   --ticketPassInk: #fff
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticPackItemCount {
+   margin-top: .3rem
```

#### 356. `bundles/bloxd.io/main.css` (Changed code · before: `L10873-L10878` → after: `L10900-L10903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10900-L10903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L10900-L10903) · [Before (L10873-L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L10873-L10878)

```diff
- .HyperRankStage {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   justify-content: flex-end;
-   min-height: 0;
+ .CosmeticShopDetail .CosmeticShopBanner {
+   background-color: #ffb914;
+   border-width: 0;
+   box-shadow: none;
```
