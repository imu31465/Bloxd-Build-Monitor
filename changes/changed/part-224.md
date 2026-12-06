# Changed — Bundle Modifications Report (Part 224 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `224 / 231` (**419** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 223](part-223.md) · [Part 225 →](part-225.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1542 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 1268. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10593` → after: `L10593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10593) · [Before (L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10593)

```diff
-             Us + this.treeGenerator.maxTreeHeight >= qs && this.treeGenerator.addTreesToChunk(ss, Ms, qs, as, Fs);
+             Ss + this.treeGenerator.maxTreeHeight >= ts && this.treeGenerator.addTreesToChunk(ss, Cs, ts, os, hs);
```

#### 1269. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10597` → after: `L10597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10597) · [Before (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10597)

```diff
-                 as = Es[Ps + 1],
+                 os = vs[ks + 1],
```

#### 1270. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10600-L10610` → after: `L10600-L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10600-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10600-L10610) · [Before (L10600-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10600-L10610)

```diff
-               for (let qs = Math.max(Ys, 0); qs < Math.min(bs, this.bX); qs++) ss.set(Ms, qs, as, this.waterId);
-               bs >= 0 && bs < this.bX && ss.set(Ms, bs, as, Es[Ps + 4])
-             }
-             let cs, ps, Hs;
-             if (this.addSurfaceBlocks(ss, qs, ts.lilyPads), Qs && Us >= qs && Zs < qs + this.bX)
-               for (let vs = Ms; vs < Ms + this.bX; vs++)
-                 for (let Fs = as; Fs < as + this.bX; Fs++) {
-                   const zs = gs.get(vs, Fs, Ys.g.WaterHeight),
-                     Xs = gs.get(vs, Fs, Ys.g.GroundHeight);
-                   if (zs !== bs.u && Xs >= qs && Xs < qs + this.bX)
-                     if (zs === Xs) ss.set(vs - Ms, Xs - qs, Fs - as, this.sandId);
+               for (let ts = Math.max(Es, 0); ts < Math.min(Ps, this.Zx); ts++) ss.set(Cs, ts, os, this.waterId);
+               Ps >= 0 && Ps < this.Zx && ss.set(Cs, Ps, os, vs[ks + 4])
+             }
+             let ls, Gs, as;
+             if (this.addSurfaceBlocks(ss, ts, ws.lilyPads), us && Ss >= ts && As < ts + this.Zx)
+               for (let zs = Cs; zs < Cs + this.Zx; zs++)
+                 for (let hs = os; hs < os + this.Zx; hs++) {
+                   const ps = Os.get(zs, hs, Es.c.WaterHeight),
+                     xs = Os.get(zs, hs, Es.c.GroundHeight);
+                   if (ps !== Ps.r && xs >= ts && xs < ts + this.Zx)
+                     if (ps === xs) ss.set(zs - Cs, xs - ts, hs - os, this.sandId);
```

#### 1271. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10613` → after: `L10613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10613) · [Before (L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10613)

```diff
-                       if ((0, Ps.N)(Ys, vs, Fs) < 100) cs === Ys[0] && ps === Ys[1] || (cs = Ys[0], ps = Ys[1], Hs = new ds.k(`${this.seed}${cs}${ps}`).next() < .3 ? this.chalkId : this.clayId), ss.set(vs - Ms, Xs - qs, Fs - as, Hs), Xs - 1 >= qs && ss.set(vs - Ms, Xs - 1 - qs, F … [truncated]
+                       if ((0, ks.J)(Es, zs, hs) < 100) ls === Es[0] && Gs === Es[1] || (ls = Es[0], Gs = Es[1], as = new Ds.g(`${this.seed}${ls}${Gs}`).next() < .3 ? this.chalkId : this.clayId), ss.set(zs - Cs, xs - ts, hs - os, as), xs - 1 >= ts && ss.set(zs - Cs, xs - 1 - ts, h … [truncated]
```

#### 1272. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10617` → after: `L10617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10617) · [Before (L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10617)

```diff
-                         ss.set(vs - Ms, Xs - qs, Fs - as, Ys.getLowsoilBlockType(vs, Xs, Fs, Xs))
+                         ss.set(zs - Cs, xs - ts, hs - os, Es.getLowsoilBlockType(zs, xs, hs, xs))
```

#### 1273. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10622-L10626` → after: `L10622-L10626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10622-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10622-L10626) · [Before (L10622-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10622-L10626)

```diff
-               for (let Ys = Ms; Ys < Ms + this.bX; Ys++)
-                 for (let bs = qs; bs < qs + this.bX; bs++)
-                   for (let gs = as; gs < as + this.bX; gs++) {
-                     const vs = Ss.b.getBlockFromFixedPointPrefab(Ys, bs, gs, Ps);
-                     0 !== vs && ss.set(Ys - Ms, bs - qs, gs - as, vs)
+               for (let Es = Cs; Es < Cs + this.Zx; Es++)
+                 for (let Ps = ts; Ps < ts + this.Zx; Ps++)
+                   for (let Os = os; Os < os + this.Zx; Os++) {
+                     const zs = Vs.c.getBlockFromFixedPointPrefab(Es, Ps, Os, ks);
+                     0 !== zs && ss.set(Es - Cs, Ps - ts, Os - os, zs)
```

#### 1274. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10631` → after: `L10631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10631) · [Before (L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10631)

```diff
-               if (ss.get(Ps.x - Ms, Ps.y - qs, Ps.z - as) !== Ys.getBlockId()) continue;
+               if (ss.get(ks.x - Cs, ks.y - ts, ks.z - os) !== Es.getBlockId()) continue;
```

#### 1275. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10645-L10646` → after: `L10645-L10646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10645-L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10645-L10646) · [Before (L10645-L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10645-L10646)

```diff
-               const as = qs[Ps + 1] - Ms;
-               as >= 0 && as < this.bX && ss.set(qs[Ps], as, qs[Ps + 2], qs[Ps + 3])
+               const os = ts[ks + 1] - Cs;
+               os >= 0 && os < this.Zx && ss.set(ts[ks], os, ts[ks + 2], ts[ks + 3])
```

#### 1276. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10660` → after: `L10660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10660) · [Before (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10660)

```diff
-             this.bX = ss, this.biomeSelector = Ms, this.seed = qs, this.random = new ds.k(""), this.lilyPadId = void 0, this.lilyPadId = Ps["Lily Pad"].id
+             this.Zx = ss, this.biomeSelector = Cs, this.seed = ts, this.random = new Ds.g(""), this.lilyPadId = void 0, this.lilyPadId = ks["Lily Pad"].id
```

#### 1277. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10662` → after: `L10662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10662) · [Before (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10662)

```diff
-           getInfoForChunkColumn(ss, Ms, qs, Ps, as, gs) {
+           getInfoForChunkColumn(ss, Cs, ts, ks, os, Os) {
```

#### 1278. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10670-L10674` → after: `L10670-L10674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10670-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10670-L10674) · [Before (L10670-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10670-L10674)

```diff
-             for (let is = ss; is < ss + this.bX; is++)
-               for (let Ds = Ms; Ds < Ms + this.bX; Ds++) {
-                 const ts = this.biomeSelector.getBiomeFromId(as.biomeIds.get(is, Ds)),
-                   Gs = qs.getOrGenerate(is, Ds, Ys.g.GroundHeight),
-                   Zs = qs.getOrGenerate(is, Ds, Ys.g.WaterHeight);
+             for (let Ts = ss; Ts < ss + this.Zx; Ts++)
+               for (let Ms = Cs; Ms < Cs + this.Zx; Ms++) {
+                 const ws = this.biomeSelector.getBiomeFromId(os.biomeIds.get(Ts, Ms)),
+                   Xs = ts.getOrGenerate(Ts, Ms, Es.c.GroundHeight),
+                   As = ts.getOrGenerate(Ts, Ms, Es.c.WaterHeight);
```

#### 1279. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10678-L10679` → after: `L10678-L10679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10678-L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10678-L10679) · [Before (L10678-L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10678-L10679)

```diff
-                 if (Zs !== bs.u) {
-                   Os = !0, Gs < Zs && Fs.push(Us, Qs, Gs + 1, Zs, ts.topwaterBlockType), ts.hasScatteredLakes && 1 === qs.getOrGenerate(is, Ds, Ys.g.IsLake) && (this.random.reseed(`${is}|${Ds}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(is, Ds, qs) && Xs … [truncated]
+                 if (As !== Ps.r) {
+                   Hs = !0, Xs < As && hs.push(Ss, us, Xs + 1, As, ws.topwaterBlockType), ws.hasScatteredLakes && 1 === ts.getOrGenerate(Ts, Ms, Es.c.IsLake) && (this.random.reseed(`${Ts}|${Ms}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(Ts, Ms, ts) && xs … [truncated]
```

#### 1280. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10683-L10684` → after: `L10683-L10684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10683-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10683-L10684) · [Before (L10683-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10683-L10684)

```diff
-                 if (ts.hasScatteredLakes && this.isBesideLake(is, Ds, qs) && (this.random.reseed(`${is}|${Ds}|${this.seed}oasisShore`), this.random.next() < .85 && (zs.push(Us, Gs, Qs), Ws = this.biomeSelector.baseBiome.floraGenerator)), !vs.e.isInCave(is, Gs, Ds, Ps) && !Ss.b.is … [truncated]
-                   for (let qs = Gs + 1; qs <= Gs + ts.maxFloraHeight; qs += this.bX) ds.startY = qs, Ws.addBiomeFloraToColumn(ds, ss, Ms, is, qs, Ds, Gs)
+                 if (ws.hasScatteredLakes && this.isBesideLake(Ts, Ms, ts) && (this.random.reseed(`${Ts}|${Ms}|${this.seed}oasisShore`), this.random.next() < .85 && (ps.push(Ss, Xs, us), ns = this.biomeSelector.baseBiome.floraGenerator)), !zs.b.isInCave(Ts, Xs, Ms, ks) && !Vs.c.is … [truncated]
+                   for (let ts = Xs + 1; ts <= Xs + ws.maxFloraHeight; ts += this.Zx) Ds.startY = ts, ns.addBiomeFloraToColumn(Ds, ss, Cs, Ts, ts, Ms, Xs)
```

#### 1281. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10697` → after: `L10697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10697) · [Before (L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10697)

```diff
-             return qs.getOrGenerate(ss + 1, Ms, Ys.g.WaterHeight) !== bs.u && qs.getOrGenerate(ss - 1, Ms, Ys.g.WaterHeight) !== bs.u && qs.getOrGenerate(ss, Ms + 1, Ys.g.WaterHeight) !== bs.u && qs.getOrGenerate(ss, Ms - 1, Ys.g.WaterHeight) !== bs.u
+             return ts.getOrGenerate(ss + 1, Cs, Es.c.WaterHeight) !== Ps.r && ts.getOrGenerate(ss - 1, Cs, Es.c.WaterHeight) !== Ps.r && ts.getOrGenerate(ss, Cs + 1, Es.c.WaterHeight) !== Ps.r && ts.getOrGenerate(ss, Cs - 1, Es.c.WaterHeight) !== Ps.r
```

#### 1282. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10703` → after: `L10703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10703) · [Before (L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10703)

```diff
-             return qs.getOrGenerate(ss, Ms, Ys.g.WaterHeight) !== bs.u && 1 === qs.getOrGenerate(ss, Ms, Ys.g.IsLake)
+             return ts.getOrGenerate(ss, Cs, Es.c.WaterHeight) !== Ps.r && 1 === ts.getOrGenerate(ss, Cs, Es.c.IsLake)
```

#### 1283. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10706` → after: `L10706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10706) · [Before (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10706)

```diff
-         var wM = qs(43212);
+         var eC = ts(43271);
```

#### 1284. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10709` → after: `L10709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10709) · [Before (L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10709)

```diff
-           constructor(ss, Ms, qs, as, bs, gs, Fs, zs, Xs) {
+           constructor(ss, Cs, ts, os, Ps, Os, hs, ps, xs) {
```

#### 1285. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10711` → after: `L10711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10711) · [Before (L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10711)

```diff
-             if (this.bX = ss, this.hashChunkContents = Xs, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             if (this.Zx = ss, this.hashChunkContents = xs, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
```

#### 1286. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10713` → after: `L10713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10713) · [Before (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10713)

```diff
-               rM = new DM.d("chunk columns", ss, 4e4)
+               NC = new wC.b("chunk columns", ss, 4e4)
```

#### 1287. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10715-L10716` → after: `L10715-L10716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10715-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10715-L10716) · [Before (L10715-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10715-L10716)

```diff
-             this.chunkColumnInfos = rM.partition(), this.caveGenerator = new vs.e(as, ss, Ms, null !== (ds = null === Fs || void 0 === Fs ? void 0 : Fs.LP.lP) && void 0 !== ds ? ds : "Lava");
-             const Gs = new SM(Ms, as, ss, null !== (os = null === Fs || void 0 === Fs ? void 0 : Fs.ba) && void 0 !== os ? os : [...cM, ...null !== (Bs = null === zs || void 0 === zs ? void 0 : zs.Ba) && void 0 !== Bs ? Bs : []]),
+             this.chunkColumnInfos = NC.partition(), this.caveGenerator = new zs.b(os, ss, Cs, null !== (Ds = null === hs || void 0 === hs ? void 0 : hs.Yk.ek) && void 0 !== Ds ? Ds : "Lava");
+             const Xs = new GC(Cs, os, ss, null !== (qs = null === hs || void 0 === hs ? void 0 : hs.Ao) && void 0 !== qs ? qs : [...VC, ...null !== (fs = null === ps || void 0 === ps ? void 0 : ps.bo) && void 0 !== fs ? fs : []]),
```

#### 1288. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10718` → after: `L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10718) · [Before (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10718)

```diff
-                 bX: ss,
+                 Zx: ss,
```

#### 1289. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10721` → after: `L10721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10721) · [Before (L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10721)

```diff
-                 seed: as,
+                 seed: os,
```

#### 1290. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10726-L10731` → after: `L10726-L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10726-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10726-L10731) · [Before (L10726-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10726-L10731)

```diff
-               Us = null !== (Os = null === Fs || void 0 === Fs ? void 0 : Fs.sa) && void 0 !== Os ? Os : null,
-               Qs = null !== (is = null === zs || void 0 === zs ? void 0 : zs.buildBiomes) && void 0 !== is ? is : null,
-               Ws = null !== Us ? (0, pM.h)(Us, Zs) : null !== Qs ? this.buildTerrainBiomes(Qs, Zs) : (0, pM.k)(Zs);
-             this.biomeSelector = new pM.e(this, Gs, as, ss, Ms, Ws), this.treeGenerator = new JM(this, this.biomeSelector, ss, as, Ms), this.fixedPointPrefabTracker = new Ss.b(gs, ss), this.prefabGenerator = new bM({
-               seed: as,
-               bX: ss,
+               Ss = null !== (Hs = null === hs || void 0 === hs ? void 0 : hs.qo) && void 0 !== Hs ? Hs : null,
+               us = null !== (Ts = null === ps || void 0 === ps ? void 0 : ps.buildBiomes) && void 0 !== Ts ? Ts : null,
+               ns = null !== Ss ? (0, aC.g)(Ss, As) : null !== us ? this.buildTerrainBiomes(us, As) : (0, aC.i)(As);
+             this.biomeSelector = new aC.c(this, Xs, os, ss, Cs, ns), this.treeGenerator = new TC(this, this.biomeSelector, ss, os, Cs), this.fixedPointPrefabTracker = new Vs.c(Os, ss), this.prefabGenerator = new PC({
+               seed: os,
+               Zx: ss,
```

#### 1291. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10735` → after: `L10735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10735) · [Before (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10735)

```diff
-                 [Ys.o.SURFACE]: {
+                 [Es.k.SURFACE]: {
```

#### 1292. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10737` → after: `L10737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10737) · [Before (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10737)

```diff
-                     [Ys.k.MEDIUM]: {
+                     [Es.h.MEDIUM]: {
```

#### 1293. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10740` → after: `L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10740) · [Before (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10740)

```diff
-                     [Ys.k.HIGH]: {
+                     [Es.h.HIGH]: {
```

#### 1294. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10743` → after: `L10743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10743) · [Before (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10743)

```diff
-                     [Ys.k.VERY_HIGH]: {
+                     [Es.h.VERY_HIGH]: {
```

#### 1295. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10748` → after: `L10748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10748) · [Before (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10748)

```diff
-                 [Ys.o.UNDERGROUND]: {
+                 [Es.k.UNDERGROUND]: {
```

#### 1296. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10750` → after: `L10750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10750) · [Before (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10750)

```diff
-                     [Ys.k.MEDIUM]: {
+                     [Es.h.MEDIUM]: {
```

#### 1297. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10753-L10754` → after: `L10753-L10754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10753-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10753-L10754) · [Before (L10753-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10753-L10754)

```diff
-                     [Ys.k.HIGH]: null,
-                     [Ys.k.VERY_HIGH]: null
+                     [Es.h.HIGH]: null,
+                     [Es.h.VERY_HIGH]: null
```

#### 1298. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10759` → after: `L10759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10759) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10759)

```diff
-             }), this.noWaterHeightmapGenerator = new wM.f((0, wM.i)(as)), this.heightmapPerturb = new Ps.j([{
+             }), this.noWaterHeightmapGenerator = new eC.g((0, eC.h)(os)), this.heightmapPerturb = new ks.f([{
```

#### 1299. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10768` → after: `L10768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10768) · [Before (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10768)

```diff
-             }], `${as}HeightmapPerturb`);
+             }], `${os}HeightmapPerturb`);
```

#### 1300. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10774` → after: `L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10774) · [Before (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10774)

```diff
-             this.waterBodyGenerator = new QM(this.biomeSelector, this.noWaterHeightmapGenerator, as, ss, Es, this.needOutsideWaterDist, bs, null === (Ds = null === Fs || void 0 === Fs ? void 0 : Fs.xP) || void 0 === Ds || Ds), this.caveDecorationGenerator = new eM(Ms, ss, as, nul … [truncated]
+             this.waterBodyGenerator = new nC(this.biomeSelector, this.noWaterHeightmapGenerator, os, ss, vs, this.needOutsideWaterDist, Ps, null === (Ms = null === hs || void 0 === hs ? void 0 : hs.Ik) || void 0 === Ms || Ms), this.caveDecorationGenerator = new QC(Cs, ss, os, nul … [truncated]
```

#### 1301. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10779` → after: `L10779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10779) · [Before (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10779)

```diff
-                 specialBlocks: as
+                 specialBlocks: os
```

#### 1302. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10782-L10783` → after: `L10782-L10783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10782-L10783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10782-L10783) · [Before (L10782-L10783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10782-L10783)

```diff
-                 hash: this.hashChunkContents(ss.data, JSON.stringify(as)),
-                 specialBlocks: as
+                 hash: this.hashChunkContents(ss.data, JSON.stringify(os)),
+                 specialBlocks: os
```

#### 1303. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10785-L10786` → after: `L10785-L10786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10785-L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10785-L10786) · [Before (L10785-L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10785-L10786)

```diff
-             } catch (as) {
-               return console.log(as.stack), void console.error(as.stack)
+             } catch (os) {
+               return console.log(os.stack), void console.error(os.stack)
```

#### 1304. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10793` → after: `L10793-L10794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10793-L10794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10793-L10794) · [Before (L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10793)

```diff
-             const qs = this.bX,
+             const ts = this.Zx,
+               ks = Math.floor(ss / ts) * ts,
```

#### 1305. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10797` → after: `L10797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10797) · [Before (L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10797)

```diff
-             return this.getClosestBiomesForChunk(Ps, as).getOrGenerate(Ps + Ys, as + Ys)[0].biome.oreGenerator.getOreBlocksForChunk(Ps, as)
+             return this.getClosestBiomesForChunk(ks, os).getOrGenerate(ks + Es, os + Es)[0].biome.oreGenerator.getOreBlocksForChunk(ks, os)
```

#### 1306. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10810-L10811` → after: `L10810-L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10810-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10810-L10811) · [Before (L10810-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10810-L10811)

```diff
-               var as;
-               if ((null !== (as = Ps.get(Ys.key)) && void 0 !== as ? as : Ys) !== Ys) throw new Error(`A world-gen terrain built two biomes keyed "${Ys.key}"`);
+               var os;
+               if ((null !== (os = ks.get(Es.key)) && void 0 !== os ? os : Es) !== Es) throw new Error(`A world-gen terrain built two biomes keyed "${Es.key}"`);
```

#### 1307. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10816` → after: `L10816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10816) · [Before (L10816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10816)

```diff
-           getPrefabLootChests(ss, Ms, qs, Ps, as) {
+           getPrefabLootChests(ss, Cs, ts, ks, os) {
```

#### 1308. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10820-L10822` → after: `L10820-L10822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10820-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10820-L10822) · [Before (L10820-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10820-L10822)

```diff
-               if (void 0 !== as && vs.prefab.name !== as) continue;
-               const ss = `${Math.floor(vs.x/this.bX)}|${Math.floor(vs.z/this.bX)}`,
-                 Ms = null !== (bs = Ys.get(ss)) && void 0 !== bs ? bs : [];
+               if (void 0 !== os && zs.prefab.name !== os) continue;
+               const ss = `${Math.floor(zs.x/this.Zx)}|${Math.floor(zs.z/this.Zx)}`,
+                 Cs = null !== (Ps = Es.get(ss)) && void 0 !== Ps ? Ps : [];
```

#### 1309. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10827-L10828` → after: `L10827-L10828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10827-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10827-L10828) · [Before (L10827-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10827-L10828)

```diff
-               const ss = Math.floor(vs[0].x / this.bX) * this.bX,
-                 Ms = Math.floor(vs[0].z / this.bX) * this.bX,
+               const ss = Math.floor(zs[0].x / this.Zx) * this.Zx,
+                 Cs = Math.floor(zs[0].z / this.Zx) * this.Zx,
```

#### 1310. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10833-L10835` → after: `L10833-L10835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10833-L10835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10833-L10835) · [Before (L10833-L10835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10833-L10835)

```diff
-                 as = this.getHeightMapVals(ss, Ms, qs, Ps),
-                 Ys = this.caveGenerator.getCaveHeightmapVals(ss, Ms, as),
-                 bs = this.prefabGenerator.getPrefabsForChunk(ss, Ms, as, qs, Ys, Ps, this.biomeSelector);
+                 os = this.getHeightMapVals(ss, Cs, ts, ks),
+                 Es = this.caveGenerator.getCaveHeightmapVals(ss, Cs, os),
+                 Ps = this.prefabGenerator.getPrefabsForChunk(ss, Cs, os, ts, Es, ks, this.biomeSelector);
```

#### 1311. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10849` → after: `L10849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10849) · [Before (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10849)

```diff
-                   SP: Fs.prefab.name
+                   yk: hs.prefab.name
```

#### 1312. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10857` → after: `L10857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10857) · [Before (L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10857)

```diff
-               biomeInfos: as,
+               biomeInfos: os,
```

#### 1313. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10867` → after: `L10867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10867) · [Before (L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10867)

```diff
-             return this.chunkFiller.fillChunk(ss, Ms, qs, Ps, Ys, gs, vs, bs, Fs, as, zs, Xs, ds)
+             return this.chunkFiller.fillChunk(ss, Cs, ts, ks, Es, Os, zs, Ps, hs, os, ps, xs, Ds)
```

#### 1314. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10875` → after: `L10875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10875) · [Before (L10875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10875)

```diff
-                 nearestFixedPrefabInfoForChunk: as,
+                 nearestFixedPrefabInfoForChunk: os,
```

#### 1315. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10878` → after: `L10878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10878) · [Before (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10878)

```diff
-               bs = this.getHeightMapVals(ss, Ms, Ps, as),
+               Ps = this.getHeightMapVals(ss, Cs, ks, os),
```

#### 1316. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10880-L10882` → after: `L10880-L10882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10880-L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10880-L10882) · [Before (L10880-L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10880-L10882)

```diff
-               vs = this.prefabGenerator.getPrefabsForChunk(ss, Ms, bs, Ps, gs, as, this.biomeSelector),
-               Fs = this.treeGenerator.getTreesForChunk(ss, Ms, bs, Ps, gs, vs, as),
-               zs = Ps.getOrGenerate(ss + Math.floor(this.bX / 2), Ms + Math.floor(this.bX / 2))[0].biome.oreGenerator.getOreBlocksForChunk(ss, Ms),
+               zs = this.prefabGenerator.getPrefabsForChunk(ss, Cs, Ps, ks, Os, os, this.biomeSelector),
+               hs = this.treeGenerator.getTreesForChunk(ss, Cs, Ps, ks, Os, zs, os),
+               ps = ks.getOrGenerate(ss + Math.floor(this.Zx / 2), Cs + Math.floor(this.Zx / 2))[0].biome.oreGenerator.getOreBlocksForChunk(ss, Cs),
```

#### 1317. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10885` → after: `L10885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10885) · [Before (L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10885)

```diff
-               os = this.surfaceGenerator.getInfoForChunkColumn(ss, Ms, bs, gs, ds, as),
+               qs = this.surfaceGenerator.getInfoForChunkColumn(ss, Cs, Ps, Os, Ds, os),
```

#### 1318. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10900` → after: `L10900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10900) · [Before (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10900)

```diff
-             return Ps.t.create(this.bX, [ss, Ms], this.biomeSelector)
+             return ks.q.create(this.Zx, [ss, Cs], this.biomeSelector)
```

#### 1319. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10902-L10904` → after: `L10902-L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10902-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10902-L10904) · [Before (L10902-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10902-L10904)

```diff
-           getHeightMapVals(ss, Ms, qs, as) {
-             const bs = new wM.c(qs, as, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
-             return Ps.q.create(this.bX, [ss, Ms], Ys.g.NumFields, bs)
+           getHeightMapVals(ss, Cs, ts, os) {
+             const Ps = new eC.e(ts, os, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
+             return ks.p.create(this.Zx, [ss, Cs], Es.c.NumFields, Ps)
```

#### 1320. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10908` → after: `L10908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10908) · [Before (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10908)

```diff
-       43214: (ss, Ms, qs) => {
+       43275: (ss, Cs, ts) => {
```

#### 1321. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10910-L10913` → after: `L10910-L10914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10910-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10910-L10914) · [Before (L10910-L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10910-L10913)

```diff
-           d: () => Rs,
-           h: () => cs,
-           j: () => Ws,
-           n: () => Es,
+           c: () => Ws,
+           e: () => ls,
+           f: () => ns,
+           i: () => vs,
+           m: () => Bs,
```

#### 1322. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10916` → after: `L10917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10917) · [Before (L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10916)

```diff
-           t: () => Ks,
+           u: () => As,
```

#### 1323. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10921-L10923` → after: `L10923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10923) · [Before (L10921-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10921-L10923)

```diff
-           I: () => Us,
-           K: () => ts,
-           N: () => Ds
+           J: () => Ms
```

#### 1324. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10925-L10926` → after: `L10925-L10926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10925-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10925-L10926) · [Before (L10925-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10925-L10926)

```diff
-         var Ps = qs(4550),
-           as = qs.n(Ps);
+         var ks = ts(4627),
+           os = ts.n(ks);
```

#### 1325. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10942` → after: `L10942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10942) · [Before (L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10942)

```diff
-                 as = 1;
+                 os = 1;
```

#### 1326. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10959-L10960` → after: `L10959-L10960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10959-L10960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10959-L10960) · [Before (L10959-L10960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10959-L10960)

```diff
-                 const ss = 2091639 * Ms + 2.3283064365386963e-10 * as;
-                 return Ms = qs, qs = Ps, Ps = ss - (as = 0 | ss)
+                 const ss = 2091639 * Cs + 2.3283064365386963e-10 * os;
+                 return Cs = ts, ts = ks, ks = ss - (os = 0 | ss)
```

#### 1327. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10968-L10969` → after: `L10968-L10969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10968-L10969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10968-L10969) · [Before (L10968-L10969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10968-L10969)

```diff
-                   as = Ms[qs];
-                 Ms[qs] = Ms[Ps], Ms[Ps] = as
+                   os = Cs[ts];
+                 Cs[ts] = Cs[ks], Cs[ks] = os
```

#### 1328. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10978` → after: `L10978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10978) · [Before (L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10978)

```diff
-             let as = 0,
+             let os = 0,
```

#### 1329. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10998` → after: `L10998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10998) · [Before (L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10998)

```diff
-               Es *= Es, as = Es * Es * (Xs[ss] * Bs + Xs[ss + 1] * Os)
+               vs *= vs, os = vs * vs * (xs[ss] * fs + xs[ss + 1] * Hs)
```

#### 1330. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11010` → after: `L11010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11010) · [Before (L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11010)

```diff
-             return 70 * (as + gs + vs)
+             return 70 * (os + Os + zs)
```

#### 1331. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11014` → after: `L11014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11014) · [Before (L11014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11014)

```diff
-               as = this.perm;
+               os = this.perm;
```

#### 1332. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11028` → after: `L11028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11028) · [Before (L11028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11028)

```diff
-               Hs = Gs - Qs + vs,
+               as = Xs - us + zs,
```

#### 1333. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11041` → after: `L11041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11041) · [Before (L11041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11041)

```diff
-               const ss = 3 * Ps[Ts + as[ls + as[As]]];
+               const ss = 3 * ks[Ls + os[gs + os[Us]]];
```

#### 1334. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11044` → after: `L11044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11044) · [Before (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11044)

```diff
-             let Rs = .6 - Ss * Ss - ps * ps - Hs * Hs;
+             let Ws = .6 - Vs * Vs - Gs * Gs - as * as;
```

#### 1335. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11047-L11048` → after: `L11047-L11048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11047-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11047-L11048) · [Before (L11047-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11047-L11048)

```diff
-               const ss = 3 * Ps[Ts + Zs + as[ls + Us + as[As + Qs]]];
-               Rs *= Rs, bs = Rs * Rs * (Xs[ss] * Ss + Xs[ss + 1] * ps + Xs[ss + 2] * Hs)
+               const ss = 3 * ks[Ls + As + os[gs + Ss + os[Us + us]]];
+               Ws *= Ws, Ps = Ws * Ws * (xs[ss] * Vs + xs[ss + 1] * Gs + xs[ss + 2] * as)
```

#### 1336. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11053` → after: `L11053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11053) · [Before (L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11053)

```diff
-               const ss = 3 * Ps[Ts + Ws + as[ls + Es + as[As + cs]]];
+               const ss = 3 * ks[Ls + ns + os[gs + vs + os[Us + ls]]];
```

#### 1337. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11059` → after: `L11059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11059) · [Before (L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11059)

```diff
-               const ss = 3 * Ps[Ts + 1 + as[ls + 1 + as[As + 1]]];
+               const ss = 3 * ks[Ls + 1 + os[gs + 1 + os[Us + 1]]];
```

#### 1338. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11065` → after: `L11065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11065) · [Before (L11065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11065)

```diff
-             const as = this.perm;
+             const os = this.perm;
```

#### 1339. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11083` → after: `L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11083) · [Before (L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11083)

```diff
-               Hs = Es >= 3 ? 1 : 0,
+               as = vs >= 3 ? 1 : 0,
```

#### 1340. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11095` → after: `L11095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11095) · [Before (L11095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11095)

```diff
-               ys = Zs - Hs + zs,
+               is = As - as + ps,
```

#### 1341. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11117` → after: `L11117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11117) · [Before (L11117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11117)

```diff
-               const ss = as[YM + as[bM + as[gM + as[vM]]]] % 32 * 4;
+               const ss = os[EC + os[PC + os[OC + os[zC]]]] % 32 * 4;
```

#### 1342. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11123` → after: `L11123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11123) · [Before (L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11123)

```diff
-               const ss = as[YM + ps + as[bM + Hs + as[gM + Ks + as[vM + ns]]]] % 32 * 4;
+               const ss = os[EC + Gs + os[PC + as + os[OC + Fs + os[zC + Bs]]]] % 32 * 4;
```

#### 1343. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11129` → after: `L11129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11129) · [Before (L11129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11129)

```diff
-               const ss = as[YM + Is + as[bM + ks + as[gM + xs + as[vM + Ls]]]] % 32 * 4;
+               const ss = os[EC + bs + os[PC + cs + os[OC + Ks + os[zC + Rs]]]] % 32 * 4;
```

#### 1344. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11135` → after: `L11135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11135) · [Before (L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11135)

```diff
-               const ss = as[YM + Ts + as[bM + ls + as[gM + As + as[vM + fs]]]] % 32 * 4;
+               const ss = os[EC + Ls + os[PC + gs + os[OC + Us + os[zC + ys]]]] % 32 * 4;
```

#### 1345. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11141` → after: `L11141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11141) · [Before (L11141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11141)

```diff
-               const ss = as[YM + 1 + as[bM + 1 + as[gM + 1 + as[vM + 1]]]] % 32 * 4;
+               const ss = os[EC + 1 + os[PC + 1 + os[OC + 1 + os[zC + 1]]]] % 32 * 4;
```

#### 1346. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11147` → after: `L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11147) · [Before (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11147)

```diff
-         var Bs = qs(43222);
+         var fs = ts(43279);
```

#### 1347. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11161-L11162` → after: `L11161-L11162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11161-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11161-L11162) · [Before (L11161-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11161-L11162)

```diff
-             as = ss[1] - qs;
-           return Ps * Ps + as * as
+             os = ss[1] - ts;
+           return ks * ks + os * os
```

#### 1348. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11167-L11168` → after: `L11167-L11168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11167-L11168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11167-L11168) · [Before (L11167-L11168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11167-L11168)

```diff
-             as = ss[1] - qs;
-           return Math.sqrt(Ps * Ps + as * as)
+             os = ss[1] - ts;
+           return Math.sqrt(ks * ks + os * os)
```

#### 1349. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11173` → after: `L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11173) · [Before (L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11173)

```diff
-             as = ((ss[0] - Ms[0]) * (qs[0] - Ms[0]) + (ss[1] - Ms[1]) * (qs[1] - Ms[1])) / Ps;
+             os = ((ss[0] - Cs[0]) * (ts[0] - Cs[0]) + (ss[1] - Cs[1]) * (ts[1] - Cs[1])) / ks;
```

#### 1350. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11175-L11176` → after: `L11175-L11176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11175-L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11175-L11176) · [Before (L11175-L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11175-L11176)

```diff
-           return as < 0 ? (Ys = Ms[0], bs = Ms[1], gs = 0) : as > 1 ? (Ys = qs[0], bs = qs[1], gs = 1) : (Ys = Ms[0] + as * (qs[0] - Ms[0]), bs = Ms[1] + as * (qs[1] - Ms[1]), gs = as), {
-             Qz: ts(ss, Ys, bs),
+           return os < 0 ? (Es = Cs[0], Ps = Cs[1], Os = 0) : os > 1 ? (Es = ts[0], Ps = ts[1], Os = 1) : (Es = Cs[0] + os * (ts[0] - Cs[0]), Ps = Cs[1] + os * (ts[1] - Cs[1]), Os = os), {
+             kx: ws(ss, Es, Ps),
```

#### 1351. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11184-L11185` → after: `L11184-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11184-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11184-L11185) · [Before (L11184-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11184-L11185)

```diff
-             as = ((ss[0] - Ms[0]) * (qs[0] - Ms[0]) + (ss[1] - Ms[1]) * (qs[1] - Ms[1])) / Ps;
-           return ts(ss, Ms[0] + as * (qs[0] - Ms[0]), Ms[1] + as * (qs[1] - Ms[1]))
+             os = ((ss[0] - Cs[0]) * (ts[0] - Cs[0]) + (ss[1] - Cs[1]) * (ts[1] - Cs[1])) / ks;
+           return ws(ss, Cs[0] + os * (ts[0] - Cs[0]), Cs[1] + os * (ts[1] - Cs[1]))
```

#### 1352. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11207` → after: `L11207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11207) · [Before (L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11207)

```diff
-             for (let qs = 0; qs < ss.length; qs++) this._simplexes.push(new os(`${Ms}${qs}`))
+             for (let ts = 0; ts < ss.length; ts++) this._simplexes.push(new qs(`${Cs}${ts}`))
```

#### 1353. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11221` → after: `L11221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11221) · [Before (L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11221)

```diff
-                 amplitude: as,
+                 amplitude: os,
```

#### 1354. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11224` → after: `L11224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11224) · [Before (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11224)

```diff
-               qs += this._simplexes[Ps].noise2D(ss * Ys, Ms * Ys) * as
+               ts += this._simplexes[ks].noise2D(ss * Es, Cs * Es) * os
```

#### 1355. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11232` → after: `L11232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11232) · [Before (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11232)

```diff
-             for (let as = 0; as < ss.length; as++) this._simplexes.push(new os(`${qs}${as}`));
+             for (let os = 0; os < ss.length; os++) this._simplexes.push(new qs(`${ts}${os}`));
```

#### 1356. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11235` → after: `L11235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11235) · [Before (L11235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11235)

```diff
-             for (let as = this.remainingAmplitudes.length - 1; as >= 0; as--) Ps += this.customOctaves[as].amplitude, this.remainingAmplitudes[as] = Ps
+             for (let os = this.remainingAmplitudes.length - 1; os >= 0; os--) ks += this.customOctaves[os].amplitude, this.remainingAmplitudes[os] = ks
```

#### 1357. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11242` → after: `L11242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11242) · [Before (L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11242)

```diff
-                 amplitude: as,
+                 amplitude: os,
```

#### 1358. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11245` → after: `L11245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11245) · [Before (L11245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11245)

```diff
-               qs += this._simplexes[Ps].noise2D(ss * Ys, Ms * Ys) * as
+               ts += this._simplexes[ks].noise2D(ss * Es, Cs * Es) * os
```

#### 1359. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11254` → after: `L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11254) · [Before (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11254)

```diff
-             this.array = as()(new Int16Array(qs * qs), [qs, qs])
+             this.array = os()(new Int16Array(ts * ts), [ts, ts])
```

#### 1360. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11265` → after: `L11265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11265) · [Before (L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11265)

```diff
-             this.chunkBottomLeft = Ms, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + ss - 1, this.chunkBottomLeft[1] + ss - 1], this.array = as()(new Int16Array(ss * ss * qs * Ps), [ss, ss, qs, Ps])
+             this.chunkBottomLeft = Cs, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + ss - 1, this.chunkBottomLeft[1] + ss - 1], this.array = os()(new Int16Array(ss * ss * ts * ks), [ss, ss, ts, ks])
```

#### 1361. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11270-L11271` → after: `L11270-L11271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11270-L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11270-L11271) · [Before (L11270-L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11270-L11271)

```diff
-           set(ss, Ms, qs, Ps, as) {
-             this.array.set(ss - this.chunkBottomLeft[0], Ms - this.chunkBottomLeft[1], qs, Ps, as)
+           set(ss, Cs, ts, ks, os) {
+             this.array.set(ss - this.chunkBottomLeft[0], Cs - this.chunkBottomLeft[1], ts, ks, os)
```

#### 1362. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11280` → after: `L11280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11280) · [Before (L11280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11280)

```diff
-                   for (let as = 0; as < this.array.shape[3]; as++) this.array.set(Ms, qs, Ps, as, ss)
+                   for (let os = 0; os < this.array.shape[3]; os++) this.array.set(Cs, ts, ks, os, ss)
```

#### 1363. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11285` → after: `L11285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11285) · [Before (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11285)

```diff
-             this.chunkBottomLeft = Ms, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + ss - 1, this.chunkBottomLeft[1] + ss - 1], this.array = as()(new Int16Array(ss * ss * qs), [ss, ss, qs])
+             this.chunkBottomLeft = Cs, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + ss - 1, this.chunkBottomLeft[1] + ss - 1], this.array = os()(new Int16Array(ss * ss * ts), [ss, ss, ts])
```

#### 1364. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11297` → after: `L11297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11297) · [Before (L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11297)

```diff
-         class Hs {
+         class as {
```

#### 1365. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11303` → after: `L11303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11303) · [Before (L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11303)

```diff
-             this.chunkTopRight = [this.chunkBottomLeft[0] + ss - 1, this.chunkBottomLeft[1] + ss - 1], this.array = as()(Ys, [Ps, Ps])
+             this.chunkTopRight = [this.chunkBottomLeft[0] + ss - 1, this.chunkBottomLeft[1] + ss - 1], this.array = os()(Es, [ks, ks])
```

#### 1366. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11320-L11321` → after: `L11320-L11321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11320-L11321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11320-L11321) · [Before (L11320-L11321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11320-L11321)

```diff
-             const Ps = new Hs(ss, Ms);
-             for (let as = Ms[0]; as < Ms[0] + ss; as++)
+             const ks = new as(ss, Cs);
+             for (let os = Cs[0]; os < Cs[0] + ss; os++)
```

#### 1367. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11323-L11324` → after: `L11323-L11324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11323-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11323-L11324) · [Before (L11323-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11323-L11324)

```diff
-                 const ss = qs.generate(as, Ys);
-                 Ps.set(as, Ys, ss)
+                 const ss = ts.generate(os, Es);
+                 ks.set(os, Es, ss)
```

#### 1368. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11388` → after: `L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11388) · [Before (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11388)

```diff
-             if (void 0 === Ps) throw new Error(`Number not found for x=${ss}, z=${Ms}, thirdIndex=${qs}`);
+             if (void 0 === ks) throw new Error(`Number not found for x=${ss}, z=${Cs}, thirdIndex=${ts}`);
```

#### 1369. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11400` → after: `L11400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11400) · [Before (L11400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11400)

```diff
-             const as = new ps(ss, Ms, qs);
+             const os = new Gs(ss, Cs, ts);
```

#### 1370. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11402-L11403` → after: `L11402-L11403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11402-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11402-L11403) · [Before (L11402-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11402-L11403)

```diff
-               for (let qs = Ms[1]; qs < Ms[1] + ss; qs++) Ps.generateAndSet(Ys, qs, as);
-             return new Ts(as, Ps)
+               for (let ts = Cs[1]; ts < Cs[1] + ss; ts++) ks.generateAndSet(Es, ts, os);
+             return new Ls(os, ks)
```

#### 1371. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11422-L11423` → after: `L11422-L11423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11422-L11423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11422-L11423) · [Before (L11422-L11423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11422-L11423)

```diff
-             var as, Ys;
-             return null === (as = this.columns.get(ss, Ms)) || void 0 === as || null === (Ys = as[qs]) || void 0 === Ys ? void 0 : Ys[Ps]
+             var os, Es;
+             return null === (os = this.columns.get(ss, Cs)) || void 0 === os || null === (Es = os[ts]) || void 0 === Es ? void 0 : Es[ks]
```

#### 1372. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11425` → after: `L11425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11425) · [Before (L11425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11425)

```diff
-           set(ss, Ms, qs, Ps, as) {
+           set(ss, Cs, ts, ks, os) {
```

#### 1373. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11427` → after: `L11427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11427) · [Before (L11427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11427)

```diff
-             Ys[qs] || (Ys[qs] = []), Ys[qs][Ps] = as
+             Es[ts] || (Es[ts] = []), Es[ts][ks] = os
```

#### 1374. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11436-L11438` → after: `L11436-L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11436-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11436-L11438) · [Before (L11436-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11436-L11438)

```diff
-             const as = this.outerSparseArray.get(ss, Ms, qs, Ps);
-             if (void 0 === as) throw new Error(`Number not found for x=${ss}, z=${Ms}, thirdIndex=${qs}, fourthIndex=${Ps}`);
-             return as
+             const os = this.outerSparseArray.get(ss, Cs, ts, ks);
+             if (void 0 === os) throw new Error(`Number not found for x=${ss}, z=${Cs}, thirdIndex=${ts}, fourthIndex=${ks}`);
+             return os
```

#### 1375. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11448` → after: `L11448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11448) · [Before (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11448)

```diff
-           static create(ss, Ms, qs, Ps, as) {
+           static create(ss, Cs, ts, ks, os) {
```

#### 1376. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11451-L11452` → after: `L11451-L11452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11451-L11452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11451-L11452) · [Before (L11451-L11452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11451-L11452)

```diff
-               for (let qs = Ms[1]; qs < Ms[1] + ss; qs++) as.generateAndSet(bs, qs, Ys);
-             return new Rs(Ys, as)
+               for (let ts = Cs[1]; ts < Cs[1] + ss; ts++) os.generateAndSet(Ps, ts, Es);
+             return new Ws(Es, os)
```

#### 1377. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11457-L11458` → after: `L11457-L11458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11457-L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11457-L11458) · [Before (L11457-L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11457-L11458)

```diff
-               const as = this.outerSparseArray.get(ss, Ms, qs, Ps);
-               if (void 0 !== as) return as
+               const os = this.outerSparseArray.get(ss, Cs, ts, ks);
+               if (void 0 !== os) return os
```

#### 1378. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11467` → after: `L11467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11467) · [Before (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11467)

```diff
-       43222: (ss, Ms, qs) => {
+       43279: (ss, Cs, ts) => {
```

#### 1379. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11471-L11475` → after: `L11471-L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11471-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11471-L11475) · [Before (L11471-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11471-L11475)

```diff
-           m: () => Fs,
-           q: () => Ys,
-           t: () => gs,
-           u: () => as,
-           x: () => Ps
+           k: () => hs,
+           l: () => Es,
+           n: () => Os,
+           r: () => os,
+           s: () => ks
```

#### 1380. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11481` → after: `L11481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11481) · [Before (L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11481)

```diff
-           as = -1e4,
+           os = -1e4,
```

#### 1381. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11488` → after: `L11488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11488) · [Before (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11488)

```diff
-       43230: (ss, Ms, qs) => {
+       43281: (ss, Cs, ts) => {
```

#### 1382. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11490` → after: `L11490-L11491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11490-L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11490-L11491) · [Before (L11490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11490)

```diff
-           c: () => as,
+           b: () => os,
+           c: () => ks,
```

#### 1383. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11492` → after: `L11493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11493) · [Before (L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11492)

```diff
-           i: () => vs,
+           h: () => Os,
```

#### 1384. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11494-L11495` → after: `L11495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11495) · [Before (L11494-L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11494-L11495)

```diff
-           o: () => bs,
-           r: () => Ys
+           n: () => Es
```

#### 1385. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11500` → after: `L11500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11500) · [Before (L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11500)

```diff
-           as = function(ss) {
+           os = function(ss) {
```

#### 1386. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11514` → after: `L11514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11514) · [Before (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11514)

```diff
-       3388: (ss, Ms, qs) => {
+       3416: (ss, Cs, ts) => {
```

#### 1387. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11516-L11518` → after: `L11516-L11519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11516-L11519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11516-L11519) · [Before (L11516-L11518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11516-L11518)

```diff
-           d: () => vs,
-           h: () => Ys,
-           k: () => Ps,
+           c: () => zs,
+           f: () => Es,
+           g: () => ks,
+           i: () => Os,
```

#### 1388. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11520-L11521` → after: `L11521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11521) · [Before (L11520-L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11520-L11521)

```diff
-           m: () => bs,
-           p: () => as
+           o: () => os
```

#### 1389. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11538` → after: `L11538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11538) · [Before (L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11538)

```diff
-         function as(ss, Ms) {
+         function os(ss, Cs) {
```

#### 1390. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11550-L11551` → after: `L11550-L11551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11550-L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11550-L11551) · [Before (L11550-L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11550-L11551)

```diff
-             for (const as of ss) {
-               const Ps = as.value;
+             for (const os of ss) {
+               const ks = os.value;
```

#### 1391. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11554` → after: `L11554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11554) · [Before (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11554)

```diff
-               const Ys = as.weight;
+               const Es = os.weight;
```

#### 1392. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11562` → after: `L11562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11562) · [Before (L11562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11562)

```diff
-                 value: as
+                 value: os
```

#### 1393. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11566` → after: `L11566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11566) · [Before (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11566)

```diff
-                 value: as
+                 value: os
```

#### 1394. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11580` → after: `L11580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11580) · [Before (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11580)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, ss > Ms) throw new Error(`Min must be less than or equal to Max, but Min=${ss} and Max=${Ms}`);
+             if (this.offset = void 0, this.multiplier = void 0, ss > Cs) throw new Error(`Min must be less than or equal to Max, but Min=${ss} and Max=${Cs}`);
```

#### 1395. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11590` → after: `L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11590) · [Before (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11590)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new bs(ss, Ms, qs), !Number.isInteger(ss) || !Number.isInteger(Ms)) throw new Error(`Min and Max must be integers, but Min=${ss} and Max=${Ms}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Ps(ss, Cs, ts), !Number.isInteger(ss) || !Number.isInteger(Cs)) throw new Error(`Min and Max must be integers, but Min=${ss} and Max=${Cs}`)
```

#### 1396. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11606` → after: `L11606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11606) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11606)

```diff
-       766: (ss, Ms, qs) => {
+       707: (ss, Cs, ts) => {
```

#### 1397. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11609` → after: `L11610-L11611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11610-L11611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11610-L11611) · [Before (L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11609)

```diff
-           P: () => Xs,
+           N: () => zs,
+           V: () => xs,
```

#### 1398. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11611-L11614` → after: `L11613-L11614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11613-L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11613-L11614) · [Before (L11611-L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11611-L11614)

```diff
-           h: () => bs,
-           j: () => as,
-           p: () => Ys,
-           r: () => ds,
+           i: () => Ps,
+           j: () => os,
```

#### 1399. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11616-L11617` → after: `L11616-L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11616-L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11616-L11617) · [Before (L11616-L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11616-L11617)

```diff
-           u: () => os,
-           x: () => Bs
+           x: () => Ds,
+           y: () => hs
```

#### 1400. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11619-L11620` → after: `L11619-L11620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11619-L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619-L11620) · [Before (L11619-L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619-L11620)

```diff
-         var Ps = qs(774);
-         const as = 36;
+         var ks = ts(715);
+         const os = 36;
```

#### 1401. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11648-L11649` → after: `L11648-L11649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11648-L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11648-L11649) · [Before (L11648-L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11648-L11649)

```diff
-         os(new Array(as).fill(null));
-         Ps.b, Number(atob("NQ==")), Number(atob("MTM="));
+         qs(new Array(os).fill(null));
+         ks.e, Number(atob("NQ==")), Number(atob("MTM="));
```

#### 1402. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11657` → after: `L11657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11657) · [Before (L11657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11657)

```diff
-       774: (ss, Ms, qs) => {
+       715: (ss, Cs, ts) => {
```

#### 1403. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11659` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11659) · [Before (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11659)

```diff
-           b: () => Ps
+           e: () => ks
```

#### 1404. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11663` → after: `L11663-L11672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11663-L11672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11663-L11672) · [Before (L11663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11663)

```diff
-       416: ss => {
+       365: (ss, Cs, ts) => {
+         var ks = {
+           "./localConfigValues.ts.clientRelease": 372
+         };
+ 
+         function os(ss) {
+           var Cs = Es(ss);
+           return ts(Cs)
+         }
+ 
```

#### 1405. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11665-L11666` → after: `L11674-L11678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11674-L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11674-L11678) · [Before (L11665-L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11665-L11666)

```diff
-           var Ms = new Error("Cannot find module '" + ss + "'");
-           throw Ms.code = "MODULE_NOT_FOUND", Ms
+           if (!ts.o(ks, ss)) {
+             var Cs = new Error("Cannot find module '" + ss + "'");
+             throw Cs.code = "MODULE_NOT_FOUND", Cs
+           }
+           return ks[ss]
```

#### 1406. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11668` → after: `L11680-L11685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11680-L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11680-L11685) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668)

```diff
-         Ms.keys = () => [], Ms.resolve = Ms, Ms.id = 416, ss.exports = Ms
+         os.keys = function() {
+           return Object.keys(ks)
+         }, os.resolve = Es, ss.exports = os, os.id = 365
+       },
+       372: (ss, Cs, ts) => {
+         ss.exports = ts.p + "static/media/localConfigValues.ts.3f6ee800434514cb12b7.clientRelease"
```

#### 1407. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11674-L11675` → after: `L11691-L11692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11691-L11692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11691-L11692) · [Before (L11674-L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11674-L11675)

```diff
-     var as = Ms[Ps];
-     if (void 0 !== as) return as.exports;
+     var os = Cs[ks];
+     if (void 0 !== os) return os.exports;
```

#### 1408. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11691-L11698` → after: `L11708-L11715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11708-L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11708-L11715) · [Before (L11691-L11698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11691-L11698)

```diff
-   }, qs.f = {}, qs.e = ss => Promise.all(Object.keys(qs.f).reduce(((Ms, Ps) => (qs.f[Ps](ss, Ms), Ms)), [])), qs.u = ss => "static/js/03psyh." + (89 === ss ? "worldgenTables" : ss) + "." + {
-     89: "077c8ce6",
-     92: "3bc76986",
-     93: "42f99569",
-     94: "f6177942",
-     95: "d5bfdf78",
-     96: "3830cd21",
-     97: "5d6f35ca"
+   }, ts.f = {}, ts.e = ss => Promise.all(Object.keys(ts.f).reduce(((Cs, ks) => (ts.f[ks](ss, Cs), Cs)), [])), ts.u = ss => "static/js/g2svyd." + (89 === ss ? "worldgenTables" : ss) + "." + {
+     89: "e37926f5",
+     92: "ca387695",
+     93: "872f8e16",
+     94: "93e5352e",
+     95: "a95c056c",
+     96: "451c25e7",
+     97: "bf009193"
```

#### 1409. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11709` → after: `L11726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11726) · [Before (L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11709)

```diff
-       as = {};
+       os = {};
```

#### 1410. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11714` → after: `L11731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11731) · [Before (L11714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11714)

```diff
-         var bs = as.hasOwnProperty(Ys) ? as[Ys] : 4;
+         var Ps = os.hasOwnProperty(Es) ? os[Es] : 4;
```

#### 1411. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11718` → after: `L11735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11735) · [Before (L11718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11718)

```diff
-               delete as[Ys]
+               delete os[Es]
```

#### 1412. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11731` → after: `L11748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11748) · [Before (L11731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11731)

```diff
-             Ps[Ys] = Ms, as[Ys] = bs - 1, ss(qs.e(Ys))
+             ks[Es] = Cs, os[Es] = Ps - 1, ss(ts.e(Es))
```

#### 1413. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11743` → after: `L11760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11760) · [Before (L11743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11743)

```diff
-         var Ps, as, Ys = Ms.ids,
+         var ks, os, Es = Cs.ids,
```

#### 1414. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11748` → after: `L11765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11765) · [Before (L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11748)

```diff
-         for (gs && gs(qs); vs < Ys.length; vs++) as = Ys[vs], qs.o(ss, as) && ss[as] && ss[as][0](), ss[Ys[vs]] = 0
+         for (Os && Os(ts); zs < Es.length; zs++) os = Es[zs], ts.o(ss, os) && ss[os] && ss[os][0](), ss[Es[zs]] = 0
```

#### 1415. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11750` → after: `L11767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11767) · [Before (L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11750)

```diff
-     qs.f.j = (Ps, as) => {
+     ts.f.j = (ks, os) => {
```

#### 1416. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11753` → after: `L11770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11770) · [Before (L11753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11753)

```diff
-         if (Ys) as.push(Ys[1]);
+         if (Es) os.push(Es[1]);
```

#### 1417. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11759` → after: `L11776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11776) · [Before (L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11759)

```diff
-           as.push(Ys[1] = bs)
+           os.push(Es[1] = Ps)
```

#### 1418. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11765` → after: `L11782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11782) · [Before (L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11765)

```diff
-   function as(ss, Ms, qs) {
+   function os(ss, Cs, ts) {
```

#### 1419. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11775` → after: `L11792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11792) · [Before (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11775)

```diff
-       qs = Ms < 0 ? this.length + Ms : Ms;
+       ts = Cs < 0 ? this.length + Cs : Cs;
```

#### 1420. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11790-L11792` → after: `L11807-L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11807-L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11807-L11809) · [Before (L11790-L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11790-L11792)

```diff
-     VJ: () => fs,
-     wJ: () => Rs,
-     EX: () => ys,
+     hM: () => ys,
+     pM: () => Ws,
+     TO: () => is,
```

#### 1421. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11795-L11806` → after: `L11812-L11823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11812-L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11812-L11823) · [Before (L11795-L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11795-L11806)

```diff
-     cX: () => Cs,
-     SX: () => es,
-     pX: () => hs,
-     HX: () => Ns,
-     KX: () => us,
-     IX: () => Vs,
-     kX: () => ws,
-     xX: () => rs,
-     AX: () => ms,
-     RX: () => sM,
-     yX: () => MM
-   }), as(Object, "hasOwn", ((ss, Ms) => Object.prototype.hasOwnProperty.call(ss, Ms)));
+     NO: () => rs,
+     oh: () => Zs,
+     ip: () => Qs,
+     sx: () => Is,
+     tx: () => Ys,
+     zD: () => ds,
+     hD: () => es,
+     pD: () => Ns,
+     fD: () => ms,
+     TD: () => sC,
+     MD: () => CC
+   }), os(Object, "hasOwn", ((ss, Cs) => Object.prototype.hasOwnProperty.call(ss, Cs)));
```

#### 1422. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11808-L11809` → after: `L11825-L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11825-L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11825-L11826) · [Before (L11808-L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11808-L11809)

```diff
-   for (const Oq of [Array.prototype, vs]) as(Oq, "at", Ys), as(Oq, "findLast", gs), as(Oq, "findLastIndex", bs);
-   as(String.prototype, "at", Ys), as(String.prototype, "toWellFormed", (function() {
+   for (const Ht of [Array.prototype, zs]) os(Ht, "at", Es), os(Ht, "findLast", Os), os(Ht, "findLastIndex", Ps);
+   os(String.prototype, "at", Es), os(String.prototype, "toWellFormed", (function() {
```

#### 1423. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11812` → after: `L11829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11829) · [Before (L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11812)

```diff
-   var Fs = qs(4550),
+   var hs = ts(4627),
```

#### 1424. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11847-L11848` → after: `L11864-L11865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11864-L11865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11864-L11865) · [Before (L11847-L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11847-L11848)

```diff
-   function Hs() {
-     return null === Os ? "not failed" : `${Os}: ${(ss=is)instanceof Error?`${ss.name}: ${ss.message}`:String(ss)}`;
+   function as() {
+     return null === Hs ? "not failed" : `${Hs}: ${(ss=Ts)instanceof Error?`${ss.name}: ${ss.message}`:String(ss)}`;
```

#### 1425. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11853` → after: `L11870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11870) · [Before (L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11853)

```diff
-     if (!Ss()) throw new Error(`Bloxd wasm is not ready (${ps()}): check isBloxdWasmReady() first`);
+     if (!Vs()) throw new Error(`Bloxd wasm is not ready (${Gs()}): check isBloxdWasmReady() first`);
```

#### 1426. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11865` → after: `L11882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11882) · [Before (L11865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11865)

```diff
-       let as;
+       let os;
```

#### 1427. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11867` → after: `L11884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11884) · [Before (L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11867)

```diff
-         as = ss()
+         os = ss()
```

#### 1428. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11874-L11875` → after: `L11891-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11891-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11891-L11892) · [Before (L11874-L11875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11874-L11875)

```diff
-         xs(qs, Ms, as, Ms.initSync({
-           module: as
+         Ks(ts, Cs, os, Cs.initSync({
+           module: os
```

#### 1429. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11891` → after: `L11908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11908) · [Before (L11891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11891)

```diff
-       AX: as
+       fD: os
```

#### 1430. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11893` → after: `L11910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11910) · [Before (L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11893)

```diff
-     cs = "function" === typeof as ? as() : 0, Bs = "ready",
+     ls = "function" === typeof os ? os() : 0, fs = "ready",
```

#### 1431. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11900-L11901` → after: `L11917-L11918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11917-L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11917-L11918) · [Before (L11900-L11901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11900-L11901)

```diff
-           const [as] = qs;
-           "string" === typeof as && as.startsWith("panicked at") && (Ws = as, function() {
+           const [os] = ts;
+           "string" === typeof os && os.startsWith("panicked at") && (ns = os, function() {
```

#### 1432. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11912` → after: `L11929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11929) · [Before (L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11912)

```diff
-     Bs = "failed", Os = Ms, is = ss, Ds = !1, console.error(`Bloxd wasm failed (${Ms}):`, ss);
+     fs = "failed", Hs = Cs, Ts = ss, Ms = !1, console.error(`Bloxd wasm failed (${Cs}):`, ss);
```

#### 1433. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11931-L11932` → after: `L11948-L11949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11948-L11949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11948-L11949) · [Before (L11931-L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11931-L11932)

```diff
-       reserveUpFront: Ms => ss().HX(Ms),
-       reserveAhead: Ms => ss().pX(Ms),
+       reserveUpFront: Cs => ss().sx(Cs),
+       reserveAhead: Cs => ss().ip(Cs),
```

#### 1434. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11934` → after: `L11951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11951) · [Before (L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11934)

```diff
-         ss().KX(Ms)
+         ss().tx(Cs)
```

#### 1435. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11936` → after: `L11953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11953) · [Before (L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11936)

```diff
-       lowWater: () => ls[ss().SX()] ?? "none",
+       lowWater: () => gs[ss().oh()] ?? "none",
```

#### 1436. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11959-L11961` → after: `L11976-L11978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11976-L11978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11976-L11978) · [Before (L11959-L11961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11959-L11961)

```diff
-       }(ss().IX()),
-       takeBallast: () => ss().kX(),
-       takePressure: () => ss().xX()
+       }(ss().zD()),
+       takeBallast: () => ss().hD(),
+       takePressure: () => ss().pD()
```

#### 1437. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11971` → after: `L11988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11988) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11971)

```diff
-       GM.cJuG(ss, 0)
+       AC.CEOE(ss, 0)
```

#### 1438. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11974` → after: `L11991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11991) · [Before (L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11974)

```diff
-       const Ms = dM(ss, GM.zFoc, GM.sTVJ),
+       const Cs = DC(ss, AC.AHap, AC.l9cI),
```

#### 1439. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11976` → after: `L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11993) · [Before (L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11976)

```diff
-       GM.OfFh(this.__wbg_ptr, Ms, qs)
+       AC.SH1B(this.__wbg_ptr, Cs, ts)
```

#### 1440. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11979` → after: `L11996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11996) · [Before (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11979)

```diff
-       return GM.sn0z(this.__wbg_ptr) >>> 0
+       return AC.JDpy(this.__wbg_ptr) >>> 0
```

#### 1441. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11982` → after: `L11999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11999) · [Before (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11982)

```diff
-       const ss = GM.PDen();
+       const ss = AC.WYsT();
```

#### 1442. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11986` → after: `L12003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003) · [Before (L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11986)

```diff
-       return GM.cn65(this.__wbg_ptr) >>> 0
+       return AC.P45u(this.__wbg_ptr) >>> 0
```

#### 1443. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11989` → after: `L12006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12006) · [Before (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11989)

```diff
-       return GM.zk71(this.__wbg_ptr) >>> 0
+       return AC.jdv0(this.__wbg_ptr) >>> 0
```

#### 1444. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11992` → after: `L12009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12009) · [Before (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11992)

```diff
-       return GM.pCvx(this.__wbg_ptr) >>> 0
+       return AC.g3C0(this.__wbg_ptr) >>> 0
```

#### 1445. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12003` → after: `L12020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12020) · [Before (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003)

```diff
-       GM.iMTd(ss, 0)
+       AC.O6Ng(ss, 0)
```

#### 1446. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12006` → after: `L12023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12023) · [Before (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12006)

```diff
-       return GM.N46P(this.__wbg_ptr, ss) >>> 0
+       return AC.KFFa(this.__wbg_ptr, ss) >>> 0
```

#### 1447. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12009` → after: `L12026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12026) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12009)

```diff
-       return GM.SqQR(this.__wbg_ptr, ss) >>> 0
+       return AC.INlt(this.__wbg_ptr, ss) >>> 0
```

#### 1448. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12012` → after: `L12029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12029) · [Before (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12012)

```diff
-       const Ms = GM.J5TZ(void 0 === (qs = ss) || null === qs ? Number.MAX_SAFE_INTEGER : ss >>> 0);
+       const Cs = AC.NCnX(void 0 === (ts = ss) || null === ts ? Number.MAX_SAFE_INTEGER : ss >>> 0);
```

#### 1449. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017` → after: `L12034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12034) · [Before (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017)

```diff
-       return GM.GYX5(this.__wbg_ptr) >>> 0
+       return AC.VsJo(this.__wbg_ptr) >>> 0
```

#### 1450. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12020` → after: `L12037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12037) · [Before (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12020)

```diff
-       return GM.HM0P(this.__wbg_ptr) >>> 0
+       return AC.eL6M(this.__wbg_ptr) >>> 0
```

#### 1451. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12023` → after: `L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12040) · [Before (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12023)

```diff
-       return GM.Wlar(this.__wbg_ptr, ss) >>> 0
+       return AC.L3rj(this.__wbg_ptr, ss) >>> 0
```

#### 1452. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12028` → after: `L12045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12045) · [Before (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12028)

```diff
-     const qs = dM(ss, GM.zFoc, GM.sTVJ),
+     const ts = DC(ss, AC.AHap, AC.l9cI),
```

#### 1453. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12030-L12031` → after: `L12047-L12048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12047-L12048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12047-L12048) · [Before (L12030-L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12030-L12031)

```diff
-       as = GM.hXtJ(qs, Ps, Ms);
-     if (as[1]) throw oM(as[0])
+       os = AC.hr2v(ts, ks, Cs);
+     if (os[1]) throw qC(os[0])
```

#### 1454. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12035` → after: `L12052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12052) · [Before (L12035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12035)

```diff
-     GM.Rf5q()
+     AC.Q5b2()
```

#### 1455. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12039` → after: `L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12056) · [Before (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12039)

```diff
-     return GM.a9kg() >>> 0
+     return AC.dasx() >>> 0
```

#### 1456. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12043` → after: `L12060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12060) · [Before (L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12043)

```diff
-     return 0 !== GM.M5Kf(ss)
+     return 0 !== AC.L2oG(ss)
```

#### 1457. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12047` → after: `L12064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12064) · [Before (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12047)

```diff
-     return 0 !== GM.jZ1M(ss)
+     return 0 !== AC.ju3T(ss)
```

#### 1458. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12051` → after: `L12068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12068) · [Before (L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12051)

```diff
-     GM.aNoh(ss)
+     AC.qIVD(ss)
```

#### 1459. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12055` → after: `L12072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12072) · [Before (L12055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12055)

```diff
-     return GM.brgZ() >>> 0
+     return AC.LePF() >>> 0
```

#### 1460. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12059` → after: `L12076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12076) · [Before (L12059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12059)

```diff
-     return GM.Rb1k() >>> 0
+     return AC.EJsT() >>> 0
```

#### 1461. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12063` → after: `L12080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12080) · [Before (L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12063)

```diff
-     return 0 !== GM.LThv()
+     return 0 !== AC.EgQG()
```

#### 1462. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12067` → after: `L12084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12084) · [Before (L12067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12067)

```diff
-     return GM.z6aM() >>> 0
+     return AC.g2UC() >>> 0
```

#### 1463. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12073` → after: `L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12090) · [Before (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12073)

```diff
-       const qs = GM.y3if();
+       const ts = AC.j5Oq();
```

#### 1464. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12076` → after: `L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12093) · [Before (L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12076)

```diff
-       GM.dHnU(ss, Ms, 1)
+       AC.oZyo(ss, Cs, 1)
```

#### 1465. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12081` → after: `L12098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12098) · [Before (L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12081)

```diff
-     GM.j3Pr(YM(ss))
+     AC.btX8(EC(ss))
```

#### 1466. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12087` → after: `L12104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12104) · [Before (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12087)

```diff
-       iEj0: {
+       GQQA: {
```

#### 1467. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12089` → after: `L12106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12106) · [Before (L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12089)

```diff
-         r2Nj: function(ss, Ms) {
+         jydl: function(ss, Cs) {
```

#### 1468. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12092` → after: `L12109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12109) · [Before (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12092)

```diff
-         tFLR: function(ss, Ms) {
+         Ugle: function(ss, Cs) {
```

#### 1469. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12095` → after: `L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12112) · [Before (L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12095)

```diff
-         mbLq: function(ss) {
+         RINX: function(ss) {
```

#### 1470. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12098` → after: `L12115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12115) · [Before (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12098)

```diff
-         W64C: function(ss, Ms) {
+         Zqgp: function(ss, Cs) {
```

#### 1471. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12101` → after: `L12118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12118) · [Before (L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12101)

```diff
-         SCg2: function(ss) {
+         itrP: function(ss) {
```

#### 1472. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12111` → after: `L12128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12128) · [Before (L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12111)

```diff
-     } : new FinalizationRegistry((ss => GM.cJuG(ss, 1))),
+     } : new FinalizationRegistry((ss => AC.CEOE(ss, 1))),
```

#### 1473. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12115` → after: `L12132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12132) · [Before (L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12115)

```diff
-     } : new FinalizationRegistry((ss => GM.iMTd(ss, 1)));
+     } : new FinalizationRegistry((ss => AC.O6Ng(ss, 1)));
```

#### 1474. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12152` → after: `L12169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12169) · [Before (L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12152)

```diff
-       as = Ms(Ps, 1) >>> 0;
+       os = Cs(ks, 1) >>> 0;
```

#### 1475. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12158` → after: `L12175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12175) · [Before (L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12158)

```diff
-       Ys[as + bs] = Ms
+       Es[os + Ps] = Cs
```

#### 1476. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12161-L12163` → after: `L12178-L12180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12178-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12178-L12180) · [Before (L12161-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12161-L12163)

```diff
-       0 !== bs && (ss = ss.slice(bs)), as = qs(as, Ps, Ps = bs + 3 * ss.length, 1) >>> 0;
-       const Ms = vM().subarray(as + bs, as + Ps);
-       bs += iM.encodeInto(ss, Ms).written, as = qs(as, Ps, bs, 1) >>> 0
+       0 !== Ps && (ss = ss.slice(Ps)), os = ts(os, ks, ks = Ps + 3 * ss.length, 1) >>> 0;
+       const Cs = zC().subarray(os + Ps, os + ks);
+       Ps += MC.encodeInto(ss, Cs).written, os = ts(os, ks, Ps, 1) >>> 0
```

#### 1477. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12165` → after: `L12182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12182) · [Before (L12165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12165)

```diff
-     return ZM = bs, as
+     return SC = Ps, os
```

#### 1478. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12192` → after: `L12209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12209) · [Before (L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12192)

```diff
-     return tM = ss, GM = ss.exports, DM = Ms, gM = null, GM.vwQu(), GM
+     return XC = ss, AC = ss.exports, wC = Cs, OC = null, AC.ouZV(), AC
```

#### 1479. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12246-L12247` → after: `L12263-L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12263-L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12263-L12264) · [Before (L12246-L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12246-L12247)

```diff
-       if (!Ss()) throw new Error(`Bloxd wasm is not ready (${ps()}): check isBloxdWasmReady() first`);
-       if (Us !== ss) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${Ms}`)
+       if (!Vs()) throw new Error(`Bloxd wasm is not ready (${Gs()}): check isBloxdWasmReady() first`);
+       if (Ss !== ss) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${Cs}`)
```

#### 1480. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12250` → after: `L12267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12267) · [Before (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12250)

```diff
-   var cM = qs(766);
+   var VC = ts(707);
```

#### 1481. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12252` → after: `L12269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12269) · [Before (L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12252)

```diff
-     constructor(ss, Ms, Ps, as, Ys, bs, gs, vs, Fs) {
+     constructor(ss, Cs, ks, os, Es, Ps, Os, zs, hs) {
```

#### 1482. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12257` → after: `L12274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12274) · [Before (L12257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12257)

```diff
-       } = qs(43319), os = function(ss, Ms, qs) {
+       } = ts(43378), qs = function(ss, Cs, ts) {
```

#### 1483. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12259` → after: `L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12276) · [Before (L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12259)

```diff
-         for (const gs of ss.Ba) kM(gs, qs);
+         for (const Os of ss.bo) KC(Os, ts);
```

#### 1484. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12262` → after: `L12279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12279) · [Before (L12262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12262)

```diff
-           Ba: ss.Ba,
+           bo: ss.bo,
```

#### 1485. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12265-L12266` → after: `L12282-L12283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12282-L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12282-L12283) · [Before (L12265-L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12265-L12266)

```diff
-         const as = Object.hasOwn(Ms, Ps.name) ? Ms[Ps.name] : void 0;
-         if (void 0 === as) {
+         const os = Object.hasOwn(Cs, ks.name) ? Cs[ks.name] : void 0;
+         if (void 0 === os) {
```

#### 1486. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12268` → after: `L12285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12285) · [Before (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12268)

```diff
-           throw new Error(`Custom world-gen terrain "${Ps.name}" is not in this generator's catalogue (${ss.length>0?ss.join(", "):"empty"})`)
+           throw new Error(`Custom world-gen terrain "${ks.name}" is not in this generator's catalogue (${ss.length>0?ss.join(", "):"empty"})`)
```

#### 1487. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12270` → after: `L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12287) · [Before (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12270)

```diff
-         const Ys = as(),
+         const Es = os(),
```

#### 1488. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12273` → after: `L12290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12290) · [Before (L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12273)

```diff
-               if (null !== ss.oa) throw new Error(`Custom world-gen terrain "${ss.name}" takes no options`);
+               if (null !== ss.Bo) throw new Error(`Custom world-gen terrain "${ss.name}" takes no options`);
```

#### 1489. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12277-L12278` → after: `L12294-L12295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12294-L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12294-L12295) · [Before (L12277-L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12277-L12278)

```diff
-             if (null !== ss.oa) try {
-               qs = JSON.parse(ss.oa)
+             if (null !== ss.Bo) try {
+               ts = JSON.parse(ss.Bo)
```

#### 1490. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12280` → after: `L12297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12297) · [Before (L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12280)

```diff
-               throw new Error(`Custom world-gen terrain "${ss.name}" has invalid optionsJson: ${String(Ps)}`, {
+               throw new Error(`Custom world-gen terrain "${ss.name}" has invalid optionsJson: ${String(ks)}`, {
```

#### 1491. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12287` → after: `L12304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12304) · [Before (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12287)

```diff
-           Ba: ss.Ba,
+           bo: ss.bo,
```

#### 1492. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12290-L12292` → after: `L12307-L12309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12307-L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12307-L12309) · [Before (L12290-L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12290-L12292)

```diff
-       }(null !== (zs = null === gs || void 0 === gs ? void 0 : gs.za) && void 0 !== zs ? zs : null, vs, Ms);
-       this.defaultGenerator = new ds(ss, Ms, Ps, as, Ys, bs, null, os, Fs);
-       const Bs = null !== (Xs = null === gs || void 0 === gs ? void 0 : gs.layers) && void 0 !== Xs ? Xs : [];
+       }(null !== (ps = null === Os || void 0 === Os ? void 0 : Os.Go) && void 0 !== ps ? ps : null, zs, Cs);
+       this.defaultGenerator = new Ds(ss, Cs, ks, os, Es, Ps, null, qs, hs);
+       const fs = null !== (xs = null === Os || void 0 === Os ? void 0 : Os.layers) && void 0 !== xs ? xs : [];
```

#### 1493. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12295` → after: `L12312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12312) · [Before (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12295)

```diff
-         const qs = [...ss].sort(((ss, Ms) => ss.nP - Ms.nP));
+         const ts = [...ss].sort(((ss, Cs) => ss.Zk - Cs.Zk));
```

#### 1494. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12297` → after: `L12314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12314) · [Before (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12297)

```diff
-           if (qs[Ps].nP < qs[Ps - 1].IP) throw new Error(`Custom world-gen layers overlap: [${qs[Ps-1].nP}, ${qs[Ps-1].IP}) and [${qs[Ps].nP}, ${qs[Ps].IP})`)
+           if (ts[ks].Zk < ts[ks - 1].Qk) throw new Error(`Custom world-gen layers overlap: [${ts[ks-1].Zk}, ${ts[ks-1].Qk}) and [${ts[ks].Zk}, ${ts[ks].Qk})`)
```

#### 1495. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12300` → after: `L12317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12317) · [Before (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12300)

```diff
-         generator: new ds(ss, Ms, Ps, as, Ys, bs, qs, null, Fs)
+         generator: new Ds(ss, Cs, ks, os, Es, Ps, ts, null, hs)
```

#### 1496. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12305` → after: `L12322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12322) · [Before (L12305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12305)

```diff
-           layer: as,
+           layer: os,
```

#### 1497. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12309` → after: `L12326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12326) · [Before (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12309)

```diff
-         if (qs >= as.nP && qs < as.IP) return Ys.getChunk(ss, Ms, qs - as.kP, Ps);
+         if (ts >= os.Zk && ts < os.Qk) return Es.getChunk(ss, Cs, ts - os.Jk, ks);
```

#### 1498. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12315-L12316` → after: `L12332-L12333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12332-L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12332-L12333) · [Before (L12315-L12316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12315-L12316)

```diff
-     getPrefabLootChests(ss, Ms, qs, Ps, as) {
-       return this.defaultGenerator.getPrefabLootChests(ss, Ms, qs, Ps, as)
+     getPrefabLootChests(ss, Cs, ts, ks, os) {
+       return this.defaultGenerator.getPrefabLootChests(ss, Cs, ts, ks, os)
```

#### 1499. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12327-L12328` → after: `L12344-L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12344-L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12344-L12345) · [Before (L12327-L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12327-L12328)

```diff
-     if (ss.nP >= ss.IP) throw new Error(`Custom world-gen layer has minY (${ss.nP}) >= maxY (${ss.IP})`);
-     if (ss.nP % cM.t !== 0 || ss.IP % cM.t !== 0 || ss.kP % cM.t !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${cM.t}); got minY=${ss.nP}, maxY=${ss.IP}, groundY=${ss.kP}`);
+     if (ss.Zk >= ss.Qk) throw new Error(`Custom world-gen layer has minY (${ss.Zk}) >= maxY (${ss.Qk})`);
+     if (ss.Zk % VC.y !== 0 || ss.Qk % VC.y !== 0 || ss.Jk % VC.y !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${VC.y}); got minY=${ss.Zk}, maxY=${ss.Qk}, groundY=${ss.Jk}`);
```

#### 1500. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12330-L12333` → after: `L12347-L12350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12347-L12350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12347-L12350) · [Before (L12330-L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12330-L12333)

```diff
-         if (void 0 === (0, cM.x)(ss.lP, Ms)) throw new Error(`Custom world-gen caves lavaPitBlock "${ss.lP}" not found in blockMetadata`);
-         if (ss.AP)
-           for (const qs of ss.AP) HM(qs, Ms)
-       }(ss.LP, Ms), 0 === ss.sa.length) throw new Error("Custom world-gen layer must have at least one biome");
+         if (void 0 === (0, VC.F)(ss.ek, Cs)) throw new Error(`Custom world-gen caves lavaPitBlock "${ss.ek}" not found in blockMetadata`);
+         if (ss.Nk)
+           for (const ts of ss.Nk) FC(ts, Cs)
+       }(ss.Yk, Cs), 0 === ss.qo.length) throw new Error("Custom world-gen layer must have at least one biome");
```

#### 1501. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12335` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12352) · [Before (L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12335)

```diff
-     for (const Ps of ss.sa) IM(Ps, Ms), qs += Ps.frequency;
+     for (const ks of ss.qo) cC(ks, Cs), ts += ks.frequency;
```

#### 1502. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12337` → after: `L12354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12354) · [Before (L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12337)

```diff
-     for (const Ps of ss.ba) kM(Ps, Ms)
+     for (const ks of ss.Ao) KC(ks, Cs)
```

#### 1503. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12343-L12345` → after: `L12360-L12362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12360-L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12360-L12362) · [Before (L12343-L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12343-L12345)

```diff
-       RP: Ps,
-       yP: as,
-       CP: Ys
+       jk: ks,
+       Co: os,
+       ko: Es
```

#### 1504. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12347-L12349` → after: `L12364-L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12364-L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12364-L12366) · [Before (L12347-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12347-L12349)

```diff
-     if (void 0 === (0, cM.x)(qs, Ms)) throw new Error(`Custom world-gen cave decoration blockName "${qs}" not found in blockMetadata`);
-     if (!Ps && !as && !Ys) throw new Error(`Custom world-gen cave decoration "${qs}" must allow at least one of floor/walls/ceiling anchoring`);
-     if (as)
+     if (void 0 === (0, VC.F)(ts, Cs)) throw new Error(`Custom world-gen cave decoration blockName "${ts}" not found in blockMetadata`);
+     if (!ks && !os && !Es) throw new Error(`Custom world-gen cave decoration "${ts}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (os)
```

#### 1505. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12351-L12352` → after: `L12368-L12369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12368-L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12368-L12369) · [Before (L12351-L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12351-L12352)

```diff
-     if (Ys && KM(qs, "meta|rot1|top", Ms), nM(ss.eP, qs, "eP"), nM(ss.hP, qs, "hP"), !Number.isInteger(ss.NP) || ss.NP < 0) throw new Error(`Custom world-gen cave decoration "${qs}" minPlacements must be a non-negative integer, got ${ss.NP}`);
-     if (!(0, cM.F)(ss.uP) && (nM(ss.uP.rP, qs, "depthRamp.deepClusterChance"), ss.uP.jP <= ss.uP.mP)) throw new Error(`Custom world-gen cave decoration "${qs}" deepY must be strictly smaller than shallowY, but ${ss.uP.jP} <= ${ss.uP.mP} `)
+     if (Es && BC(ts, "meta|rot1|top", Cs), bC(ss.oo, ts, "oo"), bC(ss.Eo, ts, "Eo"), !Number.isInteger(ss.Po) || ss.Po < 0) throw new Error(`Custom world-gen cave decoration "${ts}" minPlacements must be a non-negative integer, got ${ss.Po}`);
+     if (!(0, VC.N)(ss.Oo) && (bC(ss.Oo.ho, ts, "depthRamp.deepClusterChance"), ss.Oo.po <= ss.Oo.xo)) throw new Error(`Custom world-gen cave decoration "${ts}" deepY must be strictly smaller than shallowY, but ${ss.Oo.po} <= ${ss.Oo.xo} `)
```

#### 1506. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12356-L12357` → after: `L12373-L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12373-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12373-L12374) · [Before (L12356-L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12356-L12357)

```diff
-     const Ps = `${ss}|${Ms}`;
-     if (void 0 === (0, cM.x)(Ps, qs)) throw new Error(`Custom world-gen cave decoration "${ss}" is missing directional variant "${Ps}" required for wall/ceiling anchoring`)
+     const ks = `${ss}|${Cs}`;
+     if (void 0 === (0, VC.F)(ks, ts)) throw new Error(`Custom world-gen cave decoration "${ss}" is missing directional variant "${ks}" required for wall/ceiling anchoring`)
```

#### 1507. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12361` → after: `L12378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12378) · [Before (L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12361)

```diff
-     if (ss < 0 || ss > 1) throw new Error(`Custom world-gen cave decoration "${Ms}" ${qs} must be in [0, 1], got ${ss}`)
+     if (ss < 0 || ss > 1) throw new Error(`Custom world-gen cave decoration "${Cs}" ${ts} must be in [0, 1], got ${ss}`)
```

#### 1508. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12366-L12371` → after: `L12383-L12388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12383-L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12383-L12388) · [Before (L12366-L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12366-L12371)

```diff
-     if (void 0 === (0, cM.x)(ss.qa, Ms)) throw new Error(`Custom world-gen biome topsoilBlock "${ss.qa}" not found in blockMetadata`);
-     if (void 0 === (0, cM.x)(ss.Pa, Ms)) throw new Error(`Custom world-gen biome lowsoilBlock "${ss.Pa}" not found in blockMetadata`);
-     if (0 === ss.aa.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const qs of ss.aa) {
-       if (qs.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${qs.frequency}`);
-       if (void 0 === (0, cM.x)(qs.blockName, Ms)) throw new Error(`Custom world-gen biome stoneType blockName "${qs.blockName}" not found in blockMetadata`)
+     if (void 0 === (0, VC.F)(ss.Ho, Cs)) throw new Error(`Custom world-gen biome topsoilBlock "${ss.Ho}" not found in blockMetadata`);
+     if (void 0 === (0, VC.F)(ss.Mo, Cs)) throw new Error(`Custom world-gen biome lowsoilBlock "${ss.Mo}" not found in blockMetadata`);
+     if (0 === ss.wo.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const ts of ss.wo) {
+       if (ts.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${ts.frequency}`);
+       if (void 0 === (0, VC.F)(ts.blockName, Cs)) throw new Error(`Custom world-gen biome stoneType blockName "${ts.blockName}" not found in blockMetadata`)
```

#### 1509. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12376` → after: `L12393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12393) · [Before (L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12376)

```diff
-     if (void 0 === (0, cM.x)(ss.blockName, Ms)) throw new Error(`Custom world-gen ore blockName "${ss.blockName}" not found in blockMetadata`);
+     if (void 0 === (0, VC.F)(ss.blockName, Cs)) throw new Error(`Custom world-gen ore blockName "${ss.blockName}" not found in blockMetadata`);
```

#### 1510. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12378-L12380` → after: `L12395-L12397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12395-L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12395-L12397) · [Before (L12378-L12380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12378-L12380)

```diff
-     if (ss.va <= 0) throw new Error(`Custom world-gen ore "${ss.blockName}" minDistBetweenDeposits must be > 0, got ${ss.va}`);
-     if (ss.nP > ss.IP) throw new Error(`Custom world-gen ore "${ss.blockName}" minY (${ss.nP}) must be <= maxY (${ss.IP})`);
-     if (ss.Fa < 0 || ss.Fa > 1) throw new Error(`Custom world-gen ore "${ss.blockName}" spawnChance must be in [0, 1], got ${ss.Fa}`)
+     if (ss.vo <= 0) throw new Error(`Custom world-gen ore "${ss.blockName}" minDistBetweenDeposits must be > 0, got ${ss.vo}`);
+     if (ss.Zk > ss.Qk) throw new Error(`Custom world-gen ore "${ss.blockName}" minY (${ss.Zk}) must be <= maxY (${ss.Qk})`);
+     if (ss.Vo < 0 || ss.Vo > 1) throw new Error(`Custom world-gen ore "${ss.blockName}" spawnChance must be in [0, 1], got ${ss.Vo}`)
```

#### 1511. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12386-L12389` → after: `L12403-L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12403-L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12403-L12406) · [Before (L12386-L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12386-L12389)

```diff
-       va: 10,
-       nP: -98,
-       IP: -78,
-       Fa: .4
+       vo: 10,
+       Zk: -98,
+       Qk: -78,
+       Vo: .4
```

#### 1512. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12394-L12397` → after: `L12411-L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12411-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12411-L12414) · [Before (L12394-L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12394-L12397)

```diff
-       va: 6,
-       nP: -40,
-       IP: 20,
-       Fa: .6
+       vo: 6,
+       Zk: -40,
+       Qk: 20,
+       Vo: .6
```

#### 1513. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12401-L12404` → after: `L12418-L12421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12418-L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12418-L12421) · [Before (L12401-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12401-L12404)

```diff
-       va: 10,
-       nP: -75,
-       IP: -55,
-       Fa: .4
+       vo: 10,
+       Zk: -75,
+       Qk: -55,
+       Vo: .4
```

#### 1514. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12408` → after: `L12425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12425) · [Before (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12408)

```diff
-       oa: null
+       Bo: null
```

#### 1515. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12411` → after: `L12428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12428) · [Before (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12411)

```diff
-     [xM]: () => qs(43204).e
+     [RC]: () => ts(43263).b
```

#### 1516. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12435` → after: `L12452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12452) · [Before (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12435)

```diff
-       if (!VM.includes(Ms)) throw new Error(`Invalid port offset "${ss}". Must be one of: ${VM.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!dC.includes(Cs)) throw new Error(`Invalid port offset "${ss}". Must be one of: ${dC.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 1517. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12513` → after: `L12530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12530) · [Before (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12513)

```diff
-     const Ms = hM() ? mM : sq;
+     const Cs = JC() ? jC : st;
```

#### 1518. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12943` → after: `L12960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12960) · [Before (L12943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12943)

```diff
-     for (let as = -qs; as <= qs; as++)
+     for (let os = -ts; os <= ts; os++)
```

#### 1519. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12945` → after: `L12962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12962) · [Before (L12945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12945)

```diff
-         for (let bs = -qs; bs <= qs; bs++) Fq(ss, Ms, as, Ys, bs) && Ps++;
+         for (let Ps = -ts; Ps <= ts; Ps++) ht(ss, Cs, os, Es, Ps) && ks++;
```

#### 1520. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12949-L12950` → after: `L12966-L12967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12966-L12967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12966-L12967) · [Before (L12949-L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12949-L12950)

```diff
-   function Fq(ss, Ms, qs, Ps, as) {
-     const Ys = qs * qs + as * as;
+   function ht(ss, Cs, ts, ks, os) {
+     const Es = ts * ts + os * os;
```

#### 1521. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12969` → after: `L12986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12986) · [Before (L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12969)

```diff
-     const ss = Promise.all([qs.e(92), qs.e(96), qs.e(93), qs.e(97), qs.e(94), qs.e(95), qs.e(89)]).then((() => qs(43311))).then((ss => {
+     const ss = Promise.all([ts.e(92), ts.e(96), ts.e(93), ts.e(97), ts.e(94), ts.e(95), ts.e(89)]).then((() => ts(43363))).then((ss => {
```

#### 1522. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12980` → after: `L12997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12997) · [Before (L12980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12980)

```diff
-           loadTables: as,
+           loadTables: os,
```

#### 1523. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12985` → after: `L13002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13002) · [Before (L12985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12985)

```diff
-               as = -1,
+               os = -1,
```

#### 1524. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12996` → after: `L13013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13013) · [Before (L12996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12996)

```diff
-               as = bs.memoryBytes, Ms(bs)
+               os = Ps.memoryBytes, Cs(Ps)
```

#### 1525. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13001` → after: `L13018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13018) · [Before (L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13001)

```diff
-                 Ps++, (Ps >= 64 || ss.memoryBytes() !== as) && bs()
+                 ks++, (ks >= 64 || ss.memoryBytes() !== os) && Ps()
```

#### 1526. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13012` → after: `L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13029) · [Before (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13012)

```diff
-               reason: `its memory stats trapped (${String(Ms)})`
+               reason: `its memory stats trapped (${String(Cs)})`
```

#### 1527. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13018` → after: `L13035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13035) · [Before (L13018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13018)

```diff
-               const qs = vs.rJ();
+               const ts = zs.xM();
```

#### 1528. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13021` → after: `L13038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13038) · [Before (L13021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13021)

```diff
-                 return String.fromCharCode(...new Uint8Array(ns().buffer, ss.jJ(), 32))
+                 return String.fromCharCode(...new Uint8Array(Bs().buffer, ss.qM(), 32))
```

#### 1529. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13034` → after: `L13051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13051) · [Before (L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13034)

```diff
-               bs = is.bX, Xs = new Uint16Array(bs * bs * bs),
+               Ps = Ts.Zx, xs = new Uint16Array(Ps * Ps * Ps),
```

#### 1530. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13043` → after: `L13060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13060) · [Before (L13043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13043)

```diff
-                           reason: `the memory ceiling was not set (${String(Ps)})`
+                           reason: `the memory ceiling was not set (${String(ks)})`
```

#### 1531. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13047` → after: `L13064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13064) · [Before (L13047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13047)

```diff
-                         vs = new(EM().VJ)
+                         zs = new(lC().hM)
```

#### 1532. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13051` → after: `L13068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13068) · [Before (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13051)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(Ps)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(ks)})`
```

#### 1533. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13054` → after: `L13071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13071) · [Before (L13054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13054)

```diff
-                       as().then((Ms => {
+                       os().then((Cs => {
```

#### 1534. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13061` → after: `L13078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13078) · [Before (L13061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13061)

```diff
-                           reason: `${dq} (${String(Ms)})`
+                           reason: `${Dt} (${String(Cs)})`
```

#### 1535. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13066` → after: `L13083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13083) · [Before (L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13066)

```diff
-                       reason: `wasm did not start (${Hs()})`
+                       reason: `wasm did not start (${as()})`
```

#### 1536. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13070` → after: `L13087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13087) · [Before (L13070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13070)

```diff
-                     reason: `chunk size ${bs} is not the encoder's 32`
+                     reason: `chunk size ${Ps} is not the encoder's 32`
```

#### 1537. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13081` → after: `L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13098) · [Before (L13081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13081)

```diff
-                 Fs = new SM(bs, gs.blockMetadata, gs.itemMetadata, ss.EP, !1, ss.cP, ss.pP, Ps, Os)
+                 hs = new GC(Ps, Os.blockMetadata, Os.itemMetadata, ss.gk, !1, ss.Uk, ss.Wk, ks, Hs)
```

#### 1538. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13088` → after: `L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13105) · [Before (L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13088)

```diff
-               ! function(Ms, qs, Ps, as, gs) {
+               ! function(Cs, ts, ks, os, Os) {
```

#### 1539. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13100` → after: `L13117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13117) · [Before (L13100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13100)

```diff
-                 Fs && (Xs.fill(0), is = void 0 !== Fs.getChunk(zs()(Xs, [bs, bs, bs]), qs, Ps, as));
+                 hs && (xs.fill(0), Ts = void 0 !== hs.getChunk(ps()(xs, [Ps, Ps, Ps]), ts, ks, os));
```

#### 1540. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13106` → after: `L13123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13123) · [Before (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13106)

```diff
-                     const qs = ss.mJ(),
+                     const ts = ss.fM(),
```

#### 1541. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13108` → after: `L13125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13125) · [Before (L13108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13108)

```diff
-                       as = Ms.byteLength >= Ps ? Ms : new ArrayBuffer(Ps),
+                       os = Cs.byteLength >= ks ? Cs : new ArrayBuffer(ks),
```

#### 1542. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13110-L13112` → after: `L13127-L13129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13127-L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13127-L13129) · [Before (L13110-L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13110-L13112)

```diff
-                       bs = new Uint8Array(as, 0, Ps);
-                     return bs.set(new Uint8Array(Ys, ss.jJ(), CM)), bs.set(new Uint8Array(Ys, ss.si(), qs), CM), {
-                       bytes: as,
+                       Ps = new Uint8Array(os, 0, ks);
+                     return Ps.set(new Uint8Array(Es, ss.qM(), ZC)), Ps.set(new Uint8Array(Es, ss.wM(), ts), ZC), {
+                       bytes: os,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   38880: (ss, Ms, qs) => {
+   39039: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6)

```diff
-       c: () => as
+       d: () => os
```

#### 3. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L16)

```diff
-     class as {
+     class os {
```

#### 4. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L44)

```diff
-           if (Ms > 0 && qs.searchParams.set("cache-bust", `${Date.now()}-${Ms}`), await this.fetchWhole(qs, ss)) return this.scriptUrl = qs, !0;
+           if (Cs > 0 && ts.searchParams.set("cache-bust", `${Date.now()}-${Cs}`), await this.fetchWhole(ts, ss)) return this.scriptUrl = ts, !0;
```

#### 5. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L52)

```diff
-         const as = () => {
+         const os = () => {
```

#### 6. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L62)

```diff
-         }), as();
+         }), os();
```

#### 7. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L76)

```diff
-             as()
+             os()
```

#### 8. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L86)

```diff
-   57529: (ss, Ms, qs) => {
+   57497: (ss, Cs, ts) => {
```

#### 9. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L94)

```diff
-     const Ps = new(qs(38880).c)(new URL(qs.p + qs.u(90), qs.b), {
+     const ks = new(ts(39039).d)(new URL(ts.p + ts.u(90), ts.b), {
```

#### 10. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L98)

```diff
-     let as = !1,
+     let os = !1,
```

#### 11. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L102)

```diff
-       return as = !0, Ps.ready()
+       return os = !0, ks.ready()
```

#### 12. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L110)

```diff
-       as || Ys || (Ys = !0, Ps.cancel())
+       os || Es || (Es = !0, ks.cancel())
```

## `bloxd.io` · `bundles/bloxd.io/main.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/main.js` (2955 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1. `bundles/bloxd.io/main.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1)

```diff
- /*! For license information please see 03psyh.main.04fd175c.js.LICENSE.txt */
+ /*! For license information please see g2svyd.main.62c6887b.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/main.js` (Changed code · before: `L3` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L3) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L3)

```diff
-     var ss = [, , , , , , , , , (ss, Ms, qs) => {
+     var ss = [, , , , , , , (ss, Cs, ts) => {
```

#### 3. `bundles/bloxd.io/main.js` (Changed code · before: `L5-L6` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L5-L6) · [Before (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L5-L6)

```diff
-             $: () => Ts,
-             A: () => os,
+             B: () => qs,
+             C: () => xs,
```

#### 4. `bundles/bloxd.io/main.js` (Changed code · before: `L8` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L8-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L8)

```diff
-             F: () => Is,
+             G: () => Gs,
+             I: () => is,
```

#### 5. `bundles/bloxd.io/main.js` (Changed code · before: `L14-L16` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L18-L20) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L14-L16)

```diff
-             W: () => ks,
-             X: () => zs,
-             bb: () => Gs,
+             T: () => hs,
+             V: () => Fs,
+             Y: () => ks,
```

#### 6. `bundles/bloxd.io/main.js` (Changed code · before: `L18` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L22) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L18)

```diff
-             fb: () => Zs,
+             f: () => Ts,
```

#### 7. `bundles/bloxd.io/main.js` (Changed code · before: `L20-L23` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L24) · [Before (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L20-L23)

```diff
-             h: () => Ds,
-             ib: () => Fs,
-             k: () => Os,
-             mb: () => Ks,
+             j: () => Hs,
```

#### 8. `bundles/bloxd.io/main.js` (Changed code · before: `L25-L29` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L26-L29) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L25-L29)

```diff
-             o: () => vs,
-             qb: () => Ps,
-             s: () => ts,
-             w: () => Cs,
-             x: () => as
+             r: () => zs,
+             u: () => ws,
+             v: () => rs,
+             z: () => os
```

#### 9. `bundles/bloxd.io/main.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L32)

```diff
-             as = TextEncoder.prototype.encodeInto,
+             os = TextEncoder.prototype.encodeInto,
```

#### 10. `bundles/bloxd.io/main.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L66)

```diff
-           const Hs = (() => {
+           const as = (() => {
```

#### 11. `bundles/bloxd.io/main.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L76)

```diff
-             return void 0 === Hs ? ss.textContent : gs(Hs, ss, Ss)
+             return void 0 === as ? ss.textContent : Os(as, ss, Vs)
```

#### 12. `bundles/bloxd.io/main.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L106)

```diff
-               ["encodeInto", as, /^function encodeInto\(\) \{\s*\[native code\]\s*\}$/],
+               ["encodeInto", os, /^function encodeInto\(\) \{\s*\[native code\]\s*\}$/],
```

#### 13. `bundles/bloxd.io/main.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L141)

```diff
-         }, , , , , , , (ss, Ms, qs) => {
+         }, , (ss, Cs, ts) => {
```

#### 14. `bundles/bloxd.io/main.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L143)

```diff
-             c: () => gs
+             d: () => Os
```

#### 15. `bundles/bloxd.io/main.js` (Changed code · before: `L145-L146` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L145-L146) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L145-L146)

```diff
-           var Ps = qs(25),
-             as = qs(1233);
+           var ks = ts(12),
+             os = ts(1210);
```

#### 16. `bundles/bloxd.io/main.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L168)

```diff
-             (Ps.d.set({
+             (ks.c.set({
```

#### 17. `bundles/bloxd.io/main.js` (Changed code · before: `L171-L172` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L171-L172) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L171-L172)

```diff
-           })), "VConsole" in window && (0, as.c)()
-         }, , , , , , , , , (ss, Ms, qs) => {
+           })), "VConsole" in window && (0, os.d)()
+         }, , , (ss, Cs, ts) => {
```

#### 18. `bundles/bloxd.io/main.js` (Changed code · before: `L176-L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L178) · [Before (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L176-L178)

```diff
-             k: () => SM,
-             l: () => cM,
-             p: () => HM
+             j: () => FC
```

#### 19. `bundles/bloxd.io/main.js` (Changed code · before: `L180-L185` → after: `L180-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L180-L185) · [Before (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L180-L185)

```diff
-           var Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs, Ss, ps, Hs, Ks, ns, Is, ks, xs, Ls, Ts, ls, As, fs, Rs, ys, Cs = qs(28),
-             es = qs(436),
-             hs = qs(450),
-             Ns = qs(36),
-             us = qs(53),
-             Vs = qs(30),
+           var ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs, Ls, gs, Us, ys, Ws, is, rs = ts(14),
+             Zs = ts(392),
+             Qs = ts(404),
+             Is = ts(21),
+             Ys = ts(43),
+             ds = ts(18),
```

#### 20. `bundles/bloxd.io/main.js` (Changed code · before: `L187-L203` → after: `L187-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L187-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L187-L203) · [Before (L187-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L187-L203)

```diff
-             rs = qs(60),
-             ms = qs(74),
-             sM = qs(90),
-             MM = qs(941),
-             qM = qs(1003),
-             PM = qs(1008),
-             aM = qs(1011),
-             YM = qs(1027),
-             bM = qs(808),
-             gM = qs(1037),
-             vM = qs(1048),
-             FM = qs(976),
-             zM = qs(1133),
-             XM = qs(1168),
-             dM = qs(1171),
-             oM = qs(1176),
- ... (1 more removed lines; see GitHub link above)
+             Ns = ts(49),
+             ms = ts(66),
+             sC = ts(91),
+             CC = ts(860),
+             tC = ts(943),
+             kC = ts(948),
+             oC = ts(955),
+             EC = ts(968),
+             PC = ts(746),
+             OC = ts(978),
+             zC = ts(994),
+             hC = ts(904),
+             pC = ts(1101),
+             xC = ts(1145),
+             DC = ts(1150),
+             qC = ts(1156),
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/main.js` (Changed code · before: `L207-L215` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L207-L215) · [Before (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L207-L215)

```diff
-             if (gM.h) return "webgl_holdback";
-             if (!0 === Ns.h.getItem(bM.S)) return "old_intel_driver";
-             if (gM.j && !0 === Ns.h.getItem(bM.R)) return "intel_gen9";
-             if (vM.J && (0, gM.e)(Ns.h.getItem(bM.P))) return "gpu_class_webgl";
-             if (vM.J && !0 === Ns.h.getItem(bM.V)) return "gpu_wasm_arm";
-             if (!vM.J && !0 === Ns.h.getItem(bM.L)) return bM.b;
-             if (!vM.J && (0, zM.d)()) return "ios_27";
-             const ss = vM.J ? null : (0, gM.l)();
-             return 26 === ss && (0, gM.p)((0, FM.c)()) ? "safari_26" : 27 === ss && (0, gM.s)((0, FM.c)()) ? "safari_27" : (0, aM.u)() ? "off_after_loss" : (0, qM.g)() ? "few_wasm_memories" : null
+             if (OC.f) return "webgl_holdback";
+             if (!0 === Is.i.getItem(PC.V)) return "old_intel_driver";
+             if (OC.j && !0 === Is.i.getItem(PC.R)) return "intel_gen9";
+             if (zC.G && (0, OC.b)(Is.i.getItem(PC.N))) return "gpu_class_webgl";
+             if (zC.G && !0 === Is.i.getItem(PC.Y)) return "gpu_wasm_arm";
+             if (!zC.G && !0 === Is.i.getItem(PC.L)) return PC.d;
+             if (!zC.G && (0, pC.f)()) return "ios_27";
+             const ss = zC.G ? null : (0, OC.k)();
+             return 26 === ss && (0, OC.o)((0, hC.b)()) ? "safari_26" : 27 === ss && (0, OC.p)((0, hC.b)()) ? "safari_27" : (0, oC.I)() ? "off_after_loss" : (0, tC.e)() ? "few_wasm_memories" : null
```

#### 22. `bundles/bloxd.io/main.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L219)

```diff
-             return gM.t && null === JM()
+             return OC.s && null === TC()
```

#### 23. `bundles/bloxd.io/main.js` (Changed code · before: `L222-L223` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L222-L223) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L222-L223)

```diff
-           const tM = gM.t && null === DM;
-           let GM = null === Ns.h.getItem(es.uc);
+           const XC = OC.s && null === wC;
+           let AC = null === Is.i.getItem(Zs.xc);
```

#### 24. `bundles/bloxd.io/main.js` (Changed code · before: `L236-L237` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L236-L237) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L236-L237)

```diff
-             soundVolume: (0, us.d)(),
-             musicVolume: null !== (Ps = Ns.h.getItem("musicVol")) && void 0 !== Ps ? Ps : .5,
+             soundVolume: (0, Ys.c)(),
+             musicVolume: null !== (ks = Is.i.getItem("musicVol")) && void 0 !== ks ? ks : .5,
```

#### 25. `bundles/bloxd.io/main.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L255)

```diff
-               const ss = Ns.h.getItem("showDistantNametags");
+               const ss = Is.i.getItem("showDistantNametags");
```

#### 26. `bundles/bloxd.io/main.js` (Changed code · before: `L270-L272` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L270-L272) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L270-L272)

```diff
-             purchaseProtectionPrompt: (0, BM.b)(),
-             showDebugOverlay: null !== (as = Ns.h.getItem("showDebugOverlay")) && void 0 !== as && as,
-             enabledDebugFeatures: null !== (Ys = Ns.h.getItem("enabledDebugFeatures")) && void 0 !== Ys ? Ys : {},
+             purchaseProtectionPrompt: (0, fC.e)(),
+             showDebugOverlay: null !== (os = Is.i.getItem("showDebugOverlay")) && void 0 !== os && os,
+             enabledDebugFeatures: null !== (Es = Is.i.getItem("enabledDebugFeatures")) && void 0 !== Es ? Es : {},
```

#### 27. `bundles/bloxd.io/main.js` (Changed code · before: `L283-L286` → after: `L283-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L283-L286) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L283-L286)

```diff
-               useProfanityFilter: null === (bs = Ns.h.getItem("UseProfanityFilter")) || void 0 === bs || bs,
-               showChat: null === (gs = Ns.h.getItem("showChat")) || void 0 === gs || gs,
-               showNewItemIndicator: null === (vs = Ns.h.getItem("showNewItemIndicator")) || void 0 === vs || vs,
-               showFriendOnlineToasts: null === (Fs = Ns.h.getItem("showFriendOnlineToasts")) || void 0 === Fs || Fs,
+               useProfanityFilter: null === (Ps = Is.i.getItem("UseProfanityFilter")) || void 0 === Ps || Ps,
+               showChat: null === (Os = Is.i.getItem("showChat")) || void 0 === Os || Os,
+               showNewItemIndicator: null === (zs = Is.i.getItem("showNewItemIndicator")) || void 0 === zs || zs,
+               showFriendOnlineToasts: null === (hs = Is.i.getItem("showFriendOnlineToasts")) || void 0 === hs || hs,
```

#### 28. `bundles/bloxd.io/main.js` (Changed code · before: `L289-L290` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L289-L290) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L289-L290)

```diff
-                 const Ms = Ns.h.getItem("friendRequestNotifications");
-                 return null !== (ss = XM.d.find((ss => ss === Ms))) && void 0 !== ss ? ss : "toastAndTray"
+                 const Cs = Is.i.getItem("friendRequestNotifications");
+                 return null !== (ss = xC.e.find((ss => ss === Cs))) && void 0 !== ss ? ss : "toastAndTray"
```

#### 29. `bundles/bloxd.io/main.js` (Changed code · before: `L292-L312` → after: `L292-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L292-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L292-L312) · [Before (L292-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L292-L312)

```diff
-               touchscreenSensitivity: null !== (zs = Ns.h.getItem("touchscreenSensitivity")) && void 0 !== zs ? zs : 150,
-               mouseSensitivity: null !== (Xs = Ns.h.getItem("mouseSensitivity")) && void 0 !== Xs ? Xs : 15,
-               showCoordinates: null !== (ds = Ns.h.getItem("showCoordinates")) && void 0 !== ds && ds,
-               showChunkCoordinates: null !== (os = Ns.h.getItem("showChunkCoordinates")) && void 0 !== os && os,
-               showFPS: null !== (Bs = Ns.h.getItem("showFPS")) && void 0 !== Bs && Bs,
-               disableBunnyHopping: null !== (Os = Ns.h.getItem("disableBunnyHopping")) && void 0 !== Os && Os,
-               disableTexAtlas: null !== (is = Ns.h.getItem("disableTexAtlas")) && void 0 !== is && is,
-               disableFullscreen: null !== (Ds = Ns.h.getItem("disableFullscreen")) && void 0 !== Ds && Ds,
-               ezBridging: null === (ts = Ns.h.getItem("ezBridging")) || void 0 === ts || ts,
-               ezTowering: null === (Gs = Ns.h.getItem("ezTowering")) || void 0 === Gs || Gs,
-               crouchIsToggle: null !== (Zs = Ns.h.getItem("crouchIsToggle")) && void 0 !== Zs && Zs,
-               vibration: null === (Us = Ns.h.getItem("vibration")) || void 0 === Us || Us,
-               hideUiIsToggle: null !== (Qs = Ns.h.getItem("hideUiIsToggle")) && void 0 !== Qs && Qs,
-               enableLighting: null !== (Ws = Ns.h.getItem("enableLighting")) && void 0 !== Ws && Ws,
-               showFog: null !== (Es = Ns.h.getItem("showFog")) && void 0 !== Es && Es,
-               fogChunkDistance: null !== (cs = Ns.h.getItem("fogChunkDistance")) && void 0 !== cs ? cs : 2,
- ... (5 more removed lines; see GitHub link above)
+               touchscreenSensitivity: null !== (ps = Is.i.getItem("touchscreenSensitivity")) && void 0 !== ps ? ps : 150,
+               mouseSensitivity: null !== (xs = Is.i.getItem("mouseSensitivity")) && void 0 !== xs ? xs : 15,
+               showCoordinates: null !== (Ds = Is.i.getItem("showCoordinates")) && void 0 !== Ds && Ds,
+               showChunkCoordinates: null !== (qs = Is.i.getItem("showChunkCoordinates")) && void 0 !== qs && qs,
+               showFPS: null !== (fs = Is.i.getItem("showFPS")) && void 0 !== fs && fs,
+               disableBunnyHopping: null !== (Hs = Is.i.getItem("disableBunnyHopping")) && void 0 !== Hs && Hs,
+               disableTexAtlas: null !== (Ts = Is.i.getItem("disableTexAtlas")) && void 0 !== Ts && Ts,
+               disableFullscreen: null !== (Ms = Is.i.getItem("disableFullscreen")) && void 0 !== Ms && Ms,
+               ezBridging: null === (ws = Is.i.getItem("ezBridging")) || void 0 === ws || ws,
+               ezTowering: null === (Xs = Is.i.getItem("ezTowering")) || void 0 === Xs || Xs,
+               crouchIsToggle: null !== (As = Is.i.getItem("crouchIsToggle")) && void 0 !== As && As,
+               vibration: null === (Ss = Is.i.getItem("vibration")) || void 0 === Ss || Ss,
+               hideUiIsToggle: null !== (us = Is.i.getItem("hideUiIsToggle")) && void 0 !== us && us,
+               enableLighting: null !== (ns = Is.i.getItem("enableLighting")) && void 0 !== ns && ns,
+               showFog: null !== (vs = Is.i.getItem("showFog")) && void 0 !== vs && vs,
+               fogChunkDistance: null !== (ls = Is.i.getItem("fogChunkDistance")) && void 0 !== ls ? ls : 2,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/main.js` (Changed code · before: `L316-L326` → after: `L316-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L316-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L316-L326) · [Before (L316-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L316-L326)

```diff
-               useWebGpu: null !== (Is = Ns.h.getItem(es.uc)) && void 0 !== Is ? Is : tM,
-               pixelScale: null !== (ks = Ns.h.getItem("pixelScale")) && void 0 !== ks ? ks : (0, sM.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (xs = Ns.h.getItem("pixelSmoothing")) || void 0 === xs || xs,
-               showChunkBorders: null !== (Ls = Ns.h.getItem("showChunkBorders")) && void 0 !== Ls && Ls,
-               showWeaponRaycasts: null !== (Ts = Ns.h.getItem("showWeaponRaycasts")) && void 0 !== Ts && Ts,
-               chunkFadeIn: null === (ls = Ns.h.getItem("chunkFadeIn")) || void 0 === ls || ls,
-               enableClipping: null !== (As = Ns.h.getItem("enableClipping")) && void 0 !== As && As,
-               clipDurationSeconds: null !== (fs = Ns.h.getItem("clipDurationSeconds")) && void 0 !== fs ? fs : dM.c,
-               showSoundDirections: null !== (Rs = Ns.h.getItem("showSoundDirections")) && void 0 !== Rs && Rs,
-               showTeamSymbols: null !== (ys = Ns.h.getItem("showTeamSymbols")) && void 0 !== ys && ys,
-               ...(0, oM.e)()
+               useWebGpu: null !== (bs = Is.i.getItem(Zs.xc)) && void 0 !== bs ? bs : XC,
+               pixelScale: null !== (cs = Is.i.getItem("pixelScale")) && void 0 !== cs ? cs : (0, sC.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (Ks = Is.i.getItem("pixelSmoothing")) || void 0 === Ks || Ks,
+               showChunkBorders: null !== (Rs = Is.i.getItem("showChunkBorders")) && void 0 !== Rs && Rs,
+               showWeaponRaycasts: null !== (Ls = Is.i.getItem("showWeaponRaycasts")) && void 0 !== Ls && Ls,
+               chunkFadeIn: null === (gs = Is.i.getItem("chunkFadeIn")) || void 0 === gs || gs,
+               enableClipping: null !== (Us = Is.i.getItem("enableClipping")) && void 0 !== Us && Us,
+               clipDurationSeconds: null !== (ys = Is.i.getItem("clipDurationSeconds")) && void 0 !== ys ? ys : DC.e,
+               showSoundDirections: null !== (Ws = Is.i.getItem("showSoundDirections")) && void 0 !== Ws && Ws,
+               showTeamSymbols: null !== (is = Is.i.getItem("showTeamSymbols")) && void 0 !== is && is,
+               ...(0, qC.d)()
```

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L333)

```diff
-             const qs = null !== (Ms = Ns.h.getItem(PM.c)) && void 0 !== Ms ? Ms : (0, MM.i)();
+             const ts = null !== (Cs = Is.i.getItem(kC.e)) && void 0 !== Cs ? Cs : (0, CC.g)();
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L343)

```diff
-             return null !== Ns.h.getItem(PM.c)
+             return null !== Is.i.getItem(kC.e)
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L349)

```diff
-               for (const Ms in ss) Cs.l.ez(`appManagerUpdated|${Ms}`, ss[Ms])
+               for (const Cs in ss) rs.j.vx(`appManagerUpdated|${Cs}`, ss[Cs])
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L363)

```diff
-               for (const Ys in ss)(0, hs.Be)(ZM[Ys], ss[Ys]) || (Ms[Ys] = ss[Ys], qs = !0);
+               for (const Es in ss)(0, Qs.Ie)(SC[Es], ss[Es]) || (Cs[Es] = ss[Es], ts = !0);
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L366)

```diff
-                 as = Ps.useWebGpu;
+                 os = ks.useWebGpu;
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L370)

```diff
-                 Ns.h.setItem("UseProfanityFilter", ss.useProfanityFilter), Ns.h.setItem("showChat", ss.showChat), Ns.h.setItem("showNewItemIndicator", ss.showNewItemIndicator), Ns.h.setItem("showFriendOnlineToasts", ss.showFriendOnlineToasts), Ns.h.setItem("friendRequestNotificat … [truncated]
+                 Is.i.setItem("UseProfanityFilter", ss.useProfanityFilter), Is.i.setItem("showChat", ss.showChat), Is.i.setItem("showNewItemIndicator", ss.showNewItemIndicator), Is.i.setItem("showFriendOnlineToasts", ss.showFriendOnlineToasts), Is.i.setItem("friendRequestNotificat … [truncated]
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L372)

```diff
-               void 0 !== Ms.soundVolume && Ns.h.setItem("soundVol", Ms.soundVolume), void 0 !== Ms.musicVolume && Ns.h.setItem("musicVol", Ms.musicVolume), void 0 !== Ms.showDistantNametags && Ns.h.setItem("showDistantNametags", Ms.showDistantNametags), void 0 !== Ms.showDebugOve … [truncated]
+               void 0 !== Cs.soundVolume && Is.i.setItem("soundVol", Cs.soundVolume), void 0 !== Cs.musicVolume && Is.i.setItem("musicVol", Cs.musicVolume), void 0 !== Cs.showDistantNametags && Is.i.setItem("showDistantNametags", Cs.showDistantNametags), void 0 !== Cs.showDebugOve … [truncated]
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L384)

```diff
-                 openEverythingMenuName: es.q.SETTINGS,
+                 openEverythingMenuName: Zs.l.SETTINGS,
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L390)

```diff
-               return QM() ? ZM.clientEscMenuOptions.antiAliasing : null !== (Ms = (0, MM.d)(ss)) && void 0 !== Ms ? Ms : (0, MM.i)()
+               return nC() ? SC.clientEscMenuOptions.antiAliasing : null !== (Cs = (0, CC.d)(ss)) && void 0 !== Cs ? Cs : (0, CC.g)()
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L393)

```diff
-               (0, MM.e)(ss);
+               (0, CC.f)(ss);
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L395)

```diff
-               if (QM() || (qs = null !== Ms && void 0 !== Ms ? Ms : (0, MM.i)()), qs !== ZM.clientEscMenuOptions.antiAliasing) {
+               if (nC() || (ts = null !== Cs && void 0 !== Cs ? Cs : (0, CC.g)()), ts !== SC.clientEscMenuOptions.antiAliasing) {
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L418)

```diff
-               let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aM.l)(),
+               let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.q)(),
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L421-L422` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L421-L422) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L421-L422)

```diff
-               const Ps = (0, aM.r)(ss, Ms, qs);
-               return (0, aM.u)() && !0 === Ns.h.getItem(es.uc) && Ns.h.removeItem(es.uc), Ps
+               const ks = (0, oC.D)(ss, Cs, ts);
+               return (0, oC.I)() && !0 === Is.i.getItem(Zs.xc) && Is.i.removeItem(Zs.xc), ks
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L425)

```diff
-               (0, YM.d)(ss) && (0, aM.u)() && GM && ZM.clientEscMenuOptions.useWebGpu && (DM = JM(), this.setEscMenuOptionsUnstored({
+               (0, EC.b)(ss) && (0, oC.I)() && AC && SC.clientEscMenuOptions.useWebGpu && (wC = TC(), this.setEscMenuOptionsUnstored({
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L433) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L433)

```diff
-               return (0, aM.C)() || !0 === Ns.h.getItem(bM.S) || (0, qM.g)()
+               return (0, oC.N)() || !0 === Is.i.getItem(PC.V) || (0, tC.e)()
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L436)

```diff
-               return (0, aM.u)()
+               return (0, oC.I)()
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L439)

```diff
-               return GM ? DM : null
+               return AC ? wC : null
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L442)

```diff
-               !0 === Ns.h.getItem(bM.S) && (0, sM.hasUsableWebGpuAdapter)()
+               !0 === Is.i.getItem(PC.V) && (0, sC.hasUsableWebGpuAdapter)()
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L466)

```diff
-             const as = (0, rs.useRef)(bs);
+             const os = (0, Ns.useRef)(Ps);
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L477)

```diff
-             return as.current = bs, (0, rs.useEffect)((() => {
+             return os.current = Ps, (0, Ns.useEffect)((() => {
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L481)

```diff
-               return OM.on("appManagerUpdated", ss), qs((ss => Object.keys(ss).some((Ms => ss[Ms] !== ZM[Ms])) ? as.current() : ss)), () => {
+               return HC.on("appManagerUpdated", ss), ts((ss => Object.keys(ss).some((Cs => ss[Cs] !== SC[Cs])) ? os.current() : ss)), () => {
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L486)

```diff
-         }, , , (ss, Ms, qs) => {
+         }, , (ss, Cs, ts) => {
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L488-L492` → after: `L488-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L488-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L488-L492) · [Before (L488-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L488-L492)

```diff
-             d: () => gs,
-             g: () => Ys,
-             k: () => zs,
-             l: () => Fs,
-             o: () => Xs
+             b: () => Os,
+             e: () => Es,
+             i: () => ps,
+             j: () => hs,
+             l: () => xs
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L494-L495) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L494-L495)

```diff
-           var Ps = qs(30),
-             as = qs.n(Ps);
+           var ks = ts(18),
+             os = ts.n(ks);
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L497)

```diff
-           const bs = as().prototype.emit;
+           const Ps = os().prototype.emit;
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L500)

```diff
-             return as().prototype.emit !== bs
+             return os().prototype.emit !== Ps
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L502)

```diff
-           class vs extends(as()) {
+           class zs extends(os()) {
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L504)

```diff
-               super(...arguments), this.qD = !1, this.PD = [], this.zD = {}
+               super(...arguments), this.Xw = !1, this.Jw = [], this.Iw = {}
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L508)

```diff
-               this.qD || !qs ? this.emit(ss, Ms) : this.PD.push({
+               this.Xw || !ts ? this.emit(ss, Cs) : this.Jw.push({
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L515-L516` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L515-L516) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L515-L516)

```diff
-               const Ps = this.dD(ss, Ms);
-               return this.on(ss, Ps), this.zD[ss] = (null !== (qs = this.zD[ss]) && void 0 !== qs ? qs : 0) + 1, {
+               const ks = this.mw(ss, Cs);
+               return this.on(ss, ks), this.Iw[ss] = (null !== (ts = this.Iw[ss]) && void 0 !== ts ? ts : 0) + 1, {
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L525)

```diff
-               const qs = this.dD(ss, Ms);
+               const ts = this.mw(ss, Cs);
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L534-L535` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L534-L535) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L534-L535)

```diff
-                 qs = this.zD[Ms];
-               qs > 1 ? this.zD[Ms] = qs - 1 : 1 === qs && delete this.zD[Ms]
+                 ts = this.Iw[Cs];
+               ts > 1 ? this.Iw[Cs] = ts - 1 : 1 === ts && delete this.Iw[Cs]
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L547)

```diff
-               this.qD = ss, ss && (this.PD.forEach((ss => {
+               this.Xw = ss, ss && (this.Jw.forEach((ss => {
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L552-L553` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L552-L553) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L552-L553)

```diff
-                 this.ez(Ms, qs)
-               })), this.PD = [])
+                 this.vx(Cs, ts)
+               })), this.Jw = [])
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L556)

```diff
-               this.PD = []
+               this.Jw = []
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L562)

```diff
-             Fs.nD(!0)
+             hs.FX(!0)
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L571)

```diff
-         }, , ss => {
+         }, , , , ss => {
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L577-L578` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L577-L578) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L577-L578)

```diff
-           function as(ss, Ms, qs) {
-             this.jz = ss, this.context = Ms, this.once = qs || !1
+           function os(ss, Cs, ts) {
+             this.Kx = ss, this.context = Cs, this.once = ts || !1
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L583-L585` → after: `L583-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L583-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L583-L585) · [Before (L583-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L583-L585)

```diff
-             var gs = new as(Ps, Ys || ss, bs),
-               vs = qs ? qs + Ms : Ms;
-             return ss._events[vs] ? ss._events[vs].jz ? ss._events[vs] = [ss._events[vs], gs] : ss._events[vs].push(gs) : (ss._events[vs] = gs, ss._eventsCount++), ss
+             var Os = new os(ks, Es || ss, Ps),
+               zs = ts ? ts + Cs : Cs;
+             return ss._events[zs] ? ss._events[zs].Kx ? ss._events[zs] = [ss._events[zs], Os] : ss._events[zs].push(Os) : (ss._events[zs] = Os, ss._eventsCount++), ss
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L589) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L589)

```diff
-             0 === --ss._eventsCount ? ss._events = new Ps : delete ss._events[Ms]
+             0 === --ss._eventsCount ? ss._events = new ks : delete ss._events[Cs]
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L596-L599` → after: `L596-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L596-L599) · [Before (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L596-L599)

```diff
-             var ss, Ps, as = [];
-             if (0 === this._eventsCount) return as;
-             for (Ps in ss = this._events) Ms.call(ss, Ps) && as.push(qs ? Ps.slice(1) : Ps);
-             return Object.getOwnPropertySymbols ? as.concat(Object.getOwnPropertySymbols(ss)) : as
+             var ss, ks, os = [];
+             if (0 === this._eventsCount) return os;
+             for (ks in ss = this._events) Cs.call(ss, ks) && os.push(ts ? ks.slice(1) : ks);
+             return Object.getOwnPropertySymbols ? os.concat(Object.getOwnPropertySymbols(ss)) : os
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L604-L605` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L604-L605) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L604-L605)

```diff
-             if (Ps.jz) return [Ps.jz];
-             for (var as = 0, Ys = Ps.length, bs = new Array(Ys); as < Ys; as++) bs[as] = Ps[as].jz;
+             if (ks.Kx) return [ks.Kx];
+             for (var os = 0, Es = ks.length, Ps = new Array(Es); os < Es; os++) Ps[os] = ks[os].Kx;
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L610-L611` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L610-L611) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L610-L611)

```diff
-             return Ps ? Ps.jz ? 1 : Ps.length : 0
-           }, gs.prototype.emit = function(ss, Ms, Ps, as, Ys, bs) {
+             return ks ? ks.Kx ? 1 : ks.length : 0
+           }, Os.prototype.emit = function(ss, Cs, ks, os, Es, Ps) {
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L616-L617` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L616-L617) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L616-L617)

```diff
-             if (zs.jz) {
-               switch (zs.once && this.removeListener(ss, zs.jz, void 0, !0), Xs) {
+             if (ps.Kx) {
+               switch (ps.once && this.removeListener(ss, ps.Kx, void 0, !0), xs) {
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L619)

```diff
-                   return zs.jz.call(zs.context), !0;
+                   return ps.Kx.call(ps.context), !0;
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L621)

```diff
-                   return zs.jz.call(zs.context, Ms), !0;
+                   return ps.Kx.call(ps.context, Cs), !0;
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L623)

```diff
-                   return zs.jz.call(zs.context, Ms, Ps), !0;
+                   return ps.Kx.call(ps.context, Cs, ks), !0;
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L625)

```diff
-                   return zs.jz.call(zs.context, Ms, Ps, as), !0;
+                   return ps.Kx.call(ps.context, Cs, ks, os), !0;
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L627)

```diff
-                   return zs.jz.call(zs.context, Ms, Ps, as, Ys), !0;
+                   return ps.Kx.call(ps.context, Cs, ks, os, Es), !0;
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L629)

```diff
-                   return zs.jz.call(zs.context, Ms, Ps, as, Ys, bs), !0
+                   return ps.Kx.call(ps.context, Cs, ks, os, Es, Ps), !0
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L632)

```diff
-               zs.jz.apply(zs.context, vs)
+               ps.Kx.apply(ps.context, zs)
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L635)

```diff
-               for (Fs = 0; Fs < os; Fs++) switch (zs[Fs].once && this.removeListener(ss, zs[Fs].jz, void 0, !0), Xs) {
+               for (hs = 0; hs < qs; hs++) switch (ps[hs].once && this.removeListener(ss, ps[hs].Kx, void 0, !0), xs) {
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L637) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L637)

```diff
-                   zs[Fs].jz.call(zs[Fs].context);
+                   ps[hs].Kx.call(ps[hs].context);
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L640)

```diff
-                   zs[Fs].jz.call(zs[Fs].context, Ms);
+                   ps[hs].Kx.call(ps[hs].context, Cs);
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L643)

```diff
-                   zs[Fs].jz.call(zs[Fs].context, Ms, Ps);
+                   ps[hs].Kx.call(ps[hs].context, Cs, ks);
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L646)

```diff
-                   zs[Fs].jz.call(zs[Fs].context, Ms, Ps, as);
+                   ps[hs].Kx.call(ps[hs].context, Cs, ks, os);
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L651)

```diff
-                   zs[Fs].jz.apply(zs[Fs].context, vs)
+                   ps[hs].Kx.apply(ps[hs].context, zs)
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L659)

```diff
-           }, gs.prototype.removeListener = function(ss, Ms, Ps, as) {
+           }, Os.prototype.removeListener = function(ss, Cs, ks, os) {
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L664) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L664)

```diff
-             if (gs.jz) gs.jz !== Ms || as && !gs.once || Ps && gs.context !== Ps || bs(this, Ys);
+             if (Os.Kx) Os.Kx !== Cs || os && !Os.once || ks && Os.context !== ks || Ps(this, Es);
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L666-L667` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L666-L667) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L666-L667)

```diff
-               for (var vs = 0, Fs = [], zs = gs.length; vs < zs; vs++)(gs[vs].jz !== Ms || as && !gs[vs].once || Ps && gs[vs].context !== Ps) && Fs.push(gs[vs]);
-               Fs.length ? this._events[Ys] = 1 === Fs.length ? Fs[0] : Fs : bs(this, Ys)
+               for (var zs = 0, hs = [], ps = Os.length; zs < ps; zs++)(Os[zs].Kx !== Cs || os && !Os[zs].once || ks && Os[zs].context !== ks) && hs.push(Os[zs]);
+               hs.length ? this._events[Es] = 1 === hs.length ? hs[0] : hs : Ps(this, Es)
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L670)

```diff
-           }, gs.prototype.eJ = function(ss) {
+           }, Os.prototype.EM = function(ss) {
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L674)

```diff
-         }, , , , , , (ss, Ms, qs) => {
+         }, , , (ss, Cs, ts) => {
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L676` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L676) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L676)

```diff
-             e: () => os,
+             b: () => qs,
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L678-L679` → after: `L678-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L678-L679) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L678-L679)

```diff
-             h: () => Bs,
-             l: () => Os,
+             i: () => fs,
+             m: () => Hs,
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L682)

```diff
-             u: () => ds
+             t: () => Ds
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L684-L686` → after: `L684-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L684-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L684-L686) · [Before (L684-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L684-L686)

```diff
-           var Ps, as = qs(40),
-             Ys = qs.n(as),
-             bs = qs(43),
+           var ks, os = ts(23),
+             Es = ts.n(os),
+             Ps = ts(29),
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L688)

```diff
-             vs = qs(47);
+             zs = ts(38);
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L719)

```diff
-                   ...qs ? Xs : zs,
+                   ...ts ? xs : ps,
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L731)

```diff
-                 return console.error("Caught error", qs, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (Ms = this._cachedVals[ss]) && void 0 !== Ms ? Ms : null
+                 return console.error("Caught error", ts, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (Cs = this._cachedVals[ss]) && void 0 !== Cs ? Cs : null
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L740)

```diff
-                 gs().remove(ss, Ms ? Xs : zs)
+                 Os().remove(ss, Cs ? xs : ps)
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L768) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L768)

```diff
-                 return console.error("Caught error", qs, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", ts, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L799)

```diff
-                 return console.error("Caught error", qs, "when attempting to read from sessionStorage."), null !== (Ms = this._cachedVals[ss]) && void 0 !== Ms ? Ms : null
+                 return console.error("Caught error", ts, "when attempting to read from sessionStorage."), null !== (Cs = this._cachedVals[ss]) && void 0 !== Cs ? Cs : null
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L826)

```diff
-                 return null !== (Ps = this._cachedVals[ss]) && void 0 !== Ps ? Ps : null
+                 return null !== (ks = this._cachedVals[ss]) && void 0 !== ks ? ks : null
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L843) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L843)

```diff
-               let as = qs[Ms -= 391];
+               let os = ts[Cs -= 391];
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L848-L849` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L848-L849) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L848-L849)

```diff
-                   for (let Ps, as, Ys = 0, bs = 0; as = ss.charAt(bs++); ~as && (Ps = Ys % 4 ? 64 * Ps + as : as, Ys++ % 4) ? Ms += String.fromCharCode(255 & Ps >> (-2 * Ys & 6)) : 0) as = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(as);
-                   for (let Ps = 0, as = Ms.length; Ps < as; Ps++) qs += "%" + ("00" + Ms.charCodeAt(Ps).toString(16)).slice(-2);
+                   for (let ks, os, Es = 0, Ps = 0; os = ss.charAt(Ps++); ~os && (ks = Es % 4 ? 64 * ks + os : os, Es++ % 4) ? Cs += String.fromCharCode(255 & ks >> (-2 * Es & 6)) : 0) os = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(os);
+                   for (let ks = 0, os = Cs.length; ks < os; ks++) ts += "%" + ("00" + Cs.charCodeAt(ks).toString(16)).slice(-2);
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L855` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L855) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L855)

```diff
-               return bs ? as = bs : (as = Gs.FZAkcO(as), ss[Ys] = as), as
+               return Ps ? os = Ps : (os = Xs.FZAkcO(os), ss[Es] = os), os
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L878)

```diff
-               as = [atob("bWFpbi5qcw=="), atob("aW5kZXguanM="), atob("dXNlcnNjcmlwdA=="), atob("Y29udGVudC5qcw=="), atob("b3B0aW9ucy5qcw=="), atob("cG9wdXAuanM="), atob("LnVzZXIuanM="), atob("Y2hyb21lLWV4dGVuc2lvbg==")];
+               os = [atob("bWFpbi5qcw=="), atob("aW5kZXguanM="), atob("dXNlcnNjcmlwdA=="), atob("Y29udGVudC5qcw=="), atob("b3B0aW9ucy5qcw=="), atob("cG9wdXAuanM="), atob("LnVzZXIuanM="), atob("Y2hyb21lLWV4dGVuc2lvbg==")];
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L882-L883` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L882-L883) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L882-L883)

```diff
-               let bs = as.length - 1;
-               if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (bs = as.length), "undefined" !== typeof window) try {
+               let Ps = os.length - 1;
+               if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Ps = os.length), "undefined" !== typeof window) try {
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L890) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L890)

```diff
-                 Ys && (Fs = (0, vs.h)(Fs), Xs && (Xs = (0, vs.h)(Xs)));
+                 Es && (hs = (0, zs.e)(hs), xs && (xs = (0, zs.e)(xs)));
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L892)

```diff
-                   const Ms = as[ss];
+                   const Cs = os[ss];
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L902` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L902) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L902)

```diff
-         }, , , , (ss, Ms, qs) => {
+         }, , (ss, Cs, ts) => {
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L904)

```diff
-             function as(bs, gs) {
+             function os(Ps, Os) {
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L916)

```diff
-                   return as(qs || ss)
+                   return os(ts || ss)
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L921-L922` → after: `L921-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L921-L922) · [Before (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L921-L922)

```diff
-             for (var Ys = void 0, bs = 0; bs < Ps.length; bs++) as(Ps[bs]);
-             return as
+             for (var Es = void 0, Ps = 0; Ps < ks.length; Ps++) os(ks[Ps]);
+             return os
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L926-L927` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L926-L927) · [Before (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L926-L927)

```diff
-                 var qs, Ps, as = ss.MutationObserver || ss.WebKitMutationObserver;
-                 if (as) {
+                 var ts, ks, os = ss.MutationObserver || ss.WebKitMutationObserver;
+                 if (os) {
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L929)

```diff
-                     bs = new as(zs),
+                     Ps = new os(ps),
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L971)

```diff
-               function as() {}
+               function os() {}
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L979` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L979) · [Before (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L979)

```diff
-                 this.state = vs, this.queue = [], this.outcome = void 0, ss !== as && os(this, ss)
+                 this.state = zs, this.queue = [], this.outcome = void 0, ss !== os && qs(this, ss)
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L991-L992` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L991-L992) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L991-L992)

```diff
-                   } catch (as) {
-                     return Ys.reject(ss, as)
+                   } catch (os) {
+                     return Es.reject(ss, os)
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1012)

```diff
-                 function as(Ms) {
+                 function os(Cs) {
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L1017` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1017) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1017)

```diff
-                   Ms(as, Ps)
+                   Cs(os, ks)
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1034)

```diff
-                 return ss instanceof this ? ss : Ys.resolve(new this(as), ss)
+                 return ss instanceof this ? ss : Es.resolve(new this(os), ss)
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1038) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1038)

```diff
-                 var Ms = new this(as);
+                 var Cs = new this(os);
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1048) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1048)

```diff
-                 for (var bs = new Array(qs), gs = 0, vs = -1, Fs = new this(as); ++vs < qs;) zs(ss[vs], vs);
+                 for (var Ps = new Array(ts), Os = 0, zs = -1, hs = new this(os); ++zs < ts;) ps(ss[zs], zs);
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1051)

```diff
-                 function zs(ss, as) {
+                 function ps(ss, os) {
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1053)

```diff
-                     bs[as] = ss, ++gs !== qs || Ps || (Ps = !0, Ys.resolve(Fs, bs))
+                     Ps[os] = ss, ++Os !== ts || ks || (ks = !0, Es.resolve(hs, Ps))
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L1067` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1067) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1067)

```diff
-                 for (var bs = -1, gs = new this(as); ++bs < qs;) vs(ss[bs]);
+                 for (var Ps = -1, Os = new this(os); ++Ps < ts;) zs(ss[Ps]);
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L1082` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1082) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1082)

```diff
-                 var qs = new this.constructor(as);
+                 var ts = new this.constructor(os);
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L1099` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1099) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1099)

```diff
-                   for (var as = -1, bs = ss.queue.length; ++as < bs;) ss.queue[as].callFulfilled(Ms)
+                   for (var os = -1, Ps = ss.queue.length; ++os < Ps;) ss.queue[os].callFulfilled(Cs)
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L1124` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1124) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1124)

```diff
-               function as(ss, Ms) {
+               function os(ss, Cs) {
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L1156-L1157` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1156-L1157) · [Before (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1156-L1157)

```diff
-                 } catch (as) {
-                   if ("TypeError" !== as.name) throw as;
+                 } catch (os) {
+                   if ("TypeError" !== os.name) throw os;
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L1192` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/main.js#L1192) · [Before (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/main.js#L1192)

```diff
-                 for (var Ms = ss.length, qs = new ArrayBuffer(Ms), Ps = new Uint8Array(qs), as = 0; as < Ms; as++) Ps[as] = ss.charCodeAt(as);
+                 for (var Cs = ss.length, ts = new ArrayBuffer(Cs), ks = new Uint8Array(ts), os = 0; os < Cs; os++) ks[os] = ss.charCodeAt(os);
```
